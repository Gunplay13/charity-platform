const nodemailer = require('nodemailer');

// Configure email transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Email templates
const getDonationReceiptTemplate = (donation) => {
  const { amount, currency, campaign, firstName, lastName, isAnonymous, message } = donation;
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Thank You for Your Donation</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .amount { font-size: 36px; font-weight: bold; color: #667eea; margin: 20px 0; }
        .details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
        .detail-label { font-weight: 600; color: #666; }
        .message-box { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #667eea; }
        .footer { text-align: center; margin-top: 20px; color: #999; font-size: 14px; }
        .btn { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; margin-top: 20px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>🙏 Thank You for Your Donation!</h1>
      </div>
      <div class="content">
        <p>Dear ${firstName || 'Donor'},</p>
        <p>Your generous donation has been received. Every contribution makes a difference in the lives of those we serve.</p>
        
        <div class="amount">${currency === 'USD' ? '$' : ''}${amount.toLocaleString()} ${currency}</div>
        
        <div class="details">
          <div class="detail-row">
            <span class="detail-label">Campaign</span>
            <span>${campaign?.title || 'General Fund'}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Donation ID</span>
            <span>${donation.id}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Date</span>
            <span>${new Date(donation.createdAt).toLocaleDateString()}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Status</span>
            <span style="color: green;">✓ Completed</span>
          </div>
        </div>
        
        ${message ? `
        <div class="message-box">
          <strong>Your Message:</strong>
          <p>${message}</p>
        </div>
        ` : ''}
        
        <p>Your donation is tax-deductible. Please keep this email as your receipt for tax purposes.</p>
        
        <div class="footer">
          <p>With gratitude,<br><strong>The Charity Platform Team</strong></p>
          <p>This is an automated receipt. Please do not reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

const getAdminNotificationTemplate = (donation) => {
  const { amount, currency, campaign, firstName, lastName, email, paymentMethod, isAnonymous } = donation;
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Donation Received</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .header { background: #2c3e50; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; }
        .amount { font-size: 28px; font-weight: bold; color: #27ae60; }
        .details { background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 15px 0; }
        .detail-row { padding: 5px 0; }
      </style>
    </head>
    <body>
      <div class="header">
        <h2>💰 New Donation Received!</h2>
      </div>
      <div class="content">
        <div class="amount">${currency === 'USD' ? '$' : ''}${amount.toLocaleString()} ${currency}</div>
        
        <div class="details">
          <div class="detail-row"><strong>Campaign:</strong> ${campaign?.title || 'General Fund'}</div>
          <div class="detail-row"><strong>Donor:</strong> ${isAnonymous ? 'Anonymous' : `${firstName} ${lastName}`}</div>
          <div class="detail-row"><strong>Email:</strong> ${email || 'Not provided'}</div>
          <div class="detail-row"><strong>Payment Method:</strong> ${paymentMethod}</div>
          <div class="detail-row"><strong>Time:</strong> ${new Date().toLocaleString()}</div>
        </div>
        
        <p><a href="${process.env.ADMIN_URL || 'http://localhost:3000/admin'}">View in Dashboard</a></p>
      </div>
    </body>
    </html>
  `;
};

// Send donation receipt
const sendDonationReceipt = async (donation) => {
  try {
    const { user, campaign, amount, currency } = donation;
    
    if (!user?.email) {
      console.log('No email provided for donation receipt');
      return;
    }

    const mailOptions = {
      from: process.env.SMTP_FROM || 'Charity Platform <noreply@charityplatform.org>',
      to: user.email,
      subject: '🙏 Thank You for Your Donation!',
      html: getDonationReceiptTemplate({
        ...donation,
        firstName: user.firstName,
        lastName: user.lastName,
      }),
    };

    await transporter.sendMail(mailOptions);
    console.log(`Donation receipt sent to ${user.email}`);
  } catch (error) {
    console.error('Error sending donation receipt:', error);
  }
};

// Send admin notification
const sendAdminNotification = async (donation) => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@charityplatform.org';
    
    const mailOptions = {
      from: process.env.SMTP_FROM || 'Charity Platform <noreply@charityplatform.org>',
      to: adminEmail,
      subject: `💰 New Donation: $${donation.amount}`,
      html: getAdminNotificationTemplate(donation),
    };

    await transporter.sendMail(mailOptions);
    console.log(`Admin notification sent for donation ${donation.id}`);
  } catch (error) {
    console.error('Error sending admin notification:', error);
  }
};

// Send monthly recurring confirmation
const sendRecurringConfirmation = async (user, donation) => {
  try {
    const mailOptions = {
      from: process.env.SMTP_FROM || 'Charity Platform <noreply@charityplatform.org>',
      to: user.email,
      subject: '🔄 Monthly Donation Confirmation',
      html: `
        <h2>Your Monthly Donation Has Been Processed</h2>
        <p>Dear ${user.firstName},</p>
        <p>Your monthly recurring donation of $${donation.amount} has been successfully processed.</p>
        <p>Thank you for your ongoing support!</p>
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending recurring confirmation:', error);
  }
};

module.exports = {
  sendDonationReceipt,
  sendAdminNotification,
  sendRecurringConfirmation,
};
