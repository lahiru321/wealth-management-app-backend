const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const routes = require('./routes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const { createMorganMiddleware, createErrorMorganMiddleware } = require('./config/morgan');

const app = express();

// Request ID middleware - must be first
app.use((req, res, next) => {
  req.id = uuidv4();
  res.setHeader('X-Request-ID', req.id);
  next();
});

app.use(cors());
app.use(express.json());

// Enhanced Morgan logging
app.use(createMorganMiddleware());
app.use(createErrorMorganMiddleware());

app.use('/api', routes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;






