const express = require('express');
const { getHealth } = require('../controllers/healthController');

// Import route modules
const incomeRoutes = require('./incomeRoutes');
const assetRoutes = require('./assetRoutes');
const liabilityRoutes = require('./liabilityRoutes');
const creditCardRoutes = require('./creditCardRoutes');
const recommendationRoutes = require('./recommendationRoutes');

const router = express.Router();

// Root route - return health status for load balancer
router.get('/', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'wealth-management-backend',
    message: 'API is running'
  });
});

// Health check route
router.get('/health', getHealth);

// API routes
router.use('/incomes', incomeRoutes);
router.use('/assets', assetRoutes);
router.use('/liabilities', liabilityRoutes);
router.use('/credit-cards', creditCardRoutes);
router.use('/recommendations', recommendationRoutes);

module.exports = router;



