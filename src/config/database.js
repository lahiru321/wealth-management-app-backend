const mongoose = require('mongoose');
const { NODE_ENV } = require('./env');

/**
 * Connect to MongoDB Atlas
 */
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    
    if (!mongoURI) {
      throw new Error('mongodb+srv://wealthmanagementapp:default123@wealthmanagement.mull9rm.mongodb.net/');
    }

    const options = {
      maxPoolSize: 10, // Maintain up to 10 socket connections
      serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
    };

    const conn = await mongoose.connect(mongoURI, options);

    console.log(`[MongoDB] Connected to Atlas cluster: ${conn.connection.host}`);
    console.log(`[MongoDB] Database: ${conn.connection.name}`);
    console.log(`[MongoDB] Environment: ${NODE_ENV}`);

    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('[MongoDB] Connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('[MongoDB] Disconnected from database');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('[MongoDB] Reconnected to database');
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      try {
        await mongoose.connection.close();
        console.log('[MongoDB] Connection closed through app termination');
        process.exit(0);
      } catch (err) {
        console.error('[MongoDB] Error during connection close:', err);
        process.exit(1);
      }
    });

  } catch (error) {
    console.error('[MongoDB] Connection failed:', error.message);
    console.warn('[MongoDB] Application will continue without database connection');
    // Don't exit the process - let the app run without DB
  }
};

module.exports = connectDB;
