import React, { useState, useEffect } from 'react'
import { timesheetService } from '../../services/timesheetService'

const TimesheetManagement = () => {
  const [timesheets, setTimesheets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedEmployee, setSelectedEmployee] = useState('all')
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())

  useEffect(() => {
    fetchAllTimesheets()
  }, [])

  const fetchAllTimesheets = async () => {
    try {
      setLoading(true)
      const response = await timesheetService.getAllTimesheets()
      // Process timesheet data to get all entries with employee info
      const allEntries = response.timesheets?.flatMap(ts => 
        ts.attendance?.map(entry => ({
          ...entry,
          employeeId: ts.employeeId
        })) || []
      ) || []
      setTimesheets(allEntries)
    } catch (err) {
      setError('Failed to fetch timesheet entries')
      console.error('Error fetching timesheets:', err)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (hours) => {
    if (hours >= 8) return <span className="status-badge status-completed">✅ Complete</span>
    if (hours >= 6) return <span className="status-badge status-partial">⚠️ Partial</span>
    return <span className="status-badge status-incomplete">❌ Incomplete</span>
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  // Get unique employees
  const employees = [...new Set(timesheets.map(entry => entry.employeeId))]

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 3 }, (_, i) => currentYear - 1 + i)

  // Filter timesheets
  const filteredTimesheets = timesheets.filter(entry => {
    const entryDate = new Date(entry.date)
    const monthMatch = entryDate.getMonth() === selectedMonth
    const yearMatch = entryDate.getFullYear() === selectedYear
    const employeeMatch = selectedEmployee === 'all' || entry.employeeId === selectedEmployee
    
    return monthMatch && yearMatch && employeeMatch
  })

  // Statistics
  const stats = {
    totalEntries: filteredTimesheets.length,
    totalEmployees: new Set(filteredTimesheets.map(entry => entry.employeeId)).size,
    totalHours: filteredTimesheets.reduce((sum, entry) => sum + (entry.hoursWorked || 0), 0),
    averageHours: filteredTimesheets.length > 0 ? 
      (filteredTimesheets.reduce((sum, entry) => sum + (entry.hoursWorked || 0), 0) / filteredTimesheets.length).toFixed(2) : 0
  }

  // Employee summary
  const employeeSummary = employees.map(employeeId => {
    const employeeEntries = filteredTimesheets.filter(entry => entry.employeeId === employeeId)
    const totalHours = employeeEntries.reduce((sum, entry) => sum + (entry.hoursWorked || 0), 0)
    const avgHours = employeeEntries.length > 0 ? (totalHours / employeeEntries.length).toFixed(2) : 0
    
    return {
      employeeId,
      entries: employeeEntries.length,
      totalHours,
      avgHours
    }
  })

  if (loading) return <div className="loading">Loading all timesheet entries...</div>
  if (error) return <div className="error-message">{error}</div>

  return (
    <div className="timesheet-management">
      <div className="section-header">
        <h2>Timesheet Management</h2>
        <div className="admin-controls">
          <span className="admin-badge">Admin View</span>
          <button onClick={fetchAllTimesheets} className="btn-secondary">
            🔄 Refresh All
          </button>
        </div>
      </div>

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
          <h3>Total Hours</h3>
          <p>{stats.totalHours.toFixed(1)}</p>
        </div>
        <div className="stat-card">
          <h3>Avg Hours/Entry</h3>
          <p>{stats.averageHours}</p>
        </div>
      </div>

      {/* Admin Information */}
      <div className="admin-info-box">
        <h4>👑 Timesheet Management:</h4>
        <ul>
          <li>View all employee timesheet entries</li>
          <li>Filter by employee, month, and year</li>
          <li>Monitor employee productivity and attendance</li>
          <li>Export data for payroll processing</li>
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
            {employees.map(empId => (
              <option key={empId} value={empId}>{empId}</option>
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
          <h3>Employee Summary - {months[selectedMonth]} {selectedYear}</h3>
          <div className="summary-cards">
            {employeeSummary.map(emp => (
              <div key={emp.employeeId} className="employee-summary-card">
                <h4>{emp.employeeId}</h4>
                <div className="emp-stats">
                  <div className="emp-stat">
                    <span className="label">Entries:</span>
                    <span className="value">{emp.entries}</span>
                  </div>
                  <div className="emp-stat">
                    <span className="label">Total Hours:</span>
                    <span className="value">{emp.totalHours.toFixed(1)}h</span>
                  </div>
                  <div className="emp-stat">
                    <span className="label">Avg Hours:</span>
                    <span className="value">{emp.avgHours}h</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Timesheet Table */}
      <div className="table-container">
        <table className="timesheet-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Date</th>
              <th>Project</th>
              <th>Task</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Extra Hours</th>
              <th>Total Hours</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredTimesheets.map((entry, index) => (
              <tr key={index}>
                <td>
                  <strong>{entry.employeeId}</strong>
                </td>
                <td>
                  <strong>{formatDate(entry.date)}</strong>
                </td>
                <td>{entry.project || '-'}</td>
                <td className="task-cell" title={entry.task}>
                  {entry.task || '-'}
                </td>
                <td>{entry.startTime}</td>
                <td>{entry.endTime}</td>
                <td>{entry.extraTime || 0}h</td>
                <td>
                  <strong className="hours">{entry.hoursWorked}h</strong>
                </td>
                <td>{getStatusBadge(entry.hoursWorked)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTimesheets.length === 0 && (
          <div className="no-data">
            <p>No timesheet entries found</p>
            <p>No data for the selected filters</p>
          </div>
        )}
      </div>

      {/* Export Options */}
      <div className="export-section">
        <h4>Export Data</h4>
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

export default TimesheetManagement