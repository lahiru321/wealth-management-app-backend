const mongoose = require('mongoose');

const incomeSchema = new mongoose.Schema({
  incomeSource: {
    type: String,
    required: [true, 'Income source is required'],
    trim: true,
    maxlength: [100, 'Income source cannot exceed 100 characters']
  },
  amount: {
    type: Number,
    required: [true, 'Amount is required'],
    min: [0, 'Amount cannot be negative'],
    validate: {
      validator: function(value) {
        return Number.isFinite(value);
      },
      message: 'Amount must be a valid number'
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

// Index for better query performance
incomeSchema.index({ incomeSource: 1 });
incomeSchema.index({ createdAt: -1 });

// Virtual for formatted amount
incomeSchema.virtual('formattedAmount').get(function() {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(this.amount);
});

// Virtual for formatted interest rate
incomeSchema.virtual('formattedInterestRate').get(function() {
  return `${this.interestRate}%`;
});

// Ensure virtual fields are serialized
incomeSchema.set('toJSON', { virtuals: true });
incomeSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Income', incomeSchema);
