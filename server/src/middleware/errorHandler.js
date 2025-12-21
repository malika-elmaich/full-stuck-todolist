/**
 * Global Error Handler Middleware
 * Catches and formats all errors in the application
 */
const errorHandler = (err, req, res, next) => {
  // Set default error properties
  const error = { ...err };
  error.message = err.message;
  error.status = err.status || err.statusCode || 500;
  error.code = err.code || 'INTERNAL_SERVER_ERROR';

  // Log error details
  console.error('Error:', {
    message: error.message,
    status: error.status,
    code: error.code,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    path: req.path,
    method: req.method
  });

  // Handle specific Mongoose errors
  if (err.name === 'CastError') {
    error.status = 400;
    error.message = 'Invalid ID format';
    error.code = 'CAST_ERROR';
  }

  if (err.name === 'ValidationError') {
    error.status = 400;
    error.message = Object.values(err.errors)
      .map(val => val.message)
      .join(', ');
    error.code = 'VALIDATION_ERROR';
  }

  if (err.name === 'MongoServerError') {
    if (err.code === 11000) {
      error.status = 409;
      error.message = `Duplicate field value: ${Object.keys(err.keyValue).join(', ')}`;
      error.code = 'DUPLICATE_FIELD';
    }
  }

  if (err.name === 'JsonWebTokenError') {
    error.status = 401;
    error.message = 'Invalid token';
    error.code = 'INVALID_TOKEN';
  }

  if (err.name === 'TokenExpiredError') {
    error.status = 401;
    error.message = 'Token expired';
    error.code = 'TOKEN_EXPIRED';
  }

  // Handle custom application errors
  if (err.customError) {
    error.status = err.customError.status || 500;
    error.code = err.customError.code || 'CUSTOM_ERROR';
  }

  // Send error response
  res.status(error.status).json({
    status: 'error',
    message: error.message || 'Internal Server Error',
    code: error.code,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

/**
 * Async handler wrapper - wraps async route handlers to catch errors
 * Usage: router.get('/', asyncHandler(yourAsyncController))
 */
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default errorHandler;
