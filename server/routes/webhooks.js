const express = require('express');
const { PrismaClient } = require('@prisma/client');
const Stripe = require('stripe');

const router = express.Router();
const prisma = new PrismaClient();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Stripe webhook
router.post('/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      await handleStripePayment(paymentIntent);
      break;
    case 'payment_intent.payment_failed':
      const failedPayment = event.data.object;
      await handleFailedPayment(failedPayment);
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
});

// Handle successful Stripe payment
async function handleStripePayment(paymentIntent) {
  try {
    const { donationId, campaignId, userId } = paymentIntent.metadata;

    if (!donationId) {
      console.error('No donation ID in payment intent metadata');
      return;
    }

    // Update donation status
    const donation = await prisma.donation.update({
      where: { id: donationId },
      data: {
        status: 'COMPLETED',
        transactionId: paymentIntent.id,
      },
      include: { campaign: true },
    });

    // Update transaction
    await prisma.transaction.updateMany({
      where: { donationId },
      data: {
        status: 'COMPLETED',
        stripePaymentId: paymentIntent.id,
        completedAt: new Date(),
      },
    });

    // Update campaign raised amount
    await prisma.campaign.update({
      where: { id: campaignId },
      data: { raised: { increment: donation.amount } },
    });

    console.log(`Payment succeeded for donation ${donationId}`);
  } catch (error) {
    console.error('Error handling successful payment:', error);
  }
}

// Handle failed payment
async function handleFailedPayment(paymentIntent) {
  try {
    const { donationId } = paymentIntent.metadata;

    if (!donationId) return;

    await prisma.donation.update({
      where: { id: donationId },
      data: { status: 'FAILED' },
    });

    await prisma.transaction.updateMany({
      where: { donationId },
      data: { status: 'FAILED' },
    });

    console.log(`Payment failed for donation ${donationId}`);
  } catch (error) {
    console.error('Error handling failed payment:', error);
  }
}

// PayPal webhook
router.post('/paypal', async (req, res) => {
  try {
    const event = req.body;
    
    // Verify webhook signature in production
    // const isValid = verifyPayPalWebhook(req.body, req.headers['paypal-transmission-sig'], req.headers['paypal-transmission-id']);
    
    console.log('PayPal webhook received:', event.event_type);

    switch (event.event_type) {
      case 'CHECKOUT.ORDER.APPROVED':
        // Order was approved
        break;
      case 'PAYMENT.CAPTURE.COMPLETED':
        const { custom_id, supplementary_data } = event.resource;
        if (custom_id) {
          await handlePayPalPayment(custom_id);
        }
        break;
      case 'PAYMENT.CAPTURE.DENIED':
        // Payment was denied
        break;
    }

    res.json({ received: true });
  } catch (error) {
    console.error('PayPal webhook error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

async function handlePayPalPayment(donationId) {
  try {
    const donation = await prisma.donation.update({
      where: { id: donationId },
      data: { status: 'COMPLETED' },
    });

    await prisma.transaction.updateMany({
      where: { donationId },
      data: { status: 'COMPLETED', completedAt: new Date() },
    });

    await prisma.campaign.update({
      where: { id: donation.campaignId },
      data: { raised: { increment: donation.amount } },
    });
  } catch (error) {
    console.error('Error handling PayPal payment:', error);
  }
}

// Crypto webhook (for services like Coinbase Commerce, BTCPay Server)
router.post('/crypto', async (req, res) => {
  try {
    const { type, txHash, amount, currency, donationId } = req.body;

    console.log('Crypto webhook received:', type);

    if (type === 'payment_received' && donationId) {
      const donation = await prisma.donation.update({
        where: { id: donationId },
        data: {
          status: 'COMPLETED',
          transactionId: txHash,
        },
      });

      await prisma.transaction.updateMany({
        where: { donationId },
        data: {
          status: 'COMPLETED',
          cryptoTxHash: txHash,
          completedAt: new Date(),
        },
      });

      await prisma.campaign.update({
        where: { id: donation.campaignId },
        data: { raised: { increment: parseFloat(amount) } },
      });
    }

    res.json({ received: true });
  } catch (error) {
    console.error('Crypto webhook error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

module.exports = router;
