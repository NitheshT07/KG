import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
  AreaChart,
  Area
} from 'recharts'

import { useAuth } from '../../context/AuthContext'
import { announcementService } from '../../services/announcementService'
import { authService } from '../../services/authService'
import { employeeService } from '../../services/employeeService'
import { leaveService } from '../../services/leaveService'
import { loanService } from '../../services/loanService'
import { attendanceService } from '../../services/attendanceService'
import AnnouncementManagement from './AnnouncementManagement'
import AttendanceManagement from './AttendanceManagement'
import EmployeeList from './EmployeeList'
import LeaveManagement from './LeaveManagement'
import LoanManagement from './LoanManagement'
import TimesheetManagement from './TimesheetManagement'

// Color schemes for charts
const EMPLOYEE_COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#06b6d4', '#f97316']
const LOAN_COLORS = ['#4f46e5', '#10b981']
const LEAVE_COLORS = ['#10b981', '#3b82f6', '#ef4444', '#f59e0b']
const ANNOUNCEMENT_COLORS = ['#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6']
const ATTENDANCE_COLORS = ['#10b981', '#ef4444', '#f59e0b', '#8b5cf6'] // Present, Absent, Late, Half Day

// Custom label for pie chart - displaying percentage
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * Math.PI / 180)
  const y = cy + radius * Math.sin(-midAngle * Math.PI / 180)

  return (
    <text 
      x={x} 
      y={y} 
      fill="white" 
      textAnchor={x > cx ? 'start' : 'end'} 
      dominantBaseline="central"
      style={{ fontSize: '14px', fontWeight: 'bold' }}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

// Function to process real leave data for monthly chart
const processMonthlyLeaveData = (leaves) => {
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  
  // Initialize all months with zero values
  const monthlyData = monthNames.map(month => ({
    month,
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0
  }))

  // Process each leave
  leaves.forEach(leave => {
    try {
      const leaveDate = new Date(leave.appliedOn || leave.fromDate || leave.createdAt)
      const monthIndex = leaveDate.getMonth()
      const status = leave.approved?.toLowerCase() || 'pending'
      
      if (monthIndex >= 0 && monthIndex < 12) {
        monthlyData[monthIndex].total += 1
        
        switch (status) {
          case 'pending':
            monthlyData[monthIndex].pending += 1
            break
          case 'approved':
            monthlyData[monthIndex].approved += 1
            break
          case 'rejected':
            monthlyData[monthIndex].rejected += 1
            break
          default:
            monthlyData[monthIndex].pending += 1
        }
      }
    } catch (error) {
      console.error('Error processing leave date:', error)
    }
  })

  return monthlyData
}

// Function to process real announcement data for charts
const processAnnouncementData = (announcements) => {
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  
  // Initialize monthly data
  const monthlyData = monthNames.map(month => ({
    month,
    announcements: 0,
    withImages: 0
  }))

  // Process each announcement
  announcements.forEach(announcement => {
    try {
      const announcementDate = new Date(announcement.createdAt || announcement.date)
      const monthIndex = announcementDate.getMonth()
      
      if (monthIndex >= 0 && monthIndex < 12) {
        monthlyData[monthIndex].announcements += 1
        if (announcement.imageUrl) {
          monthlyData[monthIndex].withImages += 1
        }
      }
    } catch (error) {
      console.error('Error processing announcement date:', error)
    }
  })

  return monthlyData
}

// Function to process department-wise attendance data
const processDepartmentAttendanceData = (attendance, employees) => {
  const departmentMap = {}
  
  // Initialize departments from employees
  employees.forEach(emp => {
    const dept = emp.department || 'Not Assigned'
    if (!departmentMap[dept]) {
      departmentMap[dept] = {
        Present: 0,
        Absent: 0,
        Late: 0,
        'Half Day': 0,
        total: 0
      }
    }
  })

  // Process attendance records
  const allAttendanceEntries = attendance.flatMap(record => 
    record.attendance?.map(att => ({
      ...att,
      employeeId: record.employeeId
    })) || []
  )

  // Get today's date for filtering
  const today = new Date()
  const todayStr = today.toISOString().split('T')[0]
  
  // Filter today's attendance
  const todayAttendance = allAttendanceEntries.filter(record => {
    const recordDate = new Date(record.date).toISOString().split('T')[0]
    return recordDate === todayStr
  })

  // Count attendance by department
  todayAttendance.forEach(record => {
    const employee = employees.find(emp => emp.employeeId === record.employeeId)
    if (employee) {
      const dept = employee.department || 'Not Assigned'
      if (departmentMap[dept]) {
        departmentMap[dept][record.status] = (departmentMap[dept][record.status] || 0) + 1
        departmentMap[dept].total += 1
      }
    }
  })

  // Convert to array format for chart
  const departmentData = Object.keys(departmentMap).map(dept => ({
    department: dept,
    ...departmentMap[dept]
  }))

  return departmentData
}

// Function to get announcement statistics
const getAnnouncementStats = (announcements) => {
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()
  
  const monthlyAnnouncements = announcements.filter(ann => {
    const annDate = new Date(ann.createdAt)
    return annDate.getMonth() === currentMonth && annDate.getFullYear() === currentYear
  })

  return {
    total: announcements.length,
    thisMonth: monthlyAnnouncements.length,
    withImages: announcements.filter(ann => ann.imageUrl).length,
    recent: announcements.slice(0, 5) // Last 5 announcements
  }
}


// =================== Department Attendance Chart Component ===================
const DepartmentAttendanceChart = ({ attendanceData, employees, loading }) => {
  const [timeRange, setTimeRange] = useState('today') // 'today' or 'week'
  
  // Process data based on time range
  const processDataForTimeRange = () => {
    if (!attendanceData || !employees) return []
    
    if (timeRange === 'today') {
      return processDepartmentAttendanceData(attendanceData, employees)
    } else {
      // For weekly data, you would process last 7 days
      // This is a simplified version - you might want to enhance this
      return processDepartmentAttendanceData(attendanceData, employees)
    }
  }

  const chartData = processDataForTimeRange()

  // Custom tooltip for department attendance chart
  const DepartmentAttendanceTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{`Department: ${label}`}</p>
          <p className="tooltip-item" style={{ color: '#10b981' }}>
            Present: <strong>{data.Present}</strong>
          </p>
          <p className="tooltip-item" style={{ color: '#ef4444' }}>
            Absent: <strong>{data.Absent}</strong>
          </p>
         
          <p className="tooltip-item" style={{ color: '#3b82f6' }}>
            Total: <strong>{data.total}</strong>
          </p>
        </div>
      )
    }
    return null
  }

  if (loading) {
    return (
      <div className="chart-card">
        <div className="chart-header">
          <h3 className="chart-title">Department-wise Attendance</h3>
        </div>
        <div className="loading-state">Loading attendance data...</div>
      </div>
    )
  
  
  }

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div className="chart-title-wrapper">
          <span className="chart-icon attendance-icon">📊</span>
          <div>
            <h3 className="chart-title">Department-wise Attendance</h3>
            <p className="chart-subtitle">
              {timeRange === 'today' ? "Today's attendance distribution" : "This week's attendance distribution"}
            </p>
          </div>
        </div>
        <div className="time-range-selector">
          <button 
            className={`time-range-btn ${timeRange === 'today' ? 'active' : ''}`}
            onClick={() => setTimeRange('today')}
          >
            Today
          </button>
          <button 
            className={`time-range-btn ${timeRange === 'week' ? 'active' : ''}`}
            onClick={() => setTimeRange('week')}
          >
            This Week
          </button>
        </div>
      </div>

      <div className="chart-content">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="chart-grid" />
              <XAxis 
                dataKey="department" 
                className="chart-axis"
                tick={{ fill: 'currentColor' }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                className="chart-axis"
                tick={{ fill: 'currentColor' }}
              />
              <Tooltip content={<DepartmentAttendanceTooltip />} />
              <Legend />
              
              <Bar 
                dataKey="Present" 
                name="Present" 
                stackId="a"
                fill="#10b981" 
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                dataKey="Absent" 
                name="Absent" 
                stackId="a"
                fill="#ef4444" 
                radius={[4, 4, 0, 0]}
              />

            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="no-data-message">
            <p>No attendance data available</p>
            <p className="no-data-subtitle">
              {timeRange === 'today' 
                ? "Mark today's attendance to see department distribution"
                : "Mark this week's attendance to see department distribution"
              }
            </p>
          </div>
        )}
      </div>

      {chartData.length > 0 && (
        <div className="chart-footer">
          <div className="attendance-stats">
            <div className="attendance-stat">
              <span className="stat-dot present-dot"></span>
              <span>Best Attendance: </span>
              <strong>
                {chartData.reduce((best, current) => 
                  (current.Present / current.total) > (best.Present / best.total) ? current : best
                ).department}
              </strong>
            </div>
            <div className="attendance-stat">
              <span className="stat-dot absent-dot"></span>
              <span>Total Employees Tracked: </span>
              <strong>{chartData.reduce((sum, dept) => sum + dept.total, 0)}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// =================== Dashboard Overview with Real-time Data ===================
const DashboardOverview = ({ stats, departmentStats, loanStats, monthlyLeaveData, announcementData, attendanceData, employees, loading, onRefresh }) => {
  if (loading) return <div className="loading-state">Loading dashboard data...</div>

  // Prepare REAL-TIME data for Total Employees Pie Chart from actual employee data
  const employeePieData = departmentStats.map((dept, index) => ({
    name: dept.name,
    value: dept.employeeCount,
    color: EMPLOYEE_COLORS[index % EMPLOYEE_COLORS.length]
  }))

  // Prepare REAL-TIME data for Pending Loans Donut Chart
  const loanDonutData = [
    { name: 'Pending', value: loanStats.pending, color: LOAN_COLORS[0] },
    { name: 'Processed', value: loanStats.processed, color: LOAN_COLORS[1] }
  ]

  // Prepare REAL-TIME data for Announcements
  const announcementStats = getAnnouncementStats(announcementData.announcements || [])
  
  // Monthly announcement trends
  const monthlyAnnouncementData = processAnnouncementData(announcementData.announcements || [])

  // Custom tooltip for leave bar chart
  const LeaveCustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{`Month: ${label}`}</p>
          <p className="tooltip-item" style={{ color: '#3b82f6' }}>
            Total: <strong>{payload[0].payload.total}</strong>
          </p>
          <p className="tooltip-item" style={{ color: '#f59e0b' }}>
            Pending: <strong>{payload[0].payload.pending}</strong>
          </p>
          <p className="tooltip-item" style={{ color: '#10b981' }}>
            Approved: <strong>{payload[0].payload.approved}</strong>
          </p>
          <p className="tooltip-item" style={{ color: '#ef4444' }}>
            Rejected: <strong>{payload[0].payload.rejected}</strong>
          </p>
        </div>
      )
    }
    return null
  }

  // Custom tooltip for announcement chart
  const AnnouncementCustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{`Month: ${label}`}</p>
          <p className="tooltip-item" style={{ color: '#8b5cf6' }}>
            Total Announcements: <strong>{payload[0].payload.announcements}</strong>
          </p>
          <p className="tooltip-item" style={{ color: '#ec4899' }}>
            With Images: <strong>{payload[0].payload.withImages}</strong>
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="dashboard-overview-enhanced">
      <div className="overview-header-enhanced">
        <div>
          <h2 className="overview-title">Dashboard Overview</h2>
          <p className="overview-subtitle">Real-time employee management analytics</p>
        </div>
        <button className="refresh-btn-enhanced" onClick={onRefresh}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
          </svg>
          Refresh
        </button>
      </div>

      <div className="charts-grid">
        {/* Total Employees - REAL-TIME Pie Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title-wrapper">
              <span className="chart-icon employees-icon">👥</span>
              <div>
                <h3 className="chart-title">Total Employees</h3>
                <p className="chart-value">{stats.totalEmployees}</p>
              </div>
            </div>
          </div>
          <div className="chart-content">
            {employeePieData.length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={employeePieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={renderCustomLabel}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {employeePieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1f2937', 
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#fff'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="chart-legend">
                  {employeePieData.map((entry, index) => (
                    <div key={index} className="legend-item">
                      <span className="legend-color" style={{ backgroundColor: entry.color }}></span>
                      <span className="legend-label">{entry.name}</span>
                      <span className="legend-value">{entry.value}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="no-data-message">
                <p>No employee data available</p>
                <p className="no-data-subtitle">Add employees to see department distribution</p>
              </div>
            )}
          </div>
        </div>

 

        {/* Pending Loans - REAL-TIME Donut Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title-wrapper">
              <span className="chart-icon loans-icon">💰</span>
              <div>
                <h3 className="chart-title">Loan Applications</h3>
                <p className="chart-value">{loanStats.total}</p>
              </div>
            </div>
          </div>
          <div className="chart-content chart-content-donut">
            {loanStats.total > 0 ? (
              <>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={loanDonutData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      fill="#8884d8"
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {loanDonutData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1f2937', 
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#fff'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="donut-center-text">
                  <div className="donut-value">{loanStats.pending}</div>
                  <div className="donut-label">Pending</div>
                </div>
                <div className="chart-legend">
                  {loanDonutData.map((entry, index) => (
                    <div key={index} className="legend-item">
                      <span className="legend-color" style={{ backgroundColor: entry.color }}></span>
                      <span className="legend-label">{entry.name}</span>
                      <span className="legend-value">{entry.value}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="no-data-message">
                <p>No loan applications</p>
                <p className="no-data-subtitle">Loan data will appear here</p>
              </div>
            )}
          </div>
        </div>


        {/* Monthly Leave Trends - REAL-TIME Bar Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title-wrapper">
              <span className="chart-icon leaves-icon">📊</span>
              <div>
                <h3 className="chart-title">Monthly Leave Trends</h3>
                <p className="chart-value">{stats.totalLeaves || 0}</p>
              </div>
            </div>
          </div>
          <div className="chart-content">
            {monthlyLeaveData && monthlyLeaveData.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={monthlyLeaveData}>
                  <CartesianGrid strokeDasharray="3 3" className="chart-grid" />
                  <XAxis 
                    dataKey="month" 
                    className="chart-axis"
                    tick={{ fill: 'currentColor' }}
                  />
                  <YAxis 
                    className="chart-axis"
                    tick={{ fill: 'currentColor' }}
                  />
                  <Tooltip content={<LeaveCustomTooltip />} />
                  <Legend />
                  <Bar 
                    dataKey="total" 
                    name="Total Leaves" 
                    fill="#3b82f6" 
                    radius={[4, 4, 0, 0]}
                    className="leave-bar-total"
                  />
                  <Bar 
                    dataKey="pending" 
                    name="Pending" 
                    fill="#f59e0b" 
                    radius={[4, 4, 0, 0]}
                    className="leave-bar-pending"
                  />
                  <Bar 
                    dataKey="approved" 
                    name="Approved" 
                    fill="#10b981" 
                    radius={[4, 4, 0, 0]}
                    className="leave-bar-approved"
                  />
                  <Bar 
                    dataKey="rejected" 
                    name="Rejected" 
                    fill="#ef4444" 
                    radius={[4, 4, 0, 0]}
                    className="leave-bar-rejected"
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="no-data-message">
                <p>No leave data available</p>
                <p className="no-data-subtitle">Leave applications will appear here</p>
              </div>
            )}
          </div>
        </div>

        {/* Announcements Overview - REAL-TIME Charts */}
        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title-wrapper">
              <span className="chart-icon announcements-icon">📢</span>
              <div>
                <h3 className="chart-title">Announcement Trends</h3>
                <p className="chart-value">{stats.totalAnnouncements || 0}</p>
              </div>
            </div>
          </div>
          <div className="chart-content">
            {announcementStats.total > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyAnnouncementData}>
                  <CartesianGrid strokeDasharray="3 3" className="chart-grid" />
                  <XAxis 
                    dataKey="month" 
                    className="chart-axis"
                    tick={{ fill: 'currentColor' }}
                  />
                  <YAxis 
                    className="chart-axis"
                    tick={{ fill: 'currentColor' }}
                  />
                  <Tooltip content={<AnnouncementCustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="announcements" 
                    stroke="#8b5cf6" 
                    fill="#8b5cf6" 
                    fillOpacity={0.3}
                    name="Total Announcements"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="withImages" 
                    stroke="#ec4899" 
                    fill="#ec4899" 
                    fillOpacity={0.3}
                    name="With Images"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="no-data-message">
                <p>No announcement trends</p>
              </div>
            )}
          </div>
        </div>
      </div>


             {/* Department-wise Attendance - NEW Stacked Bar Chart */}
        <DepartmentAttendanceChart 
          attendanceData={attendanceData}
          employees={employees}
          loading={loading}
        />

        
    </div>
  )
}

