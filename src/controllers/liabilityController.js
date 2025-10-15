const Liability = require('../models/Liability');

// Get all liability records
const getAllLiabilities = async (req, res) => {
  try {
    const liabilities = await Liability.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: liabilities.length,
      data: liabilities
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching liability records',
      error: error.message
    });
  }
};

// Get single liability record by ID
const getLiabilityById = async (req, res) => {
  try {
    const liability = await Liability.findById(req.params.id);
    
    if (!liability) {
      return res.status(404).json({
        success: false,
        message: 'Liability record not found'
      });
    }

    res.status(200).json({
      success: true,
      data: liability
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching liability record',
      error: error.message
    });
  }
};

// Create new liability record
const createLiability = async (req, res) => {
  try {
    const liability = await Liability.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Liability record created successfully',
      data: liability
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
      message: 'Error creating liability record',
      error: error.message
    });
  }
};

// Update liability record
const updateLiability = async (req, res) => {
  try {
    const liability = await Liability.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!liability) {
      return res.status(404).json({
        success: false,
        message: 'Liability record not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Liability record updated successfully',
      data: liability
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
      message: 'Error updating liability record',
      error: error.message
    });
  }
};

// Delete liability record
const deleteLiability = async (req, res) => {
  try {
    const liability = await Liability.findByIdAndDelete(req.params.id);

    if (!liability) {
      return res.status(404).json({
        success: false,
        message: 'Liability record not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Liability record deleted successfully',
      data: liability
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting liability record',
      error: error.message
    });
  }
};

module.exports = {
  getAllLiabilities,
  getLiabilityById,
  createLiability,
  updateLiability,
  deleteLiability
};
