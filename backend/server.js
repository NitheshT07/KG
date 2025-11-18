require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const getRoutes = require('./routes/getRoutes');
const leaveRoutes = require('./routes/leaveRoutes');
const timesheetRoutes = require('./routes/timesheetRoutes');
const announcementRoutes = require("./routes/announcementRoutes");

const app = express();
app.use(express.json());
app.use(cors());

connectDB();
app.use('/uploads', express.static('uploads'));
app.use('/api/auth', authRoutes);

app.use('/api/auth', getRoutes);

app.use('/api/leave', leaveRoutes);

app.use('/api/timesheet', timesheetRoutes);

app.use("/api/announcements", announcementRoutes);

// Routes
app.use('/api/loans', require('./routes/loansRoutes'));

app.get('/', (req, res) => {
  res.send({ message: 'Employee Management Backend running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
