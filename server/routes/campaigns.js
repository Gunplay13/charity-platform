const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { body, validationResult } = require('express-validator');
const { auth, adminAuth, requireRole } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();
const prisma = new PrismaClient();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = './uploads/images';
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
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) {
      return cb(null, true);
    }
    cb(new Error('Only image files are allowed'));
  },
});

// Get all campaigns (public)
router.get('/', async (req, res) => {
  try {
    const { status, category, featured, limit = 20, offset = 0, search } = req.query;

    const where = {
      status: status || 'ACTIVE',
      ...(category && { category }),
      ...(featured === 'true' && { featured: true }),
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [campaigns, total] = await Promise.all([
      prisma.campaign.findMany({
        where,
        include: {
          _count: { select: { donations: true } },
          donationPhotos: { take: 1 },
        },
        orderBy: { createdAt: 'desc' },
        take: parseInt(limit),
        skip: parseInt(offset),
      }),
      prisma.campaign.count({ where }),
    ]);

    const campaignsWithProgress = campaigns.map(campaign => ({
      ...campaign,
      progress: campaign.goal > 0 ? Math.min((campaign.raised / campaign.goal) * 100, 100) : 0,
      donorCount: campaign._count.donations,
    }));

    res.json({
      success: true,
      data: campaignsWithProgress,
      pagination: {
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get campaigns error:', error);
    res.status(500).json({ error: 'Failed to fetch campaigns' });
  }
});

// Get featured campaigns
router.get('/featured', async (req, res) => {
  try {
    const campaigns = await prisma.campaign.findMany({
      where: { featured: true, status: 'ACTIVE' },
      include: {
        _count: { select: { donations: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 6,
    });

    const campaignsWithProgress = campaigns.map(campaign => ({
      ...campaign,
      progress: campaign.goal > 0 ? Math.min((campaign.raised / campaign.goal) * 100, 100) : 0,
      donorCount: campaign._count.donations,
    }));

    res.json({ success: true, data: campaignsWithProgress });
  } catch (error) {
    console.error('Get featured campaigns error:', error);
    res.status(500).json({ error: 'Failed to fetch featured campaigns' });
  }
});

// Get single campaign (public)
router.get('/:slug', async (req, res) => {
  try {
    const { slug } = req.params;

    const campaign = await prisma.campaign.findUnique({
      where: { slug },
      include: {
        donations: {
          where: { status: 'COMPLETED', isAnonymous: false },
          include: { user: { select: { firstName: true } } },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        updates: {
          where: { isPublic: true },
          orderBy: { createdAt: 'desc' },
        },
        donationPhotos: {
          orderBy: { order: 'asc' },
        },
        milestones: {
          orderBy: { createdAt: 'asc' },
        },
        _count: { select: { donations: true } },
      },
    });

    if (!campaign) {
      return res.status(404).json({ error: 'Campaign not found' });
    }

    res.json({
      success: true,
      data: {
        ...campaign,
        progress: campaign.goal > 0 ? Math.min((campaign.raised / campaign.goal) * 100, 100) : 0,
        donorCount: campaign._count.donations,
        recentDonations: campaign.donations.map(d => ({
          id: d.id,
          amount: d.amount,
          firstName: d.isAnonymous ? 'Anonymous' : d.user?.firstName || 'Anonymous',
          createdAt: d.createdAt,
        })),
      },
    });
  } catch (error) {
    console.error('Get campaign error:', error);
    res.status(500).json({ error: 'Failed to fetch campaign' });
  }
});

// Create campaign (admin only)
router.post('/', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), [
  body('title').trim().notEmpty(),
  body('description').notEmpty(),
  body('goal').isFloat({ min: 1 }),
  body('category').trim().notEmpty(),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, shortDescription, goal, category, startDate, endDate, location, organizer } = req.body;

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') + '-' + Date.now();

    const campaign = await prisma.campaign.create({
      data: {
        title,
        slug,
        description,
        shortDescription,
        goal: parseFloat(goal),
        category,
        startDate: startDate ? new Date(startDate) : new Date(),
        endDate: endDate ? new Date(endDate) : null,
        location,
        organizer,
        status: 'ACTIVE',
      },
    });

    res.status(201).json({ success: true, data: campaign });
  } catch (error) {
    console.error('Create campaign error:', error);
    res.status(500).json({ error: 'Failed to create campaign' });
  }
});

// Update campaign (admin only)
router.put('/:id', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, shortDescription, goal, category, status, featured, startDate, endDate, location, organizer, heroImage } = req.body;

    const campaign = await prisma.campaign.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(shortDescription && { shortDescription }),
        ...(goal && { goal: parseFloat(goal) }),
        ...(category && { category }),
        ...(status && { status }),
        ...(featured !== undefined && { featured }),
        ...(startDate && { startDate: new Date(startDate) }),
        ...(endDate && { endDate: new Date(endDate) }),
        ...(location && { location }),
        ...(organizer && { organizer }),
        ...(heroImage && { heroImage }),
      },
    });

    res.json({ success: true, data: campaign });
  } catch (error) {
    console.error('Update campaign error:', error);
    res.status(500).json({ error: 'Failed to update campaign' });
  }
});

// Delete campaign (admin only)
router.delete('/:id', adminAuth, requireRole('SUPER_ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.campaign.delete({ where: { id } });

    res.json({ success: true, message: 'Campaign deleted successfully' });
  } catch (error) {
    console.error('Delete campaign error:', error);
    res.status(500).json({ error: 'Failed to delete campaign' });
  }
});

// Upload campaign image (admin only)
router.post('/:id/images', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), upload.single('image'), async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    const imageUrl = `/uploads/images/${req.file.filename}`;

    // Update campaign hero image if it's the first one
    const campaign = await prisma.campaign.findUnique({ where: { id } });
    if (!campaign.heroImage) {
      await prisma.campaign.update({
        where: { id },
        data: { heroImage: imageUrl },
      });
    }

    res.json({ success: true, data: { url: imageUrl } });
  } catch (error) {
    console.error('Upload image error:', error);
    res.status(500).json({ error: 'Failed to upload image' });
  }
});

// Add donation photo (admin only)
router.post('/:id/photos', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), upload.single('image'), async (req, res) => {
  try {
    const { id } = req.params;
    const { description, caption } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    const imageUrl = `/uploads/images/${req.file.filename}`;

    // Get current max order
    const maxOrder = await prisma.donationPhoto.aggregate({
      where: { campaignId: id },
      _max: { order: true },
    });

    const photo = await prisma.donationPhoto.create({
      data: {
        campaignId: id,
        image: imageUrl,
        description,
        caption,
        order: (maxOrder._max.order || 0) + 1,
      },
    });

    res.status(201).json({ success: true, data: photo });
  } catch (error) {
    console.error('Add donation photo error:', error);
    res.status(500).json({ error: 'Failed to add donation photo' });
  }
});

// Get all campaigns (admin)
router.get('/admin/all', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN', 'MODERATOR'), async (req, res) => {
  try {
    const { status, limit = 50, offset = 0 } = req.query;

    const where = {
      ...(status && { status }),
    };

    const [campaigns, total] = await Promise.all([
      prisma.campaign.findMany({
        where,
        include: {
          _count: { select: { donations: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: parseInt(limit),
        skip: parseInt(offset),
      }),
      prisma.campaign.count({ where }),
    ]);

    res.json({
      success: true,
      data: campaigns,
      pagination: {
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
      },
    });
  } catch (error) {
    console.error('Get all campaigns admin error:', error);
    res.status(500).json({ error: 'Failed to fetch campaigns' });
  }
});

module.exports = router;
