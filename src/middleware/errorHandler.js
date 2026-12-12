/**
 * errorHandler.js
 * Global error-handling middleware.
 * Catches every error forwarded with next(error) and returns a clean,
 * meaningful response instead of leaking raw stack traces to the client.
 */

const errorHandler = (err, req, res, next) => {
  // Mongoose schema validation errors (e.g. maxlength) -> 400 Bad Request
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: messages.join('. '),
    });
  }

  // Invalid ObjectId format in the URL (e.g. /api/tasks/abc) -> 400 Bad Request
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `"${err.value}" is not a valid task id`,
    });
  }

  // Malformed JSON in the request body -> 400 Bad Request
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON in the request body',
    });
  }

  // Unexpected runtime error / database drop -> 500 Internal Server Error
  console.error('Unhandled error:', err.stack || err.message);
  res.status(500).json({
    success: false,
    message: 'Internal server error. Please try again later.',
  });
};

module.exports = errorHandler;
