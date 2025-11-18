import React, { useState, useEffect } from 'react'
import { attendanceService } from '../../services/attendanceService'
import { employeeService } from '../../services/employeeService'
import AttendanceForm from '../Common/AttendanceForm'

const AttendanceManagement = () => {
  const [attendance, setAttendance] = useState([])
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState('all')
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())

  useEffect(() => {
    fetchAllAttendance()
    fetchEmployees()
  }, [])

  const fetchAllAttendance = async () => {
    try {
      setLoading(true)
      const response = await attendanceService.getAllAttendance()
      setAttendance(response.attendance || [])
    } catch (err) {
      setError('Failed to fetch attendance records')
      console.error('Error fetching attendance:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchEmployees = async () => {
    try {
      const response = await employeeService.getAllEmployees()
      setEmployees(response.employees || [])
    } catch (err) {
      console.error('Error fetching employees:', err)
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
    return new Date(dateString).toLocaleDateString('en-IN', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  // Get all attendance entries
  const allAttendanceEntries = attendance.flatMap(record => 
    record.attendance?.map(att => ({
      ...att,
      employeeId: record.employeeId
    })) || []
  )

  // Filter attendance
  const filteredAttendance = allAttendanceEntries.filter(record => {
    const recordDate = new Date(record.date)
    const monthMatch = recordDate.getMonth() === selectedMonth
    const yearMatch = recordDate.getFullYear() === selectedYear
    const employeeMatch = selectedEmployee === 'all' || record.employeeId === selectedEmployee
    
    return monthMatch && yearMatch && employeeMatch
  })

  // Statistics
  const stats = {
    totalEntries: filteredAttendance.length,
    totalEmployees: new Set(filteredAttendance.map(record => record.employeeId)).size,
    presentCount: filteredAttendance.filter(a => a.status === 'Present').length,
    absentCount: filteredAttendance.filter(a => a.status === 'Absent').length
  }

  // Employee summary
  const employeeSummary = employees.map(emp => {
    const empAttendance = filteredAttendance.filter(record => record.employeeId === emp.employeeId)
    const presentDays = empAttendance.filter(a => a.status === 'Present').length
    const totalDays = empAttendance.length
    const attendancePercent = totalDays > 0 ? (presentDays / totalDays * 100).toFixed(1) : 0
    
    return {
      employeeId: emp.employeeId,
      name: `${emp.firstName} ${emp.lastName}`,
      presentDays,
      totalDays,
      attendancePercent
    }
  })

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 3 }, (_, i) => currentYear - 1 + i)

  if (loading) return <div className="loading">Loading all attendance records...</div>
  if (error) return <div className="error-message">{error}</div>

  return (
    <div className="attendance-management">
      <div className="section-header">
        <h2>Attendance Management</h2>
        <div className="admin-controls">
          <span className="admin-badge">Admin Controls</span>
          <button 
            onClick={() => setShowForm(!showForm)}
            className={`btn-primary ${showForm ? 'btn-secondary' : ''}`}
          >
            {showForm ? 'Cancel' : '📝 Mark Attendance'}
          </button>
          <button onClick={fetchAllAttendance} className="btn-secondary">
            🔄 Refresh
          </button>
        </div>
      </div>

      {showForm && (
        <AttendanceForm 
          onAttendanceMarked={() => {
            setShowForm(false)
            fetchAllAttendance()
          }}
          employees={employees}
        />
      )}

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Entries</h3>
          <p>{stats.totalEntries}</p>
        </div>
        <div className="stat-card">
          <h3>Employees</h3>
          <p>{stats.totalEmployees}</p>
        </div>
        <div className="stat-card">
          <h3>Present</h3>
          <p>{stats.presentCount}</p>
        </div>
        <div className="stat-card">
          <h3>Absent</h3>
          <p>{stats.absentCount}</p>
        </div>
      </div>

      {/* Admin Information */}
      <div className="admin-info-box">
        <h4>👑 Attendance Management:</h4>
        <ul>
          <li>Mark attendance for employees</li>
          <li>View all attendance records</li>
          <li>Monitor employee attendance patterns</li>
          <li>Generate attendance reports</li>
        </ul>
      </div>

      {/* Filter Controls */}
      <div className="filter-controls">
        <div className="filter-group">
          <label>Employee:</label>
          <select 
            value={selectedEmployee} 
            onChange={(e) => setSelectedEmployee(e.target.value)}
          >
            <option value="all">All Employees</option>
            {employees.map(emp => (
              <option key={emp.employeeId} value={emp.employeeId}>
                {emp.employeeId} - {emp.firstName} {emp.lastName}
              </option>
            ))}
          </select>
        </div>
        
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

      {/* Employee Summary */}
      {selectedEmployee === 'all' && (
        <div className="employee-summary">
          <h3>Employee Attendance Summary - {months[selectedMonth]} {selectedYear}</h3>
          <div className="summary-cards">
            {employeeSummary.filter(emp => emp.totalDays > 0).map(emp => (
              <div key={emp.employeeId} className="employee-summary-card">
                <h4>{emp.employeeId}</h4>
                <div className="emp-name">{emp.name}</div>
                <div className="emp-stats">
                  <div className="emp-stat">
                    <span className="label">Present:</span>
                    <span className="value">{emp.presentDays}/{emp.totalDays}</span>
                  </div>
                  <div className="emp-stat">
                    <span className="label">Attendance:</span>
                    <span className={`value ${emp.attendancePercent >= 80 ? 'good' : emp.attendancePercent >= 60 ? 'average' : 'poor'}`}>
                      {emp.attendancePercent}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Attendance Table */}
      <div className="table-container">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Employee ID</th>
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
                  <strong>{record.employeeId}</strong>
                </td>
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

        {filteredAttendance.length === 0 && (
          <div className="no-data">
            <p>No attendance records found</p>
            <p>No data for the selected filters</p>
          </div>
        )}
      </div>

      {/* Export Options */}
      <div className="export-section">
        <h4>Export Attendance Data</h4>
        <div className="export-actions">
          <button className="btn-secondary">
            📊 Export Summary
          </button>
          <button className="btn-secondary">
            📋 Export Detailed Report
          </button>
          <button className="btn-secondary">
            💰 Export for Payroll
          </button>
        </div>
      </div>
    </div>
  )
}

export default AttendanceManagement