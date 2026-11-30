// src/backend/middleware/errorHandler.js
// Centralized error handling middleware for Express.
// It ensures that stack traces are not leaked in production and that
// all errors follow a consistent JSON structure.

module.exports = (err, req, res, next) => {
  // If response already sent, delegate to default Express handler
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.status || 500;
  const response = {
    success: false,
    message: err.message || 'Internal Server Error',
  };

  // In development, include stack trace for debugging
  if (process.env.NODE_ENV !== 'production') {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};
