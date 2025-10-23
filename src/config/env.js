const path = require('path');
const dotenv = require('dotenv');

// Load environment variables from .env at project root if present
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT, 10) || 4000,
  APP_NAME: process.env.APP_NAME || 'backend',
  MONGODB_URI: process.env.MONGODB_URI,
  // AWS / Bedrock configuration
  AWS_REGION: process.env.AWS_REGION || 'us-east-1',
  AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID,
  AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
  BEDROCK_MODEL_ID: process.env.BEDROCK_MODEL_ID || 'anthropic.claude-3-sonnet-20240229-v1:0',
  // Recommendation generation defaults
  RECO_MAX_TOKENS: parseInt(process.env.RECO_MAX_TOKENS, 10) || 600,
  RECO_TEMPERATURE: typeof process.env.RECO_TEMPERATURE !== 'undefined'
    ? parseFloat(process.env.RECO_TEMPERATURE)
    : 0.3,
};

module.exports = env;



