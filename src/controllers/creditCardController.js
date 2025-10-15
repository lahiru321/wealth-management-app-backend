const CreditCard = require('../models/CreditCard');

// Get all credit card records
const getAllCreditCards = async (req, res) => {
  try {
    const creditCards = await CreditCard.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: creditCards.length,
      data: creditCards
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching credit card records',
      error: error.message
    });
  }
};

// Get single credit card record by ID
const getCreditCardById = async (req, res) => {
  try {
    const creditCard = await CreditCard.findById(req.params.id);
    
    if (!creditCard) {
      return res.status(404).json({
        success: false,
        message: 'Credit card record not found'
      });
    }

    res.status(200).json({
      success: true,
      data: creditCard
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching credit card record',
      error: error.message
    });
  }
};

// Create new credit card record
const createCreditCard = async (req, res) => {
  try {
    const creditCard = await CreditCard.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Credit card record created successfully',
      data: creditCard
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
      message: 'Error creating credit card record',
      error: error.message
    });
  }
};

// Update credit card record
const updateCreditCard = async (req, res) => {
  try {
    const creditCard = await CreditCard.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!creditCard) {
      return res.status(404).json({
        success: false,
        message: 'Credit card record not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Credit card record updated successfully',
      data: creditCard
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
      message: 'Error updating credit card record',
      error: error.message
    });
  }
};

// Delete credit card record
const deleteCreditCard = async (req, res) => {
  try {
    const creditCard = await CreditCard.findByIdAndDelete(req.params.id);

    if (!creditCard) {
      return res.status(404).json({
        success: false,
        message: 'Credit card record not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Credit card record deleted successfully',
      data: creditCard
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting credit card record',
      error: error.message
    });
  }
};

module.exports = {
  getAllCreditCards,
  getCreditCardById,
  createCreditCard,
  updateCreditCard,
  deleteCreditCard
};
