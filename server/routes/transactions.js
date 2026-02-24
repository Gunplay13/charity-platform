const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { auth, adminAuth, requireRole } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// Get user transactions
router.get('/my', auth, async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      where: { userId: req.user.id },
      include: {
        donation: { select: { id: true, campaignId: true, amount: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: transactions });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

// Get all transactions (admin)
router.get('/admin/all', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN', 'MODERATOR'), async (req, res) => {
  try {
    const { status, type, paymentMethod, limit = 50, offset = 0 } = req.query;

    const where = {
      ...(status && { status }),
      ...(type && { type }),
      ...(paymentMethod && { paymentMethod }),
    };

    const [transactions, total] = await Promise.all([
      prisma.transaction.findMany({
        where,
        include: {
          user: { select: { email: true, firstName: true, lastName: true } },
          donation: { select: { id: true, campaignId: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: parseInt(limit),
        skip: parseInt(offset),
      }),
      prisma.transaction.count({ where }),
    ]);

    res.json({
      success: true,
      data: transactions,
      pagination: { total, limit: parseInt(limit), offset: parseInt(offset) },
    });
  } catch (error) {
    console.error('Get all transactions error:', error);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

// Get single transaction
router.get('/:id', adminAuth, requireRole('ADMIN', 'SUPER_ADMIN', 'MODERATOR'), async (req, res) => {
  try {
    const { id } = req.params;

    const transaction = await prisma.transaction.findUnique({
      where: { id },
      include: {
        user: { select: { email: true, firstName: true, lastName: true } },
        donation: { select: { id: true, campaignId: true, amount: true } },
      },
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({ success: true, data: transaction });
  } catch (error) {
    console.error('Get transaction error:', error);
    res.status(500).json({ error: 'Failed to fetch transaction' });
  }
});

module.exports = router;
