const morgan = require('morgan');
const { NODE_ENV } = require('./env');
const { morganStream } = require('./logger');

// Custom token for request ID
morgan.token('reqId', (req) => req.id || 'unknown');

// Custom token for response time in milliseconds
morgan.token('responseTimeMs', (req, res) => {
  if (!req._startAt || !res._startAt) {
    return '0';
  }
  const ms = (res._startAt[0] - req._startAt[0]) * 1e3 + (res._startAt[1] - req._startAt[1]) * 1e-6;
  return ms.toFixed(2);
});

// Custom token for request body size
morgan.token('reqBodySize', (req) => {
  if (req.body && typeof req.body === 'object') {
    return JSON.stringify(req.body).length;
  }
  return req.get('content-length') || '0';
});

// Custom token for response body size
morgan.token('resBodySize', (req, res) => {
  return res.get('content-length') || '0';
});

// Safe error token to avoid crashes when referenced in formats
// Returns a short error message if available, otherwise '-'
morgan.token('error', (req, res) => {
  const messageFromLocals = res && res.locals && res.locals.errorMessage;
  const messageFromErr = res && res.locals && res.locals.error && res.locals.error.message;
  return messageFromLocals || messageFromErr || '-';
});

// Development format - detailed and colorful
const devFormat = ':reqId :method :url :status :response-time ms - :res[content-length] bytes - :req[user-agent]';

// Production format - concise and structured
const prodFormat = ':reqId :remote-addr :method :url :status :responseTimeMs :reqBodySize :resBodySize :response-time ms';

// Combined format - includes both request and response details
const combinedFormat = ':reqId :remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" :responseTimeMs ms';

// Error format - for logging errors specifically
const errorFormat = ':reqId :method :url :status :responseTimeMs ms - ERROR: :error';

/**
 * Get the appropriate Morgan format based on environment
 * @returns {string} Morgan format string
 */
const getMorganFormat = () => {
  switch (NODE_ENV) {
    case 'development':
      return devFormat;
    case 'production':
      return prodFormat;
    case 'test':
      return ':method :url :status :response-time ms';
    default:
      return combinedFormat;
  }
};

/**
 * Custom skip function to exclude certain requests from logging
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {boolean} True to skip logging, false to log
 */
const skipFunction = (req, res) => {
  // Skip logging for health checks in production
  if (NODE_ENV === 'production' && req.url === '/api/health') {
    return true;
  }
  
  // Skip logging for favicon requests
  if (req.url === '/favicon.ico') {
    return true;
  }
  
  // Skip logging for static assets
  if (req.url.match(/\.(css|js|png|jpg|jpeg|gif|ico|svg)$/)) {
    return true;
  }
  
  return false;
};

/**
 * Create Morgan middleware with appropriate configuration
 * @returns {Function} Morgan middleware function
 */
const createMorganMiddleware = () => {
  const format = getMorganFormat();
  
  return morgan(format, {
    skip: skipFunction,
    stream: NODE_ENV === 'production' ? morganStream : process.stdout,
    immediate: false // Log after response is sent
  });
};

/**
 * Create Morgan middleware for error logging
 * @returns {Function} Morgan middleware function for errors
 */
const createErrorMorganMiddleware = () => {
  return morgan(errorFormat, {
    skip: (req, res) => res.statusCode < 400, // Only log errors (4xx, 5xx)
    stream: NODE_ENV === 'production' ? morganStream : process.stderr,
    immediate: false
  });
};

module.exports = {
  createMorganMiddleware,
  createErrorMorganMiddleware,
  getMorganFormat,
  skipFunction
};
