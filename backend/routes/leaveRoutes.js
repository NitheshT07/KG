const express = require('express');
const router = express.Router();
const {
  applyLeave,
  approveLeave,
  rejectLeave,
  getAllLeaves,
  getLeavesByEmployee,
  deleteLeave
} = require('../controllers/leaveController');

// Employee applies leave
router.post('/apply', applyLeave);

// Admin approves/disapproves leave
router.patch('/approve/:uniqueId', approveLeave);
router.patch('/reject/:uniqueId', rejectLeave);

// Get leaves
router.get('/all', getAllLeaves); // admin view
router.get('/employee/:employeeId', getLeavesByEmployee); // employee view

router.delete('/delete/:uniqueId', deleteLeave);

module.exports = router;
