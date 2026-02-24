const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

// Get public testimonials
router.get('/testimonials', async (req, res) => {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: { isApproved: true },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: testimonials });
  } catch (error) {
    console.error('Get testimonials error:', error);
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

// Get featured testimonials
router.get('/testimonials/featured', async (req, res) => {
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

// Get board members
router.get('/board', async (req, res) => {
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

// Get public reports
router.get('/reports', async (req, res) => {
  try {
    const reports = await prisma.report.findMany({
      orderBy: { createdAt: 'desc' },
      take: 20,
    });

    res.json({ success: true, data: reports });
  } catch (error) {
    console.error('Get reports error:', error);
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});

// Get wallets
router.get('/wallets', async (req, res) => {
  try {
    const wallets = await prisma.wallet.findMany({
      where: { isActive: true },
    });

    res.json({ success: true, data: wallets });
  } catch (error) {
    console.error('Get wallets error:', error);
    res.status(500).json({ error: 'Failed to fetch wallets' });
  }
});

// Get impact stats
router.get('/impact-stats', async (req, res) => {
  try {
    const stats = await prisma.impactStat.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
    });

    res.json({ success: true, data: stats });
  } catch (error) {
    console.error('Get impact stats error:', error);
    res.status(500).json({ error: 'Failed to fetch impact stats' });
  }
});

// Get site settings
router.get('/settings', async (req, res) => {
  try {
    const settings = await prisma.siteSettings.findMany();
    
    const settingsMap = settings.reduce((acc, s) => {
      acc[s.key] = s.value;
      return acc;
    }, {});

    res.json({ success: true, data: settingsMap });
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

// Get transparency data
router.get('/transparency', async (req, res) => {
  try {
    const [totalRaised, totalDonations, activeCampaigns, recentDonations, wallets, reports] = await Promise.all([
      prisma.donation.aggregate({
        where: { status: 'COMPLETED' },
        _sum: { amount: true },
      }),
      prisma.donation.count({ where: { status: 'COMPLETED' } }),
      prisma.campaign.count({ where: { status: 'ACTIVE' } }),
      prisma.donation.findMany({
        where: { status: 'COMPLETED' },
        include: {
          campaign: { select: { title: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: 50,
      }),
      prisma.wallet.findMany({ where: { isActive: true } }),
      prisma.report.findMany({ orderBy: { createdAt: 'desc' }, take: 10 }),
    ]);

    res.json({
      success: true,
      data: {
        overview: {
          totalRaised: totalRaised._sum.amount || 0,
          totalDonations,
          activeCampaigns,
        },
        recentDonations: recentDonations.map(d => ({
          id: d.id,
          amount: d.amount,
          campaign: d.campaign.title,
          isAnonymous: d.isAnonymous,
          createdAt: d.createdAt,
        })),
        wallets,
        reports,
      },
    });
  } catch (error) {
    console.error('Get transparency data error:', error);
    res.status(500).json({ error: 'Failed to fetch transparency data' });
  }
});

// Get categories
router.get('/categories', async (req, res) => {
  try {
    const campaigns = await prisma.campaign.findMany({
      select: { category: true },
      distinct: ['category'],
    });

    const categories = campaigns.map(c => c.category);
    res.json({ success: true, data: categories });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

module.exports = router;
