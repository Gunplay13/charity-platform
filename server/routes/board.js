const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { body, validationResult } = require('express-validator');
const { adminAuth, requireRole } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();
const prisma = new PrismaClient();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = './uploads/images/board';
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
  limits: { fileSize: 5 * 1024 * 1024 },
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

// Get all board members (public - only active)
router.get('/', async (req, res) => {
  try {
    const boardMembers = await prisma.boardMember.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
    });

    res.json({ success: true, data: boardMembers });
  } catch (error) {
    console.error('Get board members error:', error);
    res.status(500).json({ error: 'Failed to fetch board members' });
  }
});

// Get all board members (admin - includes inactive)
router.get('/admin/all', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), async (req, res) => {
  try {
    const boardMembers = await prisma.boardMember.findMany({
      orderBy: { order: 'asc' },
    });

    res.json({ success: true, data: boardMembers });
  } catch (error) {
    console.error('Get all board members error:', error);
    res.status(500).json({ error: 'Failed to fetch board members' });
  }
});

// Get single board member
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const boardMember = await prisma.boardMember.findUnique({
      where: { id },
    });

    if (!boardMember) {
      return res.status(404).json({ error: 'Board member not found' });
    }

    res.json({ success: true, data: boardMember });
  } catch (error) {
    console.error('Get board member error:', error);
    res.status(500).json({ error: 'Failed to fetch board member' });
  }
});

// Create board member (admin)
router.post('/', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), upload.single('photo'), async (req, res) => {
  try {
    const { name, title, bio, linkedin, twitter, email, order } = req.body;

    const photo = req.file ? `/uploads/images/board/${req.file.filename}` : null;

    const boardMember = await prisma.boardMember.create({
      data: {
        name,
        title,
        bio,
        photo: photo || '/images/board/placeholder.jpg',
        linkedin,
        twitter,
        email,
        order: order ? parseInt(order) : 0,
      },
    });

    res.status(201).json({ success: true, data: boardMember });
  } catch (error) {
    console.error('Create board member error:', error);
    res.status(500).json({ error: 'Failed to create board member' });
  }
});

// Update board member (admin)
router.put('/:id', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), upload.single('photo'), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, title, bio, linkedin, twitter, email, order, isActive } = req.body;

    const updateData = {
      ...(name && { name }),
      ...(title && { title }),
      ...(bio && { bio }),
      ...(linkedin && { linkedin }),
      ...(twitter && { twitter }),
      ...(email && { email }),
      ...(order && { order: parseInt(order) }),
      ...(isActive !== undefined && { isActive }),
    };

    if (req.file) {
      updateData.photo = `/uploads/images/board/${req.file.filename}`;
    }

    const boardMember = await prisma.boardMember.update({
      where: { id },
      data: updateData,
    });

    res.json({ success: true, data: boardMember });
  } catch (error) {
    console.error('Update board member error:', error);
    res.status(500).json({ error: 'Failed to update board member' });
  }
});

// Delete board member (admin)
router.delete('/:id', adminAuth, requireRole('SUPER_ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.boardMember.delete({ where: { id } });

    res.json({ success: true, message: 'Board member deleted' });
  } catch (error) {
    console.error('Delete board member error:', error);
    res.status(500).json({ error: 'Failed to delete board member' });
  }
});

// Reorder board members (admin)
router.put('/reorder', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), async (req, res) => {
  try {
    const { boardMembers } = req.body;

    for (const member of boardMembers) {
      await prisma.boardMember.update({
        where: { id: member.id },
        data: { order: member.order },
      });
    }

    res.json({ success: true, message: 'Board members reordered' });
  } catch (error) {
    console.error('Reorder board members error:', error);
    res.status(500).json({ error: 'Failed to reorder board members' });
  }
});

module.exports = router;
