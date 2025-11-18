const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  role: { type: String, enum: ['Admin', 'Employee'], required: true },

  // Common fields
  email: { type: String, lowercase: true, trim: true, required: true, unique: true },
  password: { type: String, required: true },
  otp: { type: String },
  otpExpires: { type: Date },
  otpVerified: { type: Boolean, default: false }, // ✅ Add this line

  // Admin fields
  name: { type: String, trim: true }, 
  adminId: { type: String, trim: true, unique: true, sparse: true },
  profileImage: { type: String, default: "" },

  // Employee fields
  firstName: { type: String, trim: true },
  lastName: { type: String, trim: true },
  mobileNumber: { type: String, trim: true },
  employeeId: { type: String, trim: true, unique: true, sparse: true },
  department: { type: String, trim: true },
  employeePosition: { type: String, trim: true }, // ✅ Only this field
  salary: { type: Number },
  startDate: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
