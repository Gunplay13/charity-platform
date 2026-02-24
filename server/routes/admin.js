const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const { body, validationResult } = require('express-validator');
const { adminAuth, requireRole } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();
const prisma = new PrismaClient();

// Admin login
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const admin = await prisma.admin.findUnique({ where: { email } });
    if (!admin) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    if (!admin.isActive) {
      return res.status(403).json({ error: 'Account is deactivated' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Update last login
    await prisma.admin.update({
      where: { id: admin.id },
      data: { lastLogin: new Date() },
    });

    const token = jwt.sign(
      { adminId: admin.id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({
      success: true,
      data: {
        id: admin.id,
        email: admin.email,
        firstName: admin.firstName,
        lastName: admin.lastName,
        role: admin.role,
        permissions: admin.permissions,
      },
      token,
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get admin profile
router.get('/profile', adminAuth, async (req, res) => {
  try {
    const admin = await prisma.admin.findUnique({
      where: { id: req.admin.id },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        permissions: true,
        lastLogin: true,
        createdAt: true,
      },
    });

    res.json({ success: true, data: admin });
  } catch (error) {
    console.error('Get admin profile error:', error);
    res.status(500).json({ error: 'Failed to get profile' });
  }
});

// Get dashboard stats
router.get('/dashboard', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN', 'MODERATOR'), async (req, res) => {
  try {
    const { period = '30' } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(period));

    const [
      totalDonations,
      periodDonations,
      totalCampaigns,
      activeCampaigns,
      totalUsers,
      recentDonations,
      donationsByMethod,
      donationsByDay,
    ] = await Promise.all([
      prisma.donation.aggregate({
        where: { status: 'COMPLETED' },
        _sum: { amount: true },
        _count: true,
      }),
      prisma.donation.aggregate({
        where: { status: 'COMPLETED', createdAt: { gte: startDate } },
        _sum: { amount: true },
        _count: true,
      }),
      prisma.campaign.count(),
      prisma.campaign.count({ where: { status: 'ACTIVE' } }),
      prisma.user.count(),
      prisma.donation.findMany({
        where: { status: 'COMPLETED' },
        include: {
          campaign: { select: { title: true } },
          user: { select: { firstName: true, lastName: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: 10,
      }),
      prisma.donation.groupBy({
        by: ['paymentMethod'],
        where: { status: 'COMPLETED' },
        _sum: { amount: true },
      }),
      prisma.$queryRaw`
        SELECT DATE(created_at) as date, SUM(amount) as total 
        FROM donations 
        WHERE status = 'COMPLETED' AND created_at >= ${startDate}
        GROUP BY DATE(created_at)
        ORDER BY date
      `,
    ]);

    res.json({
      success: true,
      data: {
        overview: {
          totalRaised: totalDonations._sum.amount || 0,
          totalDonations: totalDonations._count,
          periodRaised: periodDonations._sum.amount || 0,
          periodDonations: periodDonations._count,
          totalCampaigns,
          activeCampaigns,
          totalUsers,
        },
        recentDonations,
        donationsByMethod: donationsByMethod.map(d => ({
          method: d.paymentMethod,
          amount: d._sum.amount || 0,
        })),
        donationsByDay: donationsByDay.map(d => ({
          date: d.date,
          total: Number(d.total) || 0,
        })),
      },
    });
  } catch (error) {
    console.error('Get dashboard error:', error);
    res.status(500).json({ error: 'Failed to get dashboard data' });
  }
});

// Get all admins (super admin only)
router.get('/all', adminAuth, requireRole('SUPER_ADMIN'), async (req, res) => {
  try {
    const admins = await prisma.admin.findMany({
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        isActive: true,
        lastLogin: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: admins });
  } catch (error) {
    console.error('Get all admins error:', error);
    res.status(500).json({ error: 'Failed to get admins' });
  }
});

// Create admin (super admin only)
router.post('/', adminAuth, requireRole('SUPER_ADMIN'), [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }),
  body('firstName').trim().notEmpty(),
  body('lastName').trim().notEmpty(),
  body('role').isIn(['SUPER_ADMIN', 'ADMIN', 'MODERATOR', 'VIEWER']),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password, firstName, lastName, role, permissions } = req.body;

    const existingAdmin = await prisma.admin.findUnique({ where: { email } });
    if (existingAdmin) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const admin = await prisma.admin.create({
      data: {
        email,
        password: hashedPassword,
        firstName,
        lastName,
        role,
        permissions: permissions || [],
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
      },
    });

    res.status(201).json({ success: true, data: admin });
  } catch (error) {
    console.error('Create admin error:', error);
    res.status(500).json({ error: 'Failed to create admin' });
  }
});

// Update admin
router.put('/:id', adminAuth, requireRole('SUPER_ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, role, permissions, isActive } = req.body;

    const admin = await prisma.admin.update({
      where: { id },
      data: {
        ...(firstName && { firstName }),
        ...(lastName && { lastName }),
        ...(role && { role }),
        ...(permissions && { permissions }),
        ...(isActive !== undefined && { isActive }),
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        isActive: true,
        updatedAt: true,
      },
    });

    res.json({ success: true, data: admin });
  } catch (error) {
    console.error('Update admin error:', error);
    res.status(500).json({ error: 'Failed to update admin' });
  }
});

// Get site settings
router.get('/settings', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), async (req, res) => {
  try {
    const settings = await prisma.siteSettings.findMany();
    
    const settingsMap = settings.reduce((acc, s) => {
      acc[s.key] = s.value;
      return acc;
    }, {});

    res.json({ success: true, data: settingsMap });
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ error: 'Failed to get settings' });
  }
});

