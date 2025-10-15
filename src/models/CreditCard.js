const mongoose = require('mongoose');

const creditCardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Credit card name is required'],
    trim: true,
    maxlength: [100, 'Credit card name cannot exceed 100 characters']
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
  apr: {
    type: Number,
    required: [true, 'APR is required'],
    min: [0, 'APR cannot be negative'],
    max: [100, 'APR cannot exceed 100%'],
    validate: {
      validator: function(value) {
        return Number.isFinite(value);
      },
      message: 'APR must be a valid number'
    }
  },
  creditLimit: {
    type: Number,
    required: [true, 'Credit limit is required'],
    min: [0, 'Credit limit cannot be negative'],
    validate: {
      validator: function(value) {
        return Number.isFinite(value);
      },
      message: 'Credit limit must be a valid number'
    }
  }
}, {
  timestamps: true, // Adds createdAt and updatedAt fields
  versionKey: false // Removes __v field
});

// Indexes for better query performance
creditCardSchema.index({ name: 1 });
creditCardSchema.index({ createdAt: -1 });

// Virtual for formatted balance
creditCardSchema.virtual('formattedBalance').get(function() {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(this.balance);
});

// Virtual for formatted APR
creditCardSchema.virtual('formattedAPR').get(function() {
  return `${this.apr}%`;
});

// Virtual for formatted credit limit
creditCardSchema.virtual('formattedCreditLimit').get(function() {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(this.creditLimit);
});

// Virtual for available credit
creditCardSchema.virtual('availableCredit').get(function() {
  return this.creditLimit - this.balance;
});

// Virtual for formatted available credit
creditCardSchema.virtual('formattedAvailableCredit').get(function() {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(this.availableCredit);
});

// Virtual for credit utilization percentage
creditCardSchema.virtual('creditUtilization').get(function() {
  if (this.creditLimit === 0) return 0;
  return ((this.balance / this.creditLimit) * 100).toFixed(2);
});

// Ensure virtual fields are serialized
creditCardSchema.set('toJSON', { virtuals: true });
creditCardSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('CreditCard', creditCardSchema);
