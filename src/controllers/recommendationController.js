const { generateRecommendations } = require('../services/recommendationService');

async function getUserRecommendations(req, res, next) {
  try {
    // No auth required per requirements; accept userId param but not strictly needed
    const { userId } = req.params;
    const result = await generateRecommendations(userId);
    return res.status(200).json(result);
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getUserRecommendations,
};









