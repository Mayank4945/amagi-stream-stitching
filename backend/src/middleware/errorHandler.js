const logger = require('../utils/logger');

/**
 * Error handling middleware
 */
exports.errorHandler = (err, req, res, next) => {
  logger.error('Error occurred:', {
    message: err.message,
    stack: err.stack,
    url: req.originalUrl,
    method: req.method,
    ip: req.ip,
  });

  // Default error
  let error = {
    success: false,
    error: err.message || 'Internal Server Error',
  };

  // Specific error handling
  if (err.name === 'ValidationError') {
    error.error = 'Validation Error';
    error.details = err.details;
    return res.status(400).json(error);
  }

  if (err.name === 'UnauthorizedError') {
    error.error = 'Unauthorized';
    return res.status(401).json(error);
  }

  // Send error response
  const statusCode = err.statusCode || 500;
  
  // Don't expose error details in production
  if (process.env.NODE_ENV === 'production') {
    error.error = statusCode === 500 ? 'Internal Server Error' : err.message;
  } else {
    error.stack = err.stack;
  }

  res.status(statusCode).json(error);
};

/**
 * 404 handler
 */
exports.notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};
