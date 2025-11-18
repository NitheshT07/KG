const mongoose = require('mongoose');

const leaveSchema = new mongoose.Schema({
  uniqueId: { type: Number, default: () => Date.now(), unique: true }, // unique leave ID
  employeeId: { type: String, required: true }, // Employee reference
  name: { type: String, required: true },
  reason: { type: String, required: true }, 
  fromDate: { type: Date, required: true },
  toDate: { type: Date, required: true },
  noOfDays: { type: Number, required: true },
   approved: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }
}, { versionKey: false, timestamps: true });

module.exports = mongoose.model('Leave', leaveSchema);
