const { InvokeModelCommand } = require('@aws-sdk/client-bedrock-runtime');
const { bedrockClient, bedrockModelId, recoMaxTokens, recoTemperature } = require('../config/bedrock');
const crypto = require('crypto');
const { logger } = require('../config/logger');
const { buildUserProfileSummary } = require('./userProfileService');

function truncate(str, max) {
  if (!str) return str;
  return str.length > max ? str.slice(0, max) : str;
}

function buildPrompt(profile) {
  const schema = {
    userId: null,
    summary: profile.summary,
    recommendations: [
      {
        title: 'string',
        rationale: 'string',
        priority: 'low|medium|high',
        actions: ['string']
      }
    ]
  };

  const instructions = [
    'You are a cautious financial assistant for general, non-prescriptive advice.',
    'Given the user financial summary below, respond with STRICT JSON only matching the schema.',
    'Rules:',
    '- Max 5 recommendations, concise 1–2 lines each.',
    '- No sensitive or personal info beyond the provided summary.',
    '- Avoid definitive directives; keep tone general.',
    '- Do not include any explanation outside JSON. No markdown.',
  ].join('\n');

  const userContent = {
    type: 'text',
    text: [
      instructions,
      '',
      'JSON schema (values should be filled, keep keys exact):',
      truncate(JSON.stringify(schema, null, 2), 4000),
      '',
      'User financial summary (input):',
      truncate(JSON.stringify(profile, null, 2), 12000),
      '',
      'Respond with JSON ONLY.'
    ].join('\n')
  };

  return {
    anthropic_version: 'bedrock-2023-05-31',
    messages: [
      { role: 'user', content: [userContent] }
    ],
    max_tokens: recoMaxTokens,
    temperature: recoTemperature
  };
}

function tryParseJson(text) {
  try { return JSON.parse(text); } catch (e) { return null; }
}

function extractFirstJson(text) {
  // Simple heuristic: find first '{' and last '}' and attempt parse
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) return null;
  const slice = text.slice(start, end + 1);
  return tryParseJson(slice);
}

async function invokeClaude(messagesPayload) {
  const start = Date.now();
  const command = new InvokeModelCommand({
    modelId: bedrockModelId,
    contentType: 'application/json',
    accept: 'application/json',
    body: JSON.stringify(messagesPayload)
  });
  const response = await bedrockClient.send(command);
  const decoded = new TextDecoder('utf-8').decode(response.body);
  const parsed = JSON.parse(decoded);
  // Anthropic on Bedrock: response.content[0].text
  const text = parsed?.content?.[0]?.text || '';
  const durationMs = Date.now() - start;
  logger.info('bedrock.invoke.completed', {
    modelId: bedrockModelId,
    durationMs,
    inputApproxChars: JSON.stringify(messagesPayload).length,
    outputApproxChars: text.length,
  });
  return text;
}

// simple in-memory cache
const cache = new Map(); // key => { data, expiresAt }
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

function computeProfileHash(profile) {
  const h = crypto.createHash('sha256');
  h.update(JSON.stringify(profile));
  return h.digest('hex');
}

async function generateRecommendations() {
  const profile = await buildUserProfileSummary();
  const profileHash = computeProfileHash(profile);
  const now = Date.now();
  const cached = cache.get(profileHash);
  if (cached && cached.expiresAt > now) {
    logger.info('recommendations.cache.hit', { profileHash });
    return cached.data;
  }
  const payload = buildPrompt(profile);

  let rawText;
  try {
    rawText = await invokeClaude(payload);
  } catch (err) {
    return {
      error: 'MODEL_INVOKE_FAILED',
      message: 'Failed to invoke recommendation model',
      details: err && err.message ? err.message : String(err)
    };
  }

  let json = tryParseJson(rawText) || extractFirstJson(rawText);

  if (!json) {
    // Attempt a minimal repair request once by instructing the model to emit JSON only
    const repairPayload = {
      anthropic_version: 'bedrock-2023-05-31',
      messages: [
        { role: 'user', content: [ { type: 'text', text: 'Repair: Output the same content as STRICT JSON only. No prose. If earlier response was not JSON, re-emit valid JSON.' } ] }
      ],
      max_tokens: 256,
      temperature: 0
    };
    try {
      const repaired = await invokeClaude(repairPayload);
      json = tryParseJson(repaired) || extractFirstJson(repaired);
    } catch (_) {
      // fall through
    }
  }

  if (!json) {
    const data = {
      ...profile,
      recommendations: [],
      model: bedrockModelId,
      note: 'Recommendation output was not valid JSON; returning summary only.'
    };
    cache.set(profileHash, { data, expiresAt: now + CACHE_TTL_MS });
    return data;
  }

  // Attach summary and model for convenience if missing
  if (!json.summary) json.summary = profile.summary;
  json.model = bedrockModelId;
  cache.set(profileHash, { data: json, expiresAt: now + CACHE_TTL_MS });
  return json;
}

module.exports = {
  generateRecommendations,
};


