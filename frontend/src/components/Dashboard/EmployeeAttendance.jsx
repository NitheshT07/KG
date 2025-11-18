import React, { useState, useEffect } from 'react'
import { attendanceService } from '../../services/attendanceService'
import { useAuth } from '../../context/AuthContext'

const EmployeeAttendance = () => {
  const { user } = useAuth()
  const [attendance, setAttendance] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())

  useEffect(() => {
    if (user?.employeeId) {
      fetchAttendance()
    }
  }, [user])

  const fetchAttendance = async () => {
    try {
      setLoading(true)
      setError('')
      console.log('🔍 Fetching attendance for:', user.employeeId)
      
      const response = await attendanceService.getAttendanceByEmployeeId(user.employeeId)
      console.log('📊 API response:', response)
      
      // Handle "Attendance record not found" message
      if (response.message === 'Attendance record not found') {
        setAttendance([])
        setError('No attendance records found yet. Contact admin to mark your attendance.')
        return
      }
      
      let attendanceData = []
      if (response.attendance && Array.isArray(response.attendance)) {
        attendanceData = response.attendance
      } else if (Array.isArray(response)) {
        attendanceData = response
      }
      
      console.log('✅ Processed data:', attendanceData)
      setAttendance(attendanceData)
      
      if (attendanceData.length === 0) {
        setError('No attendance records found yet. Contact admin to mark your attendance.')
      }
    } catch (err) {
      console.error('❌ Fetch error:', err)
      
      let errorMessage = 'Failed to fetch attendance records'
      if (err.response?.data?.message === 'Attendance record not found') {
        errorMessage = 'No attendance records found yet. Contact admin to mark your attendance.'
      } else if (err.response) {
        errorMessage = err.response.data?.message || `Server error: ${err.response.status}`
      } else if (err.request) {
        errorMessage = 'Cannot connect to server. Please check if backend is running.'
      } else {
        errorMessage = err.message || 'Unknown error occurred'
      }
      
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      Present: { class: 'status-present', text: '✅ Present' },
      Absent: { class: 'status-absent', text: '❌ Absent' },
      Late: { class: 'status-late', text: '⚠️ Late' },
      'Half Day': { class: 'status-halfday', text: '🕐 Half Day' }
    }
    
    const config = statusConfig[status] || { class: 'status-pending', text: '⏳ Pending' }
    return <span className={`status-badge ${config.class}`}>{config.text}</span>
  }

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-IN', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    } catch (error) {
      return dateString
    }
  }

  // Filter by month and year
  const filteredAttendance = attendance.filter(record => {
    try {
      const recordDate = new Date(record.date)
      return recordDate.getMonth() === selectedMonth && recordDate.getFullYear() === selectedYear
    } catch (error) {
      return false
    }
  })

  // Calculate statistics
  const stats = {
    totalDays: filteredAttendance.length,
    presentDays: filteredAttendance.filter(a => a.status === 'Present').length,
    absentDays: filteredAttendance.filter(a => a.status === 'Absent').length,
    workingHours: filteredAttendance.reduce((total, record) => {
      if (record.totalWorked && record.totalWorked !== 'N/A') {
        const hours = parseFloat(record.totalWorked.split(' ')[0]) || 0
        return total + hours
      }
      return total
    }, 0)
  }

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 3 }, (_, i) => currentYear - 1 + i)

  if (loading) return (
    <div className="loading">
      <div>Loading your attendance records...</div>
      <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
        Employee: {user?.employeeId}
      </div>
    </div>
  )

  return (
    <div className="employee-attendance">
      <div className="section-header">
        <h2>My Attendance</h2>
        <div className="attendance-info">
          <span>View your daily attendance records</span>
          <button onClick={fetchAttendance} className="btn-secondary" style={{ marginLeft: '1rem' }}>
            🔄 Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="info-message">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>📊 Attendance Status:</strong> {error}
            </div>
            <button 
              onClick={fetchAttendance}
              className="btn-primary"
              style={{ padding: '0.5rem 1rem', marginLeft: '1rem' }}
            >
              Check Again
            </button>
          </div>
          
          <div style={{ marginTop: '1rem', padding: '1rem', background: '#e3f2fd', borderRadius: '8px', fontSize: '0.9rem' }}>
            <strong>Next Steps:</strong>
            <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem' }}>
              <li>Contact your administrator to mark your attendance</li>
              <li>Make sure your employee ID <strong>{user?.employeeId}</strong> is correct</li>
              <li>Attendance will appear here once marked by admin</li>
            </ul>
          </div>
        </div>
      )}

      {/* Statistics - Only show if we have data */}
      {!error && attendance.length > 0 && (
        <>
          <div className="attendance-stats">
            <div className="stat-card">
              <h3>Total Days</h3>
              <p>{stats.totalDays}</p>
            </div>
            <div className="stat-card">
              <h3>Present</h3>
              <p>{stats.presentDays}</p>
            </div>
            <div className="stat-card">
              <h3>Absent</h3>
              <p>{stats.absentDays}</p>
            </div>
            <div className="stat-card">
              <h3>Total Hours</h3>
              <p>{stats.workingHours.toFixed(1)}</p>
            </div>
          </div>

          {/* Filter Controls */}
          <div className="filter-controls">
            <div className="filter-group">
              <label>Month:</label>
              <select 
                value={selectedMonth} 
                onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
              >
                {months.map((month, index) => (
                  <option key={month} value={index}>{month}</option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <label>Year:</label>
              <select 
                value={selectedYear} 
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              >
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>
        </>
      )}

      {/* Attendance List */}
      <div className="attendance-list">
        {!error && filteredAttendance.length === 0 && attendance.length > 0 ? (
          <div className="no-data">
            <p>No attendance records found for {months[selectedMonth]} {selectedYear}</p>
            <p>But you have {attendance.length} total records in other months</p>
          </div>
        ) : !error && filteredAttendance.length > 0 ? (
          <div className="attendance-entries">
            <h3>Attendance for {months[selectedMonth]} {selectedYear} ({filteredAttendance.length} days)</h3>
            
            <div className="table-container">
              <table className="attendance-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Day</th>
                    <th>Status</th>
                    <th>Check-In</th>
                    <th>Check-Out</th>
                    <th>Total Worked</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAttendance.map((record, index) => (
                    <tr key={index}>
                      <td>
                        <strong>{formatDate(record.date)}</strong>
                      </td>
                      <td>
                        {new Date(record.date).toLocaleDateString('en-IN', { weekday: 'long' })}
                      </td>
                      <td>{getStatusBadge(record.status)}</td>
                      <td>{record.checkIn}</td>
                      <td>{record.checkOut}</td>
                      <td>
                        <strong className="worked-time">{record.totalWorked}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Monthly Summary */}
            <div className="monthly-summary">
              <h4>Monthly Attendance Summary</h4>
              <div className="summary-grid">
                <div className="summary-item">
                  <span className="label">Working Days:</span>
                  <span className="value">{stats.totalDays}</span>
                </div>
                <div className="summary-item">
                  <span className="label">Present Days:</span>
                  <span className="value">{stats.presentDays}</span>
                </div>
                <div className="summary-item">
                  <span className="label">Absent Days:</span>
                  <span className="value">{stats.absentDays}</span>
                </div>
                <div className="summary-item">
                  <span className="label">Attendance %:</span>
                  <span className="value">
                    {stats.totalDays > 0 ? ((stats.presentDays / stats.totalDays) * 100).toFixed(1) : 0}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default EmployeeAttendance