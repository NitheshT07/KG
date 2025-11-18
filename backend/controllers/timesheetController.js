const Timesheet = require('../models/timesheetModel');

// Add or update daily timesheet
const postTimesheet = async (req, res) => {
  try {
    const { employeeId, date, project, task, startTime, endTime, extraTime } = req.body;

    if (!employeeId || !date || !startTime || !endTime) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Calculate hours worked
    const [startH, startM] = startTime.split(":").map(Number);
    const [endH, endM] = endTime.split(":").map(Number);

    let workedMinutes = (endH * 60 + endM) - (startH * 60 + startM);
    if (extraTime) workedMinutes += extraTime * 60;
    const hoursWorked = +(workedMinutes / 60).toFixed(2); // round to 2 decimals

    // Find employee timesheet record
    let record = await Timesheet.findOne({ employeeId });

    if (!record) {
      // Create new timesheet record
      record = new Timesheet({
        employeeId,
        attendance: [{ date, project, task, startTime, endTime, extraTime: extraTime || 0, hoursWorked }]
      });
    } else {
      // Check if date exists → update else push new
      const existing = record.attendance.find(a => a.date === date);
      if (existing) {
        existing.project = project;
        existing.task = task;
        existing.startTime = startTime;
        existing.endTime = endTime;
        existing.extraTime = extraTime || 0;
        existing.hoursWorked = hoursWorked;
      } else {
        record.attendance.push({ date, project, task, startTime, endTime, extraTime: extraTime || 0, hoursWorked });
      }
    }

    await record.save();
    res.status(200).json({
      message: "Timesheet updated successfully",
      data: { employeeId, date, hoursWorked, project, task, startTime, endTime, extraTime: extraTime || 0 }
    });

  } catch (err) {
    console.error("Error updating timesheet:", err);
    res.status(500).json({ message: "Server error" });
  }
};
// Get all timesheets
const getAllTimesheets = async (req, res) => {
  try {
    const timesheets = await Timesheet.find().select('-_id -__v'); // exclude _id and __v

    if (!timesheets || timesheets.length === 0) {
      return res.status(404).json({ message: 'No timesheet records found' });
    }

    res.json({ timesheets });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get timesheets by employeeId
const getTimesheetsByEmployeeId = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const timesheets = await Timesheet.find({ employeeId }).select('-_id -__v'); // exclude _id and __v

    if (!timesheets || timesheets.length === 0) {
      return res.status(404).json({ message: 'No timesheet found for this employee' });
    }

    res.json({ timesheets });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { postTimesheet, getTimesheetsByEmployeeId, getAllTimesheets };
