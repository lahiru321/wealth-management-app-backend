const express = require('express');
const { getUserRecommendations } = require('../controllers/recommendationController');
const rateLimit = require('express-rate-limit');

const router = express.Router();

// Simple rate limiter: 30 requests per 5 minutes per IP
const limiter = rateLimit({ windowMs: 5 * 60 * 1000, max: 30, standardHeaders: true, legacyHeaders: false });

router.use(limiter);
router.get('/:userId', getUserRecommendations);

module.exports = router;


