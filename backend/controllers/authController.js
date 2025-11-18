const bcrypt = require('bcryptjs');
const User = require('../models/userModel');
const generateToken = require('../utils/generateToken');

/**
 * Signup
 * Expects body:
 * {
 *   name, email, role, adminId?, employeeId?, password
 * }
 */


const signup = async (req, res) => {
  try {
    const {
      role,
      email,
      password,
      // Admin
      name,
      adminId,
      // Employee
      firstName,
      lastName,
      mobileNumber,
      employeeId,
      department,
      employeePosition,
      salary,
      startDate,
      profileImage // JSON la path kudutha
    } = req.body;

    if (!role || !email || !password) {
      return res.status(400).json({ message: 'Provide role, email, password' });
    }

    // Role-specific validation
    if (role === 'Admin') {
      if (!name || !adminId) return res.status(400).json({ message: 'Admin needs name and adminId' });
    } else if (role === 'Employee') {
      if (!firstName || !lastName || !mobileNumber || !employeeId || !employeePosition || !department || !salary || !startDate) {
        return res.status(400).json({ message: 'Employee must provide all required fields' });
      }
    } else {
      return res.status(400).json({ message: 'Invalid role' });
    }

    // Check unique email
    const existingEmail = await User.findOne({ email: email.toLowerCase() });
    if (existingEmail) return res.status(400).json({ message: 'Email already registered' });

    // Check unique IDs
    if (role === 'Admin') {
      const existingAdmin = await User.findOne({ adminId });
      if (existingAdmin) return res.status(400).json({ message: 'Admin ID already in use' });
    } else {
      const existingEmp = await User.findOne({ employeeId });
      if (existingEmp) return res.status(400).json({ message: 'Employee ID already in use' });
    }

    // Hash password
    const salt = await require('bcryptjs').genSalt(10);
    const hashed = await require('bcryptjs').hash(password, salt);

    // Prepare userData
    const userData = { role, email: email.toLowerCase(), password: hashed, profileImage };

    if (role === 'Admin') {
      userData.name = name;
      userData.adminId = adminId;
    } else {
      userData.role = 'Employee';
      userData.name = `${firstName} ${lastName}`;
      userData.firstName = firstName;
      userData.lastName = lastName;
      userData.mobileNumber = mobileNumber;
      userData.employeeId = employeeId;
      userData.department = department;
      userData.employeePosition = employeePosition;
      userData.salary = salary;
      userData.startDate = startDate;
    }

    const user = await User.create(userData);

    res.status(201).json({ message: 'User created', user });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * Login
 * Expects body:
 * {
 *   username, // email OR adminId OR employeeId
 *   password
 * }
 */
const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Provide username and password' });

    // Try find by email, adminId or employeeId
    const query = {
      $or: [
        { email: username.toLowerCase() },
        { adminId: username },
        { employeeId: username }
      ]
    };

    const user = await User.findOne(query).lean();
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await require('bcryptjs').compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    // Generate token (include id and role)
    const token = generateToken({ id: user._id, role: user.role });

    // Send minimal user info and token
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        adminId: user.adminId || null,
        employeeId: user.employeeId || null
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};


const sendEmail = require('../utils/sendEmail');



// 1️⃣ Forgot Password
const forgotPassword = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return res.status(404).json({ message: 'Email not found' });

  const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit
  const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

  user.otp = otp;
  user.otpExpires = otpExpires;
  await user.save();

  try {
    await sendEmail(user.email, 'Your OTP for Reset Password', `Your OTP is: ${otp}`);
    res.json({ message: 'OTP sent to email' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error sending email' });
  }
};


// 2️⃣ Verify OTP (OTP only, no email)
const verifyOTP = async (req, res) => {
  const { otp } = req.body;

  // 1️⃣ Find user by OTP
  const user = await User.findOne({ otp });
  if (!user) return res.status(400).json({ message: 'Invalid OTP' });

  // 2️⃣ Check expiry
  if (user.otpExpires < new Date()) {
    return res.status(400).json({ message: 'OTP expired' });
  }

  // 3️⃣ Mark as verified
  user.otpVerified = true;
  await user.save();

  res.json({ message: 'OTP verified successfully' });
};




// 3️⃣ Reset Password
  const resetPassword = async (req, res) => {
  const { newPassword } = req.body;

  // Find the user who verified OTP recently
  const user = await User.findOne({ otpVerified: true });
  if (!user) return res.status(400).json({ message: 'OTP verification required before reset' });

  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(newPassword, salt);

  // Clean up OTP data
  user.otp = undefined;
  user.otpExpires = undefined;
  user.otpVerified = undefined;
  await user.save();

  res.json({ message: 'Password reset successful' });
};




// controllers/employeeController.js


const updateEmployee = async (req, res) => {
  try {
    const { employeeId, mobileNumber, employeePosition, salary } = req.body;

    const employee = await User.findOne({ employeeId, role: 'Employee' });
    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    if (mobileNumber !== undefined) employee.mobileNumber = mobileNumber;
    if (employeePosition !== undefined) employee.employeePosition = employeePosition; // ✅ Correct field
    if (salary !== undefined) employee.salary = salary;

    await employee.save();

    res.json({
      message: 'Employee updated successfully',
      employee: {
        firstName: employee.firstName,
        lastName: employee.lastName,
        mobileNumber: employee.mobileNumber,
        employeeId: employee.employeeId,
        employeePosition: employee.employeePosition,
        salary: employee.salary
      }
    });
  } catch (err) {
    console.error('Update employee error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};



// Delete Employee
const deleteEmployee = async (req, res) => {
  try {
    const { employeeId } = req.body; // OR req.params.id if using route param

    // 1️⃣ Find employee by ID and role
    const employee = await User.findOne({ employeeId, role: 'Employee' });
    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    // 2️⃣ Delete employee
    await User.deleteOne({ _id: employee._id });

    res.json({ message: 'Employee deleted successfully' });
  } catch (err) {
    console.error('Delete employee error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};



module.exports = { signup, login, forgotPassword, verifyOTP, resetPassword, updateEmployee, deleteEmployee};