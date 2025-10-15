const express = require('express');
const router = express.Router();
const {
  getAllIncomes,
  getIncomeById,
  createIncome,
  updateIncome,
  deleteIncome
} = require('../controllers/incomeController');

// GET /api/incomes - Get all income records
router.get('/', getAllIncomes);

// GET /api/incomes/:id - Get single income record
router.get('/:id', getIncomeById);

// POST /api/incomes - Create new income record
router.post('/', createIncome);

// PUT /api/incomes/:id - Update income record
router.put('/:id', updateIncome);

// DELETE /api/incomes/:id - Delete income record
router.delete('/:id', deleteIncome);

module.exports = router;
