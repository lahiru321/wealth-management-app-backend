const express = require('express');
const router = express.Router();
const {
  getAllCreditCards,
  getCreditCardById,
  createCreditCard,
  updateCreditCard,
  deleteCreditCard
} = require('../controllers/creditCardController');

// GET /api/credit-cards - Get all credit card records
router.get('/', getAllCreditCards);

// GET /api/credit-cards/:id - Get single credit card record
router.get('/:id', getCreditCardById);

// POST /api/credit-cards - Create new credit card record
router.post('/', createCreditCard);

// PUT /api/credit-cards/:id - Update credit card record
router.put('/:id', updateCreditCard);

// DELETE /api/credit-cards/:id - Delete credit card record
router.delete('/:id', deleteCreditCard);

module.exports = router;
