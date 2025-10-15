const path = require('path');
const dotenv = require('dotenv');

// Load environment variables from .env at project root if present
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT, 10) || 4000,
  APP_NAME: process.env.APP_NAME || 'backend',
  MONGODB_URI: process.env.MONGODB_URI,
};

module.exports = env;



