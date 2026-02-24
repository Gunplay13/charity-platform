const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { body, validationResult } = require('express-validator');
const { auth, adminAuth, requireRole } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// Get all testimonials (public)
router.get('/', async (req, res) => {
  try {
    const { limit = 20, offset = 0 } = req.query;

    const [testimonials, total] = await Promise.all([
      prisma.testimonial.findMany({
        where: { isApproved: true },
        orderBy: { createdAt: 'desc' },
        take: parseInt(limit),
        skip: parseInt(offset),
      }),
      prisma.testimonial.count({ where: { isApproved: true } }),
    ]);

    res.json({
      success: true,
      data: testimonials,
      pagination: { total, limit: parseInt(limit), offset: parseInt(offset) },
    });
  } catch (error) {
    console.error('Get testimonials error:', error);
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

// Get featured testimonials
router.get('/featured', async (req, res) => {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: { isApproved: true, isFeatured: true },
      take: 5,
    });

    res.json({ success: true, data: testimonials });
  } catch (error) {
    console.error('Get featured testimonials error:', error);
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

// Create testimonial (user)
router.post('/', auth, [
  body('content').notEmpty(),
  body('rating').isInt({ min: 1, max: 5 }),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { content, rating, name, role, company, imageUrl } = req.body;

    const testimonial = await prisma.testimonial.create({
      data: {
        userId: req.user.id,
        content,
        rating,
        name: name || `${req.user.firstName} ${req.user.lastName}`,
        role,
        company,
        imageUrl,
        isApproved: false, // Requires admin approval
      },
    });

    res.status(201).json({ success: true, data: testimonial });
  } catch (error) {
    console.error('Create testimonial error:', error);
    res.status(500).json({ error: 'Failed to create testimonial' });
  }
});

// Get all testimonials (admin)
router.get('/admin/all', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN', 'MODERATOR'), async (req, res) => {
  try {
    const { isApproved, limit = 50, offset = 0 } = req.query;

    const where = {
      ...(isApproved !== undefined && { isApproved: isApproved === 'true' }),
    };

    const [testimonials, total] = await Promise.all([
      prisma.testimonial.findMany({
        where,
        include: { user: { select: { email: true, firstName: true, lastName: true } } },
        orderBy: { createdAt: 'desc' },
        take: parseInt(limit),
        skip: parseInt(offset),
      }),
      prisma.testimonial.count({ where }),
    ]);

    res.json({
      success: true,
      data: testimonials,
      pagination: { total, limit: parseInt(limit), offset: parseInt(offset) },
    });
  } catch (error) {
    console.error('Get all testimonials admin error:', error);
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

// Approve testimonial (admin)
router.put('/:id/approve', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;

    const testimonial = await prisma.testimonial.update({
      where: { id },
      data: { isApproved: true },
    });

    res.json({ success: true, data: testimonial });
  } catch (error) {
    console.error('Approve testimonial error:', error);
    res.status(500).json({ error: 'Failed to approve testimonial' });
  }
});

// Feature testimonial (admin)
router.put('/:id/feature', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;
    const { isFeatured } = req.body;

    const testimonial = await prisma.testimonial.update({
      where: { id },
      data: { isFeatured },
    });

    res.json({ success: true, data: testimonial });
  } catch (error) {
    console.error('Feature testimonial error:', error);
    res.status(500).json({ error: 'Failed to feature testimonial' });
  }
});

// Delete testimonial (admin)
router.delete('/:id', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.testimonial.delete({ where: { id } });

    res.json({ success: true, message: 'Testimonial deleted' });
  } catch (error) {
    console.error('Delete testimonial error:', error);
    res.status(500).json({ error: 'Failed to delete testimonial' });
  }
});

module.exports = router;
