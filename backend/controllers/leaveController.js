const Leave = require('../models/leaveModel');

// Apply leave (default pending)
const applyLeave = async (req, res) => {
  try {
    const { employeeId, name, fromDate, toDate, reason } = req.body;
    if (!employeeId || !name || !fromDate || !toDate || !reason)
      return res.status(400).json({ message: 'All fields required including reason' });

    const start = new Date(fromDate);
    const end = new Date(toDate);
    const noOfDays = Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;

    const leave = await Leave.create({ employeeId, name, fromDate: start, toDate: end, noOfDays, reason });
    res.status(201).json({ message: 'Leave applied', leave });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Approve leave
const approveLeave = async (req, res) => {
  try {
    const { uniqueId } = req.params;
    const leave = await Leave.findOneAndUpdate(
      { uniqueId },
      { approved: 'approved' },
      { new: true }
    );
    if (!leave) return res.status(404).json({ message: 'Leave not found' });

    res.json({ message: 'Leave approved', leave });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};


// Reject leave
const rejectLeave = async (req, res) => {
  try {
    const { uniqueId } = req.params;
    const leave = await Leave.findOneAndUpdate(
      { uniqueId },
      { approved: 'rejected' },
      { new: true }
    );
    if (!leave) return res.status(404).json({ message: 'Leave not found' });

    res.json({ message: 'Leave rejected', leave });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};


// Get all leaves (admin view)
const getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find();
    res.json(leaves);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get leaves by employeeId
const getLeavesByEmployee = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const leaves = await Leave.find({ employeeId });
    res.json(leaves);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};


const deleteLeave = async (req, res) => {
  try {
    const { uniqueId } = req.params;

    const leave = await Leave.findOneAndDelete({ uniqueId });
    if (!leave) return res.status(404).json({ message: 'Leave not found' });

    res.json({ message: 'Leave deleted successfully', leave });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  applyLeave,
  approveLeave,
  rejectLeave,
  getAllLeaves,
  getLeavesByEmployee,
  deleteLeave
};
