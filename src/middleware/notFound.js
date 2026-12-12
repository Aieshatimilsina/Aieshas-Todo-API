/**
 * notFound.js
 * 404 handler for routes that do not exist.
 * Placed after all route definitions so it only runs when nothing matched.
 */

const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

module.exports = notFound;
