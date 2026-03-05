const express = require('express');
const { PrismaClient } = require('@prisma/client');
const Stripe = require('stripe');
const { body, validationResult } = require('express-validator');
const { auth } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Create Stripe payment intent
router.post('/stripe/create-payment-intent', auth, async (req, res) => {
  try {
    const { donationId, amount, currency = 'usd' } = req.body;

    const donation = await prisma.donation.findUnique({
      where: { id: donationId },
      include: { campaign: true },
    });

    if (!donation) {
      return res.status(404).json({ error: 'Donation not found' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency,
      metadata: {
        donationId: donation.id,
        campaignId: donation.campaignId,
        userId: req.user.id,
      },
    });

    res.json({
      success: true,
      data: {
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
      },
    });
  } catch (error) {
    console.error('Create payment intent error:', error);
    res.status(500).json({ error: 'Failed to create payment intent' });
  }
});

// Get Stripe publishable key
router.get('/stripe/config', (req, res) => {
  res.json({
    success: true,
    data: {
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
    },
  });
});

// Create Stripe Checkout session (no auth required)
router.post('/stripe/create-checkout-session', async (req, res) => {
  try {
    const { amount, campaignId, campaignTitle, isGeneralFund } = req.body;

    // Validate amount
    const donationAmount = parseFloat(amount);
    if (!donationAmount || donationAmount < 1) {
      return res.status(400).json({ error: 'Invalid donation amount' });
    }

    // Get the client URL from environment
    const clientUrl = process.env.CLIENT_URL || 'http://localhost:3000';

    // Create Stripe Checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: isGeneralFund ? 'General Fund Donation' : `Donation: ${campaignTitle || 'Campaign'}`,
              description: isGeneralFund 
                ? 'Support our mission with a general donation'
                : `Donation to support ${campaignTitle || 'our campaign'}`,
            },
            unit_amount: Math.round(donationAmount * 100), // Convert to cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${clientUrl}/success?session_id={CHECKOUT_SESSION_ID}&amount=${donationAmount}`,
      cancel_url: `${clientUrl}/cancel`,
      metadata: {
        campaignId: campaignId || 'general-fund',
        isGeneralFund: isGeneralFund ? 'true' : 'false',
      },
    });

    res.json({
      success: true,
      data: {
        sessionId: session.id,
        url: session.url,
      },
    });
  } catch (error) {
    console.error('Create Stripe Checkout session error:', error);
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});

// Verify Stripe Checkout session
router.get('/stripe/verify-session', async (req, res) => {
  try {
    const { sessionId } = req.query;

    if (!sessionId) {
      return res.status(400).json({ error: 'Session ID is required' });
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === 'paid') {
      // Record the donation in the database
      const amount = session.amount_total / 100; // Convert from cents
      const campaignId = session.metadata?.campaignId || 'general-fund';
      const isGeneralFund = session.metadata?.isGeneralFund === 'true';

      // Try to find a campaign if not general fund
      let targetCampaignId = campaignId;
      if (!isGeneralFund && campaignId !== 'general-fund') {
        const campaign = await prisma.campaign.findUnique({
          where: { id: campaignId },
        });
        if (!campaign) {
          // Fall back to general fund if campaign not found
          targetCampaignId = 'general-fund';
        }
      }

      // Create donation record
      await prisma.donation.create({
        data: {
          campaignId: targetCampaignId,
          amount: amount,
          currency: 'USD',
          paymentMethod: 'STRIPE',
          status: 'COMPLETED',
          isAnonymous: false,
          transactionId: session.payment_intent,
        },
      });

      // Update campaign raised amount if not general fund
      if (!isGeneralFund && targetCampaignId !== 'general-fund') {
        await prisma.campaign.update({
          where: { id: targetCampaignId },
          data: { raised: { increment: amount } },
        });
      }

      res.json({
        success: true,
        data: {
          verified: true,
          amount: amount,
          campaignId: targetCampaignId,
        },
      });
    } else {
      res.json({
        success: true,
        data: {
          verified: false,
          status: session.payment_status,
        },
      });
    }
  } catch (error) {
    console.error('Verify Stripe session error:', error);
    res.status(500).json({ error: 'Failed to verify session' });
  }
});

