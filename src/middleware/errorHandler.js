const logger = require('../utils/logger');

class AppError extends Error {
  constructor(message, statusCode, details = null) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  
  logger.error(`Error: ${err.message}`, {
    statusCode,
    stack: err.stack,
    path: req.path,
    method: req.method,
    ip: req.ip
  });

  if (err.isAxiosError) {
    if (err.response) {
      return res.status(err.response.status || 500).json({
        error: 'External API Error',
        message: err.response.data?.message || 'External service returned an error',
        statusCode: err.response.status
      });
    }
    
    if (err.code === 'ECONNABORTED') {
      return res.status(504).json({
        error: 'Gateway Timeout',
        message: 'External API request timed out'
      });
    }
  }

  res.status(statusCode).json({
    error: err.name || 'Internal Server Error',
    message: err.message || 'An unexpected error occurred',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    ...(err.details && { details: err.details })
  });
};

module.exports = errorHandler;
module.exports.AppError = AppError;