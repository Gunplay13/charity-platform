const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { body, validationResult } = require('express-validator');
const { auth, adminAuth, requireRole } = require('../middleware/auth');
const { sendDonationReceipt, sendAdminNotification } = require('../utils/email');

const router = express.Router();
const prisma = new PrismaClient();

// Get donations (public - only completed donations for a campaign)
router.get('/campaign/:campaignId', async (req, res) => {
  try {
    const { campaignId } = req.params;
    const { limit = 20, offset = 0 } = req.query;

    const [donations, total] = await Promise.all([
      prisma.donation.findMany({
        where: { campaignId, status: 'COMPLETED', isAnonymous: false },
        include: {
          user: { select: { firstName: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: parseInt(limit),
        skip: parseInt(offset),
      }),
      prisma.donation.count({
        where: { campaignId, status: 'COMPLETED', isAnonymous: false },
      }),
    ]);

    const formattedDonations = donations.map(d => ({
      id: d.id,
      amount: d.amount,
      firstName: d.isAnonymous ? 'Anonymous' : d.user?.firstName || 'Anonymous',
      message: d.message,
      createdAt: d.createdAt,
    }));

    res.json({
      success: true,
      data: formattedDonations,
      pagination: { total, limit: parseInt(limit), offset: parseInt(offset) },
    });
  } catch (error) {
    console.error('Get campaign donations error:', error);
    res.status(500).json({ error: 'Failed to fetch donations' });
  }
});

// Get all donations (user)
router.get('/my', auth, async (req, res) => {
  try {
    const donations = await prisma.donation.findMany({
      where: { userId: req.user.id },
      include: {
        campaign: { select: { title: true, slug: true, heroImage: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: donations });
  } catch (error) {
    console.error('Get my donations error:', error);
    res.status(500).json({ error: 'Failed to fetch donations' });
  }
});

// Get single donation
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const donation = await prisma.donation.findUnique({
      where: { id },
      include: {
        campaign: { select: { title: true, slug: true } },
        user: { select: { email: true, firstName: true, lastName: true } },
      },
    });

    if (!donation) {
      return res.status(404).json({ error: 'Donation not found' });
    }

    res.json({ success: true, data: donation });
  } catch (error) {
    console.error('Get donation error:', error);
    res.status(500).json({ error: 'Failed to fetch donation' });
  }
});

// Create donation
router.post('/', [
  body('campaignId').trim().notEmpty(),
  body('amount').isFloat({ min: 1 }),
  body('paymentMethod').isIn(['STRIPE', 'PAYPAL', 'CASH_APP', 'BITCOIN', 'ETHEREUM', 'BANK_TRANSFER']),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { campaignId, amount, paymentMethod, isAnonymous, isRecurring, recurringInterval, message, userId, firstName, lastName, email } = req.body;

    // Verify campaign exists
    const campaign = await prisma.campaign.findUnique({
      where: { id: campaignId },
    });

    if (!campaign) {
      return res.status(404).json({ error: 'Campaign not found' });
    }

    // Check if user is authenticated but not logged in
    let finalUserId = userId;
    
    // Create user if not logged in
    if (!finalUserId && email) {
      const bcrypt = require('bcryptjs');
      const salt = await bcrypt.genSalt(10);
      const tempPassword = Math.random().toString(36).slice(-8);
      const hashedPassword = await bcrypt.hash(tempPassword, salt);

      const newUser = await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          firstName: firstName || 'Guest',
          lastName: lastName || 'Donor',
        },
      });
      finalUserId = newUser.id;
    }

    const donation = await prisma.donation.create({
      data: {
        userId: finalUserId,
        campaignId,
        amount: parseFloat(amount),
        paymentMethod,
        isAnonymous: isAnonymous || false,
        isRecurring: isRecurring || false,
        recurringInterval,
        message,
        status: 'PENDING',
      },
      include: {
        campaign: { select: { title: true } },
        user: { select: { email: true, firstName: true, lastName: true } },
      },
    });

    // Create transaction record
    await prisma.transaction.create({
      data: {
        userId: finalUserId || 'anonymous',
        donationId: donation.id,
        type: 'DONATION',
        amount: parseFloat(amount),
        paymentMethod,
        status: 'PENDING',
      },
    });

    // Send admin notification
    sendAdminNotification(donation);

    res.status(201).json({
      success: true,
      data: donation,
      clientSecret: paymentMethod === 'STRIPE' ? 'stripe_client_secret_placeholder' : null,
    });
  } catch (error) {
    console.error('Create donation error:', error);
    res.status(500).json({ error: 'Failed to create donation' });
  }
});

