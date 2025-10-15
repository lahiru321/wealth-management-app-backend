const express = require('express');
const { getHealth } = require('../controllers/healthController');

// Import route modules
const incomeRoutes = require('./incomeRoutes');
const assetRoutes = require('./assetRoutes');
const liabilityRoutes = require('./liabilityRoutes');
const creditCardRoutes = require('./creditCardRoutes');

const router = express.Router();

// Health check route
router.get('/health', getHealth);

// API routes
router.use('/incomes', incomeRoutes);
router.use('/assets', assetRoutes);
router.use('/liabilities', liabilityRoutes);
router.use('/credit-cards', creditCardRoutes);

module.exports = router;



