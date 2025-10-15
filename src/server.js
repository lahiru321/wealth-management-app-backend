const http = require('http');
const app = require('./app');
const env = require('./config/env');
const connectDB = require('./config/database');

const server = http.createServer(app);

// Connect to MongoDB before starting server
const startServer = async () => {
  try {
    await connectDB();
    
    server.listen(env.PORT, () => {
      console.log(`[${env.APP_NAME}] listening on port ${env.PORT} (env: ${env.NODE_ENV})`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

// Graceful shutdown
function shutdown(signal) {
  console.log(`\nReceived ${signal}. Closing server...`);
  server.close(() => {
    console.log('Server closed. Exiting.');
    process.exit(0);
  });
  // Force exit if not closed in time
  setTimeout(() => {
    console.error('Force exiting after timeout.');
    process.exit(1);
  }, 10000).unref();
}

['SIGINT', 'SIGTERM'].forEach((sig) => process.on(sig, () => shutdown(sig)));