// =================== Create User Component ===================
const CreateUserForm = ({ initialUserType = 'Employee', onSuccess }) => {
  const [userType, setUserType] = useState(initialUserType)
  const [formData, setFormData] = useState({
    role: initialUserType,
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    mobileNumber: '',
    employeeId: '',
    department: '',
    employeePosition: '',
    salary: '',
    startDate: '',
    name: '',
    adminId: '',
    profileImage: null
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    setUserType(initialUserType)
    setFormData(prev => ({
      ...prev,
      role: initialUserType
    }))
  }, [initialUserType])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      profileImage: e.target.files[0]
    }))
  }

  const handleUserTypeChange = (type) => {
    setUserType(type)
    setFormData(prev => ({
      ...prev,
      role: type
    }))
    setError('')
    setMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      const submitData = {
        role: userType,
        email: formData.email,
        password: formData.password,
        profileImage: formData.profileImage
      }

      if (userType === 'Employee') {
        Object.assign(submitData, {
          firstName: formData.firstName,
          lastName: formData.lastName,
          mobileNumber: formData.mobileNumber,
          employeeId: formData.employeeId,
          department: formData.department.toUpperCase(),
          employeePosition: formData.employeePosition,
          salary: formData.salary,
          startDate: formData.startDate
        })
      } else {
        Object.assign(submitData, {
          name: formData.name,
          adminId: formData.adminId
        })
      }

      await authService.signup(submitData)
      setMessage(`${userType} created successfully!`)
      
      setFormData({
        role: userType,
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        mobileNumber: '',
        employeeId: '',
        department: '',
        employeePosition: '',
        salary: '',
        startDate: '',
        name: '',
        adminId: '',
        profileImage: null
      })
      
      setTimeout(() => {
        if (onSuccess) onSuccess()
      }, 2000)
    } catch (err) {
      setError(err.response?.data?.message || `Failed to create ${userType.toLowerCase()}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="create-user-modern">
      <div className="create-user-header-modern">
        <h2 className="create-user-title-modern">Create New {userType}</h2>
        <p className="create-user-subtitle-modern">Add a new {userType.toLowerCase()} to your organization</p>
      </div>
      
      <form onSubmit={handleSubmit} className="user-form-modern">
        {userType === 'Employee' ? (
          <div className="form-container-modern">
            <div className="form-card-modern">
              <h3 className="form-section-title-modern">
                <span className="section-icon-modern">👤</span>
                Personal Information
              </h3>
              <div className="input-row-modern">
                <div className="input-group-modern">
                  <label className="input-label-modern">
                    First Name <span className="required-star">*</span>
                  </label>
                  <div className="input-wrapper-modern">
                    <span className="input-icon-modern">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      name="firstName"
                      className="input-field-modern"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="Enter first name"
                      required
                    />
                  </div>
                </div>
                <div className="input-group-modern">
                  <label className="input-label-modern">
                    Last Name <span className="required-star">*</span>
                  </label>
                  <div className="input-wrapper-modern">
                    <span className="input-icon-modern">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      name="lastName"
                      className="input-field-modern"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Enter last name"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="input-row-modern">
                <div className="input-group-modern">
                  <label className="input-label-modern">
                    Employee ID <span className="required-star">*</span>
                  </label>
                  <div className="input-wrapper-modern">
                    <span className="input-icon-modern">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      name="employeeId"
                      className="input-field-modern"
                      value={formData.employeeId}
                      onChange={handleInputChange}
                      placeholder="EMP001"
                      required
                    />
                  </div>
                </div>
                <div className="input-group-modern">
                  <label className="input-label-modern">
                    Mobile Number <span className="required-star">*</span>
                  </label>
                  <div className="input-wrapper-modern">
                    <span className="input-icon-modern">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <input
                      type="tel"
                      name="mobileNumber"
                      className="input-field-modern"
                      value={formData.mobileNumber}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 000-0000"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-card-modern">
              <h3 className="form-section-title-modern">
                <span className="section-icon-modern">💼</span>
                Employment Details
              </h3>
              <div className="input-row-modern">
                <div className="input-group-modern">
                  <label className="input-label-modern">
                    Department <span className="required-star">*</span>
                  </label>
                  <div className="input-wrapper-modern">
                    <span className="input-icon-modern">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      name="department"
                      className="input-field-modern"
                      value={formData.department}
                      onChange={handleInputChange}
                      placeholder="Select department"
                      required
                    />
                  </div>
                </div>
                <div className="input-group-modern">
                  <label className="input-label-modern">
                    Position <span className="required-star">*</span>
                  </label>
                  <div className="input-wrapper-modern">
                    <span className="input-icon-modern">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      name="employeePosition"
                      className="input-field-modern"
                      value={formData.employeePosition}
                      onChange={handleInputChange}
                      placeholder="Software Engineer"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="input-row-modern">
                <div className="input-group-modern">
                  <label className="input-label-modern">
                    Salary <span className="required-star">*</span>
                  </label>
                  <div className="input-wrapper-modern">
                    <span className="input-icon-modern">$</span>
                    <input
                      type="number"
                      name="salary"
                      className="input-field-modern"
                      value={formData.salary}
                      onChange={handleInputChange}
                      placeholder="50000"
                      required
                    />
                  </div>
                </div>
                <div className="input-group-modern">
                  <label className="input-label-modern">
                    Start Date <span className="required-star">*</span>
                  </label>
                  <div className="input-wrapper-modern">
                    <span className="input-icon-modern">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                    </span>
                    <input
                      type="date"
                      name="startDate"
                      className="input-field-modern"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      onKeyDown={(e) => e.preventDefault()}  // ⛔ prevents typing
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="form-container-modern">
            <div className="form-card-modern">
              <h3 className="form-section-title-modern">
                <span className="section-icon-modern">👑</span>
                Admin Information
              </h3>
              <div className="input-row-modern">
                <div className="input-group-modern">
                  <label className="input-label-modern">
                    Admin Name <span className="required-star">*</span>
                  </label>
                  <div className="input-wrapper-modern">
                    <span className="input-icon-modern">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      name="name"
                      className="input-field-modern"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                </div>
                <div className="input-group-modern">
                  <label className="input-label-modern">
                    Admin ID <span className="required-star">*</span>
                  </label>
                  <div className="input-wrapper-modern">
                    <span className="input-icon-modern">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      name="adminId"
                      className="input-field-modern"
                      value={formData.adminId}
                      onChange={handleInputChange}
                      placeholder="ADM001"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="form-card-modern">
          <h3 className="form-section-title-modern">
            <span className="section-icon-modern">🔐</span>
            Account Credentials
          </h3>
          <div className="input-row-modern">
            <div className="input-group-modern">
              <label className="input-label-modern">
                Email Address <span className="required-star">*</span>
              </label>
              <div className="input-wrapper-modern">
                <span className="input-icon-modern">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <input
                  type="email"
                  name="email"
                  className="input-field-modern"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john.doe@company.com"
                  required
                />
              </div>
            </div>
            <div className="input-group-modern">
              <label className="input-label-modern">
                Password <span className="required-star">*</span>
              </label>
              <div className="input-wrapper-modern">
                <span className="input-icon-modern">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  type="password"
                  name="password"
                  className="input-field-modern"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  minLength="6"
                  required
                />
              </div>
            </div>
          </div>

          <div className="input-group-modern full-width-modern">
            <label className="input-label-modern">Profile Image</label>
            <div className="file-upload-modern">
              <input
                type="file"
                accept="image/*"
                id="profileImageModern"
                className="file-input-hidden"
                onChange={handleFileChange}
              />
              <label htmlFor="profileImageModern" className="file-label-modern">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                <span>{formData.profileImage ? formData.profileImage.name : 'Choose File'}</span>
              </label>
            </div>
          </div>
        </div>

        {message && (
          <div className="alert-modern alert-success-modern">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>{message}</span>
          </div>
        )}
        
        {error && (
          <div className="alert-modern alert-error-modern">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <div className="form-actions-modern">
          <button 
            type="submit" 
            className="submit-btn-modern"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-modern"></span>
                Creating...
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <line x1="20" y1="8" x2="20" y2="14" />
                  <line x1="23" y1="11" x2="17" y2="11" />
                </svg>
                Create {userType}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}


// =================== Admin Dashboard ===================
const AdminDashboard = () => {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [stats, setStats] = useState({
    totalEmployees: 0,
    pendingLoans: 0,
    pendingLeaves: 0,
    totalLeaves: 0,
    totalAnnouncements: 0
  })
  const [departmentStats, setDepartmentStats] = useState([])
  const [loanStats, setLoanStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    processed: 0
  })
  const [monthlyLeaveData, setMonthlyLeaveData] = useState([])
  const [announcementData, setAnnouncementData] = useState({
    announcements: [],
    monthlyData: []
  })
  const [attendanceData, setAttendanceData] = useState([])
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch each endpoint separately to catch individual errors
      let employeesRes, loansRes, leavesRes, announcementsRes, attendanceRes
      
      try {
        employeesRes = await employeeService.getAllEmployees()
        console.log('✅ Employees fetched:', employeesRes)
      } catch (err) {
        console.error('❌ Error fetching employees:', err.message)
        employeesRes = { employees: [] }
      }

      try {
        loansRes = await loanService.getAllLoans()
        console.log('✅ Loans Response:', loansRes)
        console.log('✅ Loans Array:', loansRes?.loans)
        console.log('✅ Loans Count:', loansRes?.loans?.length || 0)
      } catch (err) {
        console.error('❌ Loans Fetch Error:', err.message)
        console.error('❌ Error Details:', err.response?.data || err)
        loansRes = { loans: [] }
      }

      try {
        leavesRes = await leaveService.getAllLeaves()
        console.log('✅ Leaves fetched:', leavesRes)
      } catch (err) {
        console.error('❌ Error fetching leaves:', err.message)
        leavesRes = { leaves: [] }
      }

      try {
        announcementsRes = await announcementService.getAnnouncements()
        console.log('✅ Announcements fetched:', announcementsRes)
      } catch (err) {
        console.error('❌ Error fetching announcements:', err.message)
        announcementsRes = []
      }

      try {
        attendanceRes = await attendanceService.getAllAttendance()
        console.log('✅ Attendance fetched:', attendanceRes)
      } catch (err) {
        console.error('❌ Error fetching attendance:', err.message)
        attendanceRes = { attendance: [] }
      }

      const employees = employeesRes.employees || employeesRes.data || []
      const loans = loansRes.loans || loansRes.data || loansRes || []
      const leaves = leavesRes.leaves || leavesRes.data || leavesRes || []
      const announcements = announcementsRes || []
      const attendance = attendanceRes.attendance || attendanceRes || []

      console.log('🔍 Processed Data:')
      console.log('  Employees:', employees.length)
      console.log('  Loans:', loans.length, loans)
      console.log('  Leaves:', leaves.length)
      console.log('  Announcements:', announcements.length)
      console.log('  Attendance:', attendance.length)

      const totalEmployees = employees.length
      const pendingLoans = loans.filter(l => l.status?.toLowerCase() === 'pending').length
      const pendingLeaves = leaves.filter(l => l.approved === 'pending').length
      const totalLeaves = leaves.length
      const totalAnnouncements = announcements.length

      // Calculate REAL-TIME loan statistics
      const totalLoans = loans.length
      const approvedLoans = loans.filter(l => l.status?.toLowerCase() === 'approved').length
      const rejectedLoans = loans.filter(l => l.status?.toLowerCase() === 'rejected').length
      const processedLoans = approvedLoans + rejectedLoans

      console.log('💰 Loan Stats Calculation:')
      console.log('  Total Loans:', totalLoans)
      console.log('  Pending:', pendingLoans)
      console.log('  Approved:', approvedLoans)
      console.log('  Rejected:', rejectedLoans)
      console.log('  Processed:', processedLoans)

      // Create department-wise statistics from REAL employee data
      const departmentMap = {}
      employees.forEach(emp => {
        const dept = emp.department || 'Not Assigned'
        if (!departmentMap[dept]) departmentMap[dept] = { count: 0 }
        departmentMap[dept].count += 1
      })

      const deptStats = Object.keys(departmentMap).map(dept => ({
        name: dept,
        employeeCount: departmentMap[dept].count
      }))

      // Process monthly leave data for the bar chart
      const monthlyData = processMonthlyLeaveData(leaves)

      // Process announcement data
      const announcementMonthlyData = processAnnouncementData(announcements)

      setStats({ totalEmployees, pendingLoans, pendingLeaves, totalLeaves, totalAnnouncements })
      setDepartmentStats(deptStats)
      setLoanStats({
        total: totalLoans,
        pending: pendingLoans,
        approved: approvedLoans,
        rejected: rejectedLoans,
        processed: processedLoans
      })
      setMonthlyLeaveData(monthlyData)
      setAnnouncementData({
        announcements: announcements,
        monthlyData: announcementMonthlyData
      })
      setAttendanceData(attendance)
      setEmployees(employees)
    } catch (err) {
      console.error('Dashboard data fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleLeaveUpdate = () => fetchDashboardData()
  const handleAnnouncementUpdate = () => fetchDashboardData()
  const handleRefresh = () => fetchDashboardData()
  const handleUserCreated = () => {
    fetchDashboardData()
    setActiveTab('employees')
  }

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const handleTabClick = (tab) => {
    setActiveTab(tab)
    if (window.innerWidth <= 1024) {
      setSidebarOpen(false)
    }
  }

  return (
    <div className="admin-dashboard">
      <div 
        className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`}
        onClick={() => setSidebarOpen(false)}
      ></div>

      <div className="dashboard-header">
        <div className="header-left">
          <button className="mobile-menu-toggle" onClick={toggleSidebar}>
            {sidebarOpen ? '✕' : '☰'}
          </button>
          <h1>Admin Dashboard</h1>
        </div>
        <div className="admin-actions">
          <button className="btn-primary" onClick={() => handleTabClick('create-employee')}>
            👥 Create Employee
          </button>
          <button className="btn-secondary" onClick={() => handleTabClick('create-admin')}>
            👑 Create Admin
          </button>
        </div>
      </div>

      <div className={`dashboard-tabs ${sidebarOpen ? 'open' : ''}`}>
        <button 
          className={activeTab === 'overview' ? 'active' : ''} 
          onClick={() => handleTabClick('overview')}
        >
          <span className="tab-icon">📊</span>
          <span className="tab-text">Overview</span>
        </button>
        <button 
          className={activeTab === 'employees' ? 'active' : ''} 
          onClick={() => handleTabClick('employees')}
        >
          <span className="tab-icon">👥</span>
          <span className="tab-text">Employees</span>
        </button>
        <button 
          className={activeTab === 'attendance' ? 'active' : ''} 
          onClick={() => handleTabClick('attendance')}
        >
          <span className="tab-icon">✅</span>
          <span className="tab-text">Attendance</span>
        </button>
        <button 
          className={activeTab === 'leaves' ? 'active' : ''} 
          onClick={() => handleTabClick('leaves')}
        >
          <span className="tab-icon">🏖</span>
          <span className="tab-text">Leave Requests</span>
        </button>
        <button 
          className={activeTab === 'loans' ? 'active' : ''} 
          onClick={() => handleTabClick('loans')}
        >
          <span className="tab-icon">💰</span>
          <span className="tab-text">Loan Requests</span>
        </button>
        <button 
          className={activeTab === 'timesheets' ? 'active' : ''} 
          onClick={() => handleTabClick('timesheets')}
        >
          <span className="tab-icon">⏱</span>
          <span className="tab-text">Timesheets</span>
        </button>
        <button 
          className={activeTab === 'announcements' ? 'active' : ''} 
          onClick={() => handleTabClick('announcements')}
        >
          <span className="tab-icon">📢</span>
          <span className="tab-text">Announcements</span>
        </button>
        <button onClick={logout} className="logout-btn">
          <span className="tab-icon">➡</span>
          <span className="tab-text">Logout</span>
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <DashboardOverview
            stats={stats}
            departmentStats={departmentStats}
            loanStats={loanStats}
            monthlyLeaveData={monthlyLeaveData}
            announcementData={announcementData}
            attendanceData={attendanceData}
            employees={employees}
            loading={loading}
            onRefresh={handleRefresh}
          />
        )}
        {activeTab === 'employees' && <EmployeeList />}
        {activeTab === 'attendance' && <AttendanceManagement />}
        {activeTab === 'leaves' && <LeaveManagement onUpdate={handleLeaveUpdate} />}
        {activeTab === 'loans' && <LoanManagement />}
        {activeTab === 'timesheets' && <TimesheetManagement />}
        {activeTab === 'announcements' && <AnnouncementManagement onUpdate={handleAnnouncementUpdate} />}
        {activeTab === 'create-employee' && <CreateUserForm initialUserType="Employee" onSuccess={handleUserCreated} />}
        {activeTab === 'create-admin' && <CreateUserForm initialUserType="Admin" onSuccess={handleUserCreated} />}
      </div>
    </div>
  )
}

export default AdminDashboard