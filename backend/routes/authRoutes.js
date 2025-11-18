const express = require('express');
const router = express.Router();
const upload = require("../middleware/upload");
const { signup, login,forgotPassword,verifyOTP,resetPassword,updateEmployee,deleteEmployee } = require('../controllers/authController');

// POST /api/auth/signup
router.post("/signup", upload.single("profileImage"), signup);

// POST /api/auth/login
router.post('/login', login);

router.put('/update-employee', updateEmployee);
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp', verifyOTP);
router.post('/reset-password', resetPassword);

// DELETE employee
router.delete('/delete', deleteEmployee);
module.exports = router;
