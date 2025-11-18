const express = require('express');
const router = express.Router();
const { getEmployees, getEmployeeById,getAllAttendance, getAttendanceByEmployeeId,postAttendance } = require('../controllers/getController');

// Get all employees
router.get('/all', getEmployees);

// GET all attendance
router.get('/allattendance', getAllAttendance);


// GET attendance by employeeId
router.get('/attendance/:employeeId', getAttendanceByEmployeeId);


// Get single employee by employeeId
router.get('/:employeeId', getEmployeeById);

router.post("/attendance", postAttendance); // biometric data POST route

module.exports = router;
