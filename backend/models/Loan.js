const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema({
  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  employeeId: {
    type: String,
    required: true
  },
  loanType: {
    type: String,
    required: true,
    enum: ['home loan', 'car loan', 'personal loan']
  },
  amount: {
    type: Number,
    required: true
  },
  purpose: {
    type: String,
    required: true
  },
  tenure: {
    type: Number, // in months
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  documents: [{
    name: String,
    url: String
  }],
  adminNotes: String,
  reviewedAt: Date
}, { timestamps: true });

module.exports = mongoose.model('Loan', loanSchema);