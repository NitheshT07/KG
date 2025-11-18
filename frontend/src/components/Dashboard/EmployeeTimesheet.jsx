import React, { useState, useEffect } from 'react'
import { timesheetService } from '../../services/timesheetService'
import { useAuth } from '../../context/AuthContext'
import TimesheetForm from '../Common/TimesheetForm'

const EmployeeTimesheet = () => {
  const { user } = useAuth()
  const [timesheets, setTimesheets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())

  useEffect(() => {
    if (user?.employeeId) {
      fetchTimesheets()
    }
  }, [user])

  const fetchTimesheets = async () => {
    try {
      setLoading(true)
      setError('')
      console.log('Fetching timesheets for employee:', user.employeeId)
      
      const response = await timesheetService.getTimesheetsByEmployeeId(user.employeeId)
      console.log('Timesheet API response:', response)
      
      // Handle different response structures
      let allEntries = []
      if (response.timesheets && Array.isArray(response.timesheets)) {
        allEntries = response.timesheets.flatMap(ts => 
          ts.attendance && Array.isArray(ts.attendance) ? ts.attendance : []
        )
      } else if (response.attendance && Array.isArray(response.attendance)) {
        allEntries = response.attendance
      } else if (Array.isArray(response)) {
        allEntries = response.flatMap(ts => 
          ts.attendance && Array.isArray(ts.attendance) ? ts.attendance : []
        )
      }
      
      console.log('Processed entries:', allEntries)
      setTimesheets(allEntries)
    } catch (err) {
      console.error('Error fetching timesheets:', err)
      setError(err.response?.data?.message || 'Failed to fetch timesheet entries. Please try again.')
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

  const getTotalHours = () => {
    return timesheets.reduce((total, entry) => total + (entry.hoursWorked || 0), 0)
  }

  const getAverageHours = () => {
    return timesheets.length > 0 ? (getTotalHours() / timesheets.length).toFixed(2) : 0
  }

  // Filter by month and year
  const filteredTimesheets = timesheets.filter(entry => {
    try {
      const entryDate = new Date(entry.date)
      return entryDate.getMonth() === selectedMonth && entryDate.getFullYear() === selectedYear
    } catch (error) {
      return false
    }
  })

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 3 }, (_, i) => currentYear - 1 + i)

  if (loading) return (
    <div className="loading">
      <div>Loading your timesheet entries...</div>
      <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
        Fetching data for employee: {user?.employeeId}
      </div>
    </div>
  )

  return (
    <div className="employee-timesheet">
      <div className="section-header">
        <h2>My Timesheet</h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          className={`btn-primary ${showForm ? 'btn-secondary' : ''}`}
        >
          {showForm ? 'Cancel' : '⏱️ Add Entry'}
        </button>
      </div>

      {error && (
        <div className="error-message">
          <strong>Error:</strong> {error}
          <button 
            onClick={fetchTimesheets}
            style={{ marginLeft: '1rem', padding: '0.5rem 1rem' }}
            className="btn-secondary"
          >
            Retry
          </button>
        </div>
      )}

      {showForm && (
        <TimesheetForm 
          onTimesheetSubmitted={() => {
            setShowForm(false)
            fetchTimesheets()
          }}
          employeeId={user.employeeId}
        />
      )}

      {/* Statistics */}
      <div className="timesheet-stats">
        <div className="stat-card">
          <h3>Total Entries</h3>
          <p>{timesheets.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Hours</h3>
          <p>{getTotalHours().toFixed(1)}</p>
        </div>
        <div className="stat-card">
          <h3>Average Daily</h3>
          <p>{getAverageHours()}</p>
        </div>
        <div className="stat-card">
          <h3>This Month</h3>
          <p>{filteredTimesheets.length}</p>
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
        
        <button onClick={fetchTimesheets} className="btn-secondary">
          🔄 Refresh
        </button>
      </div>

      <div className="timesheet-list">
        {filteredTimesheets.length === 0 ? (
          <div className="no-data">
            <p>No timesheet entries found for {months[selectedMonth]} {selectedYear}</p>
            <p>Click "Add Entry" to record your first timesheet entry</p>
            <div style={{ marginTop: '1rem', padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
              <small>
                <strong>Note:</strong> If you've submitted entries but don't see them here, 
                check if the API endpoint is correctly configured.
              </small>
            </div>
          </div>
        ) : (
          <div className="timesheet-entries">
            <h3>Entries for {months[selectedMonth]} {selectedYear} ({filteredTimesheets.length})</h3>
            
            <div className="table-container">
              <table className="timesheet-table">
                <thead>
                  <tr>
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
            </div>

            {/* Monthly Summary */}
            <div className="monthly-summary">
              <h4>Monthly Summary</h4>
              <div className="summary-grid">
                <div className="summary-item">
                  <span className="label">Total Working Days:</span>
                  <span className="value">{filteredTimesheets.length}</span>
                </div>
                <div className="summary-item">
                  <span className="label">Total Hours:</span>
                  <span className="value">
                    {filteredTimesheets.reduce((sum, entry) => sum + (entry.hoursWorked || 0), 0).toFixed(1)}h
                  </span>
                </div>
                <div className="summary-item">
                  <span className="label">Average Hours/Day:</span>
                  <span className="value">
                    {(filteredTimesheets.reduce((sum, entry) => sum + (entry.hoursWorked || 0), 0) / filteredTimesheets.length).toFixed(1)}h
                  </span>
                </div>
                <div className="summary-item">
                  <span className="label">Overtime Hours:</span>
                  <span className="value">
                    {filteredTimesheets.reduce((sum, entry) => sum + (entry.extraTime || 0), 0).toFixed(1)}h
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Debug Information (remove in production) */}
      {/* {process.env.NODE_ENV === 'development' && (
        <div style={{ marginTop: '2rem', padding: '1rem', background: '#f0f0f0', borderRadius: '8px', fontSize: '0.8rem' }}>
          <strong>Debug Info:</strong>
          <div>Employee ID: {user?.employeeId}</div>
          <div>Total entries: {timesheets.length}</div>
          <div>API Response structure: {JSON.stringify(timesheets.slice(0, 1))}</div>
        </div>
      )} */}
    </div>
  )
}

export default EmployeeTimesheet