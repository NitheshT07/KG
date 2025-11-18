const mongoose = require('mongoose');

const timesheetSchema = new mongoose.Schema({
    employeeId: { type: String, required: true },
    attendance: [
        {
            date: { type: String, required: true },
            project: { type: String },
            task: { type: String },
            startTime: { type: String, required: true },
            endTime: { type: String, required: true },
            extraTime: { type: Number, default: 0 }, // in hours
            hoursWorked: { type: Number, required: true } // calculated
        }
    ]
});

module.exports = mongoose.model('Timesheet', timesheetSchema);