// Create PayPal order
router.post('/paypal/create-order', async (req, res) => {
  try {
    const { donationId, amount, currency = 'USD' } = req.body;

    const donation = await prisma.donation.findUnique({
      where: { id: donationId },
      include: { campaign: true },
    });

    if (!donation) {
      return res.status(404).json({ error: 'Donation not found' });
    }

    // In production, use PayPal SDK to create order
    const order = {
      id: `PAYPAL-${Date.now()}`,
      status: 'CREATED',
      amount,
      currency,
      donationId,
    };

    // Update transaction with PayPal order ID
    await prisma.transaction.updateMany({
      where: { donationId },
      data: { paypalOrderId: order.id },
    });

    res.json({ success: true, data: order });
  } catch (error) {
    console.error('Create PayPal order error:', error);
    res.status(500).json({ error: 'Failed to create PayPal order' });
  }
});

// Capture PayPal payment
router.post('/paypal/capture-order', async (req, res) => {
  try {
    const { orderId, donationId } = req.body;

    // In production, use PayPal SDK to capture order
    const capture = {
      id: orderId,
      status: 'COMPLETED',
    };

    // Update donation and transaction status
    await prisma.donation.update({
      where: { id: donationId },
      data: { status: 'COMPLETED', transactionId: orderId },
    });

    await prisma.transaction.updateMany({
      where: { donationId },
      data: { status: 'COMPLETED', completedAt: new Date() },
    });

    // Update campaign raised amount
    const donation = await prisma.donation.findUnique({ where: { id: donationId } });
    await prisma.campaign.update({
      where: { id: donation.campaignId },
      data: { raised: { increment: donation.amount } },
    });

    res.json({ success: true, data: capture });
  } catch (error) {
    console.error('Capture PayPal order error:', error);
    res.status(500).json({ error: 'Failed to capture PayPal order' });
  }
});

// Get crypto payment details
router.get('/crypto/payment-details', async (req, res) => {
  try {
    const { type, amount } = req.query;

    // Get wallet address
    const wallet = await prisma.wallet.findFirst({
      where: { type: type.toUpperCase(), isActive: true },
    });

    if (!wallet) {
      return res.status(404).json({ error: 'Wallet not configured' });
    }

    // In production, generate unique payment address for each transaction
    const paymentDetails = {
      type: type.toUpperCase(),
      address: wallet.address,
      amount: parseFloat(amount),
      network: wallet.network,
      qrCode: wallet.qrCode,
      // In production, generate a unique payment address using crypto payment processor
      paymentUri: `${type.toLowerCase()}:${wallet.address}?amount=${amount}`,
    };

    res.json({ success: true, data: paymentDetails });
  } catch (error) {
    console.error('Get crypto payment details error:', error);
    res.status(500).json({ error: 'Failed to get payment details' });
  }
});

// Get Cash App link
router.get('/cashapp/link', (req, res) => {
  res.json({
    success: true,
    data: {
      link: process.env.CASH_APP_LINK,
      instructions: 'Scan the QR code or click the link to donate via Cash App',
    },
  });
});

// Verify crypto payment (webhook would handle this in production)
router.post('/crypto/verify', async (req, res) => {
  try {
    const { txHash, donationId, amount } = req.body;

    // In production, verify transaction on blockchain
    // This is a simplified version
    const verified = true; // Assume verified for demo

    if (verified) {
      await prisma.donation.update({
        where: { id: donationId },
        data: { status: 'COMPLETED', transactionId: txHash },
      });

      await prisma.transaction.updateMany({
        where: { donationId },
        data: { status: 'COMPLETED', cryptoTxHash: txHash, completedAt: new Date() },
      });

      // Update campaign raised amount
      const donation = await prisma.donation.findUnique({ where: { id: donationId } });
      await prisma.campaign.update({
        where: { id: donation.campaignId },
        data: { raised: { increment: parseFloat(amount) } },
      });
    }

    res.json({ success: true, verified });
  } catch (error) {
    console.error('Verify crypto payment error:', error);
    res.status(500).json({ error: 'Failed to verify payment' });
  }
});

// Get wallet balances
router.get('/crypto/balances', async (req, res) => {
  try {
    const wallets = await prisma.wallet.findMany({
      where: { isActive: true },
    });

    // In production, fetch real balances from blockchain
    const balances = wallets.map(wallet => ({
      type: wallet.type,
      address: wallet.address,
      balance: wallet.balance,
      network: wallet.network,
    }));

    res.json({ success: true, data: balances });
  } catch (error) {
    console.error('Get wallet balances error:', error);
    res.status(500).json({ error: 'Failed to get wallet balances' });
  }
});

module.exports = router;
