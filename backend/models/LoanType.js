const mongoose = require('mongoose');

const loanTypeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    enum: ['home loan', 'car loan', 'personal loan']
  },
  description: String,
  maxAmount: Number,
  interestRate: Number,
  tenure: Number,
  documentRequirements: [String],
  eligibilityCriteria: String,
  documentPdf: String
}, { timestamps: true });

module.exports = mongoose.model('LoanType', loanTypeSchema);