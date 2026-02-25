require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const path = require('path');
const { PrismaClient } = require('@prisma/client');
const winston = require('winston');
const fs = require('fs');

// ==============================
// Initialize App & Prisma
// ==============================
const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

// ==============================
// Ensure Required Directories
// ==============================
const requiredDirs = ['uploads', 'uploads/images', 'logs'];

requiredDirs.forEach((dir) => {
  const fullPath = path.join(__dirname, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
});

// ==============================
// Logger Configuration
// ==============================
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({
      filename: path.join(__dirname, 'logs/error.log'),
      level: 'error',
    }),
    new winston.transports.File({
      filename: path.join(__dirname, 'logs/combined.log'),
    }),
  ],
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(
    new winston.transports.Console({
      format: winston.format.simple(),
    })
  );
}

// ==============================
// Security Middleware
// ==============================
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: [
          "'self'",
          "'unsafe-inline'",
          'https://fonts.googleapis.com',
        ],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'https:', 'blob:'],
        scriptSrc: [
          "'self'",
          "'unsafe-eval'",
          'https://js.stripe.com',
        ],
        connectSrc: [
          "'self'",
          'https://api.stripe.com',
          'https://api.paypal.com',
        ],
        frameSrc: ['https://js.stripe.com'],
      },
    },
  })
);

// ==============================
// CORS Configuration
// ==============================
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-CSRF-Token'],
  })
);

// ==============================
// Rate Limiting
// ==============================
const limiter = rateLimit({
  windowMs:
    parseInt(process.env.RATE_LIMIT_WINDOW_MS) ||
    15 * 60 * 1000,
  max:
    parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) ||
    100,
  message: { error: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// ==============================
// Body Parsing
// ==============================
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// ==============================
// Logging Middleware
// ==============================
app.use(
  morgan('combined', {
    stream: {
      write: (message) => logger.info(message.trim()),
    },
  })
);

// ==============================
// Static Files
// ==============================
app.use(
  '/uploads',
  express.static(path.join(__dirname, 'uploads'))
);

// ==============================
// Make Prisma & Logger Available
// ==============================
app.set('prisma', prisma);
app.set('logger', logger);

// ==============================
// Routes
// ==============================
app.use('/api/auth', require('./routes/auth'));
app.use('/api/campaigns', require('./routes/campaigns'));
app.use('/api/donations', require('./routes/donations'));
app.use('/api/transactions', require('./routes/transactions'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/webhooks', require('./routes/webhooks'));
app.use('/api/testimonials', require('./routes/testimonials'));
app.use('/api/board', require('./routes/board'));
app.use('/api/reports', require('./routes/reports'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/public', require('./routes/public'));

// ==============================
// Health Check
// ==============================
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// ==============================
// 404 & Error Handling
// ==============================
const { notFound } = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

app.use(notFound);
app.use(errorHandler);

// ==============================
// Graceful Shutdown
// ==============================
process.on('SIGTERM', async () => {
  logger.info('SIGTERM received. Shutting down...');
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGINT', async () => {
  logger.info('SIGINT received. Shutting down...');
  await prisma.$disconnect();
  process.exit(0);
});

// ==============================
// Start Server
// ==============================
app.listen(PORT, () => {
  logger.info(
    `Server running on port ${PORT} in ${process.env.NODE_ENV} mode`
  );
  logger.info(`Client URL: ${process.env.CLIENT_URL}`);
});

module.exports = app;