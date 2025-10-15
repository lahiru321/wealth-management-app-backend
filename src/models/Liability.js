const mongoose = require('mongoose');

const liabilitySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Liability name is required'],
    trim: true,
    maxlength: [100, 'Liability name cannot exceed 100 characters']
  },
  type: {
    type: String,
    required: [true, 'Liability type is required'],
    trim: true,
    enum: {
      values: ['Mortgage', 'Auto Loan', 'Personal Loan', 'Student Loan', 'Business Loan', 'Home Equity Loan', 'Line of Credit', 'Other'],
      message: 'Liability type must be one of: Mortgage, Auto Loan, Personal Loan, Student Loan, Business Loan, Home Equity Loan, Line of Credit, Other'
    }
  },
  balance: {
    type: Number,
    required: [true, 'Balance is required'],
    min: [0, 'Balance cannot be negative'],
    validate: {
      validator: function(value) {
        return Number.isFinite(value);
      },
      message: 'Balance must be a valid number'
    }
  },
  rate: {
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
liabilitySchema.index({ name: 1 });
liabilitySchema.index({ type: 1 });
liabilitySchema.index({ createdAt: -1 });

// Virtual for formatted balance
liabilitySchema.virtual('formattedBalance').get(function() {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(this.balance);
});

// Virtual for formatted interest rate
liabilitySchema.virtual('formattedRate').get(function() {
  return `${this.rate}%`;
});

// Ensure virtual fields are serialized
liabilitySchema.set('toJSON', { virtuals: true });
liabilitySchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Liability', liabilitySchema);
