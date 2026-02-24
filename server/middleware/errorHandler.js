const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
  ],
});

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  // Log error
  logger.error({
    statusCode,
    message,
    stack: err.stack,
    path: req.path,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('user-agent'),
  });

  // Handle specific errors
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: err.message,
      details: err.errors,
    });
  }

  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      error: 'Invalid Token',
      message: 'Please log in again',
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      error: 'Token Expired',
      message: 'Your session has expired, please log in again',
    });
  }

  if (err.code === 'P2002') {
    // Prisma unique constraint error
    return res.status(409).json({
      success: false,
      error: 'Conflict',
      message: 'A record with this information already exists',
    });
  }

  if (err.code === 'P2025') {
    // Prisma record not found
    return res.status(404).json({
      success: false,
      error: 'Not Found',
      message: 'The requested record was not found',
    });
  }

  // Default error response
  res.status(statusCode).json({
    success: false,
    error: statusCode >= 500 ? 'Server Error' : 'Client Error',
    message: process.env.NODE_ENV === 'production' && statusCode >= 500 
      ? 'Something went wrong' 
      : message,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
