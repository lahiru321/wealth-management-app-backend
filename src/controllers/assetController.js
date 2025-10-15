const Asset = require('../models/Asset');

// Get all asset records
const getAllAssets = async (req, res) => {
  try {
    const assets = await Asset.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: assets.length,
      data: assets
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching asset records',
      error: error.message
    });
  }
};

// Get single asset record by ID
const getAssetById = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id);
    
    if (!asset) {
      return res.status(404).json({
        success: false,
        message: 'Asset record not found'
      });
    }

    res.status(200).json({
      success: true,
      data: asset
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching asset record',
      error: error.message
    });
  }
};

// Create new asset record
const createAsset = async (req, res) => {
  try {
    const asset = await Asset.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Asset record created successfully',
      data: asset
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error creating asset record',
      error: error.message
    });
  }
};

// Update asset record
const updateAsset = async (req, res) => {
  try {
    const asset = await Asset.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!asset) {
      return res.status(404).json({
        success: false,
        message: 'Asset record not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Asset record updated successfully',
      data: asset
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error updating asset record',
      error: error.message
    });
  }
};

// Delete asset record
const deleteAsset = async (req, res) => {
  try {
    const asset = await Asset.findByIdAndDelete(req.params.id);

    if (!asset) {
      return res.status(404).json({
        success: false,
        message: 'Asset record not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Asset record deleted successfully',
      data: asset
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting asset record',
      error: error.message
    });
  }
};

module.exports = {
  getAllAssets,
  getAssetById,
  createAsset,
  updateAsset,
  deleteAsset
};
