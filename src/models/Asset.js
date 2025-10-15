const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Asset name is required'],
    trim: true,
    maxlength: [100, 'Asset name cannot exceed 100 characters']
  },
  assetType: {
    type: String,
    required: [true, 'Asset type is required'],
    trim: true,
    enum: {
      values: ['Real Estate', 'Stocks', 'Bonds', 'Mutual Funds', 'Savings Account', 'Checking Account', 'CD', 'Crypto', 'Precious Metals', 'Other'],
      message: 'Asset type must be one of: Real Estate, Stocks, Bonds, Mutual Funds, Savings Account, Checking Account, CD, Crypto, Precious Metals, Other'
    }
  },
  currentValue: {
    type: Number,
    required: [true, 'Current value is required'],
    min: [0, 'Current value cannot be negative'],
    validate: {
      validator: function(value) {
        return Number.isFinite(value);
      },
      message: 'Current value must be a valid number'
    }
  },
  interestRate: {
    type: Number,
    required: [true, 'Interest rate is required'],
    min: [0, 'Interest rate cannot be negative'],
    max: [100, 'Interest rate cannot exceed 100%'],
    validate: {
      validator: function(value) {
        return Number.isFinite(value);
      },
      message: 'Interest rate must be a valid number'
    }
  }
}, {
  timestamps: true, // Adds createdAt and updatedAt fields
  versionKey: false // Removes __v field
});

// Indexes for better query performance
assetSchema.index({ name: 1 });
assetSchema.index({ assetType: 1 });
assetSchema.index({ createdAt: -1 });

// Virtual for formatted current value
assetSchema.virtual('formattedCurrentValue').get(function() {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(this.currentValue);
});

// Virtual for formatted interest rate
assetSchema.virtual('formattedInterestRate').get(function() {
  return `${this.interestRate}%`;
});

// Ensure virtual fields are serialized
assetSchema.set('toJSON', { virtuals: true });
assetSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Asset', assetSchema);
