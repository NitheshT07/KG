const User = require('../models/userModel');

const Attendance = require('../models/attendance');

// Get all employees
const getEmployees = async (req, res) => {
  try {
    const employees = await User.find({ role: 'Employee' }).select('-password -otp -otpExpires -createdAt -updatedAt -__v');
       const formatted = employees.map(emp => ({
      ...emp.toObject(),
      startDate: emp.startDate ? emp.startDate.toISOString().split('T')[0] : null
    }));
    res.json({employees: formatted});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};




// Get single employee by ID
const getEmployeeById = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const employee = await User.findOne({ employeeId, role: 'Employee' })
      .select('-password -otp -otpExpires -createdAt -updatedAt -__v');

    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    // Format startDate to YYYY-MM-DD
    const formatted = {
      ...employee.toObject(),
      startDate: employee.startDate ? employee.startDate.toISOString().split('T')[0] : null
    };

    res.json({ employee: formatted });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};


// 🟩 POST biometric attendance data
const postAttendance = async (req, res) => {
  try {
    const { employeeId, date, checkIn, checkOut, status } = req.body;

    if (!employeeId || !date || !status) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    let totalWorked = "N/A";

    // Calculate total worked time only if Present
    if (status === "Present" && checkIn && checkOut) {
      const [inH, inM] = checkIn.split(":").map(Number);
      const [outH, outM] = checkOut.split(":").map(Number);
      const inMinutes = inH * 60 + inM;
      const outMinutes = outH * 60 + outM;
      const diff = outMinutes - inMinutes;
      const hours = Math.floor(diff / 60);
      const minutes = diff % 60;
      totalWorked = `${hours} hrs ${minutes} mins`;
    }

    // Check if employee already exists
    let employeeRecord = await Attendance.findOne({ employeeId });

    if (!employeeRecord) {
      // create new employee attendance
      employeeRecord = new Attendance({
        employeeId,
        attendance: [
          { date, status, checkIn, checkOut, totalWorked },
        ],
      });
    } else {
      // check if date already exists → update else push new
      const existingDate = employeeRecord.attendance.find((a) => a.date === date);
      if (existingDate) {
        existingDate.status = status;
        existingDate.checkIn = checkIn || "";
        existingDate.checkOut = checkOut || "";
        existingDate.totalWorked = totalWorked;
      } else {
        employeeRecord.attendance.push({
          date,
          status,
          checkIn,
          checkOut,
          totalWorked,
        });
      }
    }

    await employeeRecord.save();
    res.status(200).json({
      message: `Attendance (${status}) added/updated successfully`,
      data: { employeeId, date, status, checkIn, checkOut, totalWorked },
    });
  } catch (err) {
    console.error("Error saving attendance:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// 🟩 Get all attendance records
const getAllAttendance = async (req, res) => {
  try {
    const records = await Attendance.find().select('-_id -__v');

    if (!records || records.length === 0) {
      return res.status(404).json({ message: 'No attendance records found' });
    }

    const formatted = records.map(record => ({
      employeeId: record.employeeId,
      attendance: record.attendance.map(att => ({
        date: att.date,
        status: att.status,
        checkIn: att.checkIn,
        checkOut: att.checkOut,
        totalWorked: att.totalWorked || 'N/A'  // ✅ Include total worked time
      }))
    }));

    res.json({ attendance: formatted });
  } catch (err) {
    console.error('Error fetching all attendance:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// 🟩 Get attendance by employeeId
const getAttendanceByEmployeeId = async (req, res) => {
  try {
    const { employeeId } = req.params;

    const record = await Attendance.findOne({ employeeId }).select('-_id -__v');

    if (!record) {
      return res.status(404).json({ message: 'Attendance record not found' });
    }

    const formatted = {
      employeeId: record.employeeId,
      attendance: record.attendance.map(att => ({
        date: att.date,
        status: att.status,
        checkIn: att.checkIn,
        checkOut: att.checkOut,
        totalWorked: att.totalWorked || 'N/A'  // ✅ Include total worked time
      }))
    };

    res.json(formatted);
  } catch (err) {
    console.error('Error fetching attendance by employeeId:', err);
    res.status(500).json({ message: 'Server error' });
  }
};


module.exports = { getEmployees, getEmployeeById,getAttendanceByEmployeeId,getAllAttendance,postAttendance};
