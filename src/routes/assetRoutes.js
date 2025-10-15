const express = require('express');
const router = express.Router();
const {
  getAllAssets,
  getAssetById,
  createAsset,
  updateAsset,
  deleteAsset
} = require('../controllers/assetController');

// GET /api/assets - Get all asset records
router.get('/', getAllAssets);

// GET /api/assets/:id - Get single asset record
router.get('/:id', getAssetById);

// POST /api/assets - Create new asset record
router.post('/', createAsset);

// PUT /api/assets/:id - Update asset record
router.put('/:id', updateAsset);

// DELETE /api/assets/:id - Delete asset record
router.delete('/:id', deleteAsset);

module.exports = router;
