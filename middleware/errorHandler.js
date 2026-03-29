/**
 * middleware/errorHandler.js
 * ─────────────────────────────────────────────────────────
 * Global error handling middleware.
 * Registered LAST in server.js (after all routes).
 * Catches any error that was passed via next(error).
 * ─────────────────────────────────────────────────────────
 */

const errorHandler = (err, req, res, next) => {
  // Log the error stack in development mode
  if (process.env.NODE_ENV === 'development') {
    console.error('❌ Error:', err.stack);
  }

  let statusCode = err.statusCode || 500;
  let message    = err.message    || 'Internal Server Error';

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    statusCode = 400;
    message    = `Invalid ID format: ${err.value}`;
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue)[0];
    message    = `Duplicate value for field: ${field}`;
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message    = Object.values(err.errors).map(e => e.message).join(', ');
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