// Update donation status (admin only)
router.put('/:id/status', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), [
  body('status').isIn(['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'REFUNDED', 'CANCELLED']),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { status, transactionId, proofImage } = req.body;

    const donation = await prisma.donation.findUnique({
      where: { id },
      include: { campaign: true },
    });

    if (!donation) {
      return res.status(404).json({ error: 'Donation not found' });
    }

    const previousStatus = donation.status;
    
    const updatedDonation = await prisma.donation.update({
      where: { id },
      data: {
        status,
        ...(transactionId && { transactionId }),
        ...(proofImage && { proofImage }),
      },
      include: {
        campaign: { select: { title: true, raised: true } },
        user: { select: { email: true, firstName: true, lastName: true } },
      },
    });

    // Update campaign raised amount
    if (status === 'COMPLETED' && previousStatus !== 'COMPLETED') {
      await prisma.campaign.update({
        where: { id: donation.campaignId },
        data: {
          raised: { increment: donation.amount },
        },
      });

      // Update transaction status
      await prisma.transaction.updateMany({
        where: { donationId: id },
        data: { status: 'COMPLETED', completedAt: new Date() },
      });

      // Send receipt email
      sendDonationReceipt(updatedDonation);
    }

    res.json({ success: true, data: updatedDonation });
  } catch (error) {
    console.error('Update donation status error:', error);
    res.status(500).json({ error: 'Failed to update donation status' });
  }
});

// Get all donations (admin)
router.get('/admin/all', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN', 'MODERATOR'), async (req, res) => {
  try {
    const { status, campaignId, paymentMethod, startDate, endDate, limit = 50, offset = 0 } = req.query;

    const where = {
      ...(status && { status }),
      ...(campaignId && { campaignId }),
      ...(paymentMethod && { paymentMethod }),
      ...(startDate && { createdAt: { gte: new Date(startDate) } }),
      ...(endDate && { createdAt: { lte: new Date(endDate) } }),
    };

    const [donations, total] = await Promise.all([
      prisma.donation.findMany({
        where,
        include: {
          campaign: { select: { title: true, slug: true } },
          user: { select: { email: true, firstName: true, lastName: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: parseInt(limit),
        skip: parseInt(offset),
      }),
      prisma.donation.count({ where }),
    ]);

    const totalAmount = await prisma.donation.aggregate({
      where: { ...where, status: 'COMPLETED' },
      _sum: { amount: true },
    });

    res.json({
      success: true,
      data: donations,
      summary: {
        totalAmount: totalAmount._sum.amount || 0,
        totalCount: total,
      },
      pagination: { total, limit: parseInt(limit), offset: parseInt(offset) },
    });
  } catch (error) {
    console.error('Get all donations admin error:', error);
    res.status(500).json({ error: 'Failed to fetch donations' });
  }
});

// Export donations CSV (admin)
router.get('/admin/export', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN'), async (req, res) => {
  try {
    const donations = await prisma.donation.findMany({
      where: { status: 'COMPLETED' },
      include: {
        campaign: { select: { title: true } },
        user: { select: { email: true, firstName: true, lastName: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    const csvHeader = 'ID,Campaign,Amount,Currency,Payment Method,Status,Anonymous,First Name,Last Name,Email,Message,Created At\n';
    const csvRows = donations.map(d => 
      `"${d.id}","${d.campaign.title}",${d.amount},${d.currency},${d.paymentMethod},${d.status},${d.isAnonymous},"${d.user?.firstName || ''}","${d.user?.lastName || ''}","${d.user?.email || ''}","${d.message || ''}","${d.createdAt}"`
    ).join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=donations.csv');
    res.send(csvHeader + csvRows);
  } catch (error) {
    console.error('Export donations error:', error);
    res.status(500).json({ error: 'Failed to export donations' });
  }
});

module.exports = router;
