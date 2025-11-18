const express = require('express');
const router = express.Router();
const { postTimesheet, getTimesheetsByEmployeeId, getAllTimesheets } = require('../controllers/timesheetController');

// Employee posts daily timesheet
router.post('/timesheet', postTimesheet);

// Employee views own timesheet
router.get('/timesheet/:employeeId', getTimesheetsByEmployeeId);

// Admin views all timesheets
router.get('/alltimesheets', getAllTimesheets);

module.exports = router;