// Update site settings
router.put('/settings', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), async (req, res) => {
  try {
    const settings = req.body;

    for (const [key, value] of Object.entries(settings)) {
      await prisma.siteSettings.upsert({
        where: { key },
        update: { value: String(value) },
        create: { key, value: String(value) },
      });
    }

    res.json({ success: true, message: 'Settings updated' });
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

// Get impact stats
router.get('/impact-stats', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), async (req, res) => {
  try {
    const stats = await prisma.impactStat.findMany({
      orderBy: { order: 'asc' },
    });

    res.json({ success: true, data: stats });
  } catch (error) {
    console.error('Get impact stats error:', error);
    res.status(500).json({ error: 'Failed to get impact stats' });
  }
});

// Update impact stats
router.put('/impact-stats', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), async (req, res) => {
  try {
    const { stats } = req.body;

    for (const stat of stats) {
      if (stat.id) {
        await prisma.impactStat.update({
          where: { id: stat.id },
          data: {
            label: stat.label,
            value: stat.value,
            icon: stat.icon,
            order: stat.order,
            isActive: stat.isActive,
          },
        });
      } else {
        await prisma.impactStat.create({
          data: {
            label: stat.label,
            value: stat.value,
            icon: stat.icon,
            order: stat.order || 0,
            isActive: stat.isActive !== false,
          },
        });
      }
    }

    res.json({ success: true, message: 'Impact stats updated' });
  } catch (error) {
    console.error('Update impact stats error:', error);
    res.status(500).json({ error: 'Failed to update impact stats' });
  }
});

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = './uploads';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

// Upload report
router.post('/reports', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { title, type, description, fiscalYear, quarter, amount } = req.body;

    const report = await prisma.report.create({
      data: {
        title,
        type,
        description,
        fileUrl: `/uploads/${req.file.filename}`,
        fiscalYear: fiscalYear ? parseInt(fiscalYear) : null,
        quarter: quarter ? parseInt(quarter) : null,
        amount: amount ? parseFloat(amount) : null,
        adminId: req.admin.id,
      },
    });

    res.status(201).json({ success: true, data: report });
  } catch (error) {
    console.error('Upload report error:', error);
    res.status(500).json({ error: 'Failed to upload report' });
  }
});

module.exports = router;
