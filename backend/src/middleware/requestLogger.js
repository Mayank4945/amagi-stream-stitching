const logger = require('../utils/logger');

/**
 * Request logging middleware
 */
exports.requestLogger = (req, res, next) => {
  const start = Date.now();

  // Log request
  logger.info(`Incoming ${req.method} ${req.originalUrl}`, {
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    userAgent: req.get('user-agent'),
  });

  // Log response
  res.on('finish', () => {
    const duration = Date.now() - start;
    
    const logData = {
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip,
    };

    if (res.statusCode >= 400) {
      logger.warn(`Response ${req.method} ${req.originalUrl}`, logData);
    } else {
      logger.info(`Response ${req.method} ${req.originalUrl}`, logData);
    }
  });

  next();
};
