const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { adminAuth, requireRole } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();
const prisma = new PrismaClient();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = './uploads/reports';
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
  limits: { fileSize: 20 * 1024 * 1024 }, // 20MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /pdf|doc|docx|xls|xlsx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) {
      return cb(null, true);
    }
    cb(new Error('Only PDF, DOC, XLS files are allowed'));
  },
});

// Get all reports (public)
router.get('/', async (req, res) => {
  try {
    const { type, year } = req.query;

    const where = {
      ...(type && { type }),
      ...(year && { fiscalYear: parseInt(year) }),
    };

    const reports = await prisma.report.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: reports });
  } catch (error) {
    console.error('Get reports error:', error);
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});

// Get single report
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const report = await prisma.report.findUnique({
      where: { id },
    });

    if (!report) {
      return res.status(404).json({ error: 'Report not found' });
    }

    res.json({ success: true, data: report });
  } catch (error) {
    console.error('Get report error:', error);
    res.status(500).json({ error: 'Failed to fetch report' });
  }
});

// Create report (admin)
router.post('/', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), upload.single('file'), async (req, res) => {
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
        fileUrl: `/uploads/reports/${req.file.filename}`,
        fiscalYear: fiscalYear ? parseInt(fiscalYear) : null,
        quarter: quarter ? parseInt(quarter) : null,
        amount: amount ? parseFloat(amount) : null,
        adminId: req.admin.id,
      },
    });

    res.status(201).json({ success: true, data: report });
  } catch (error) {
    console.error('Create report error:', error);
    res.status(500).json({ error: 'Failed to create report' });
  }
});

// Update report (admin)
router.put('/:id', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;
    const { title, type, description, fiscalYear, quarter, amount } = req.body;

    const report = await prisma.report.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(type && { type }),
        ...(description && { description }),
        ...(fiscalYear && { fiscalYear: parseInt(fiscalYear) }),
        ...(quarter && { quarter: parseInt(quarter) }),
        ...(amount && { amount: parseFloat(amount) }),
      },
    });

    res.json({ success: true, data: report });
  } catch (error) {
    console.error('Update report error:', error);
    res.status(500).json({ error: 'Failed to update report' });
  }
});

// Delete report (admin)
router.delete('/:id', adminAuth, requireRole('SUPER_ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;

    const report = await prisma.report.findUnique({ where: { id } });
    if (report && report.fileUrl) {
      // Delete file from disk
      const filePath = path.join(__dirname, '..', '..', report.fileUrl);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await prisma.report.delete({ where: { id } });

    res.json({ success: true, message: 'Report deleted' });
  } catch (error) {
    console.error('Delete report error:', error);
    res.status(500).json({ error: 'Failed to delete report' });
  }
});

module.exports = router;
