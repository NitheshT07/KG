const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  employeeId: { type: String, required: true },
  attendance: [
    {
      date: String,
      status: {
        type: String,
        enum: ['Present', 'Absent', 'Permission'], // 3 types
        required: true
      },
      checkIn: String,
      checkOut: String,
      totalWorked: String
    }
  ]
}, { versionKey: false });

module.exports = mongoose.model('Attendance', attendanceSchema, 'attendance');
