const express = require('express');
const router = express.Router();
const {
  getAllLiabilities,
  getLiabilityById,
  createLiability,
  updateLiability,
  deleteLiability
} = require('../controllers/liabilityController');

// GET /api/liabilities - Get all liability records
router.get('/', getAllLiabilities);

// GET /api/liabilities/:id - Get single liability record
router.get('/:id', getLiabilityById);

// POST /api/liabilities - Create new liability record
router.post('/', createLiability);

// PUT /api/liabilities/:id - Update liability record
router.put('/:id', updateLiability);

// DELETE /api/liabilities/:id - Delete liability record
router.delete('/:id', deleteLiability);

module.exports = router;
