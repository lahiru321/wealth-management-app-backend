// Centralized error handling middleware
function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  const response = {
    error: {
      message,
    },
  };

  if (req.app.get('env') !== 'production' && err.stack) {
    response.error.stack = err.stack;
  }

  res.status(status).json(response);
}

// 404 handler for unmatched routes
function notFoundHandler(req, res, next) {
  res.status(404).json({ error: { message: 'Not Found' } });
}

module.exports = {
  errorHandler,
  notFoundHandler,
};






