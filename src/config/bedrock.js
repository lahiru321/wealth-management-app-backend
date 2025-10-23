const { BedrockRuntimeClient } = require('@aws-sdk/client-bedrock-runtime');
const env = require('./env');

// Initializes an AWS Bedrock Runtime client using environment configuration.
// If AWS credentials are provided via env vars, use them; otherwise rely on
// the default provider chain (useful when running on AWS with an IAM role).
const bedrockClient = new BedrockRuntimeClient({
  region: env.AWS_REGION,
  credentials: env.AWS_ACCESS_KEY_ID && env.AWS_SECRET_ACCESS_KEY
    ? {
        accessKeyId: env.AWS_ACCESS_KEY_ID,
        secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
      }
    : undefined,
});

module.exports = {
  bedrockClient,
  bedrockModelId: env.BEDROCK_MODEL_ID,
  recoMaxTokens: env.RECO_MAX_TOKENS,
  recoTemperature: env.RECO_TEMPERATURE,
};









