import React, { useState } from 'react'
import { timesheetService } from '../../services/timesheetService'

const TimesheetForm = ({ onTimesheetSubmitted, employeeId }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0], // Today's date
    project: '',
    task: '',
    startTime: '09:00',
    endTime: '18:00',
    extraTime: 0
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const calculateHours = () => {
    try {
      const [startH, startM] = formData.startTime.split(':').map(Number)
      const [endH, endM] = formData.endTime.split(':').map(Number)
      
      let workedMinutes = (endH * 60 + endM) - (startH * 60 + startM)
      if (workedMinutes < 0) {
        workedMinutes += 24 * 60 // Handle overnight shifts
      }
      
      if (formData.extraTime) workedMinutes += formData.extraTime * 60
      const hoursWorked = +(workedMinutes / 60).toFixed(2)
      
      return hoursWorked
    } catch (error) {
      return 0
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      const timesheetData = {
        employeeId,
        date: formData.date,
        project: formData.project,
        task: formData.task,
        startTime: formData.startTime,
        endTime: formData.endTime,
        extraTime: parseFloat(formData.extraTime) || 0
      }

      console.log('Submitting timesheet:', timesheetData)
      const response = await timesheetService.postTimesheet(timesheetData)
      console.log('Timesheet submission response:', response)
      
      setMessage('Timesheet submitted successfully!')
      
      // Reset form but keep date
      setFormData(prev => ({
        date: prev.date,
        project: '',
        task: '',
        startTime: '09:00',
        endTime: '18:00',
        extraTime: 0
      }))
      
      if (onTimesheetSubmitted) {
        onTimesheetSubmitted()
      }
    } catch (err) {
      console.error('Timesheet submission error:', err)
      setError(err.response?.data?.message || 'Failed to submit timesheet. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  const hoursWorked = calculateHours()

  return (
    <div className="timesheet-form-container">
      <h3>Daily Timesheet Entry</h3>
      
      <form onSubmit={handleSubmit} className="timesheet-form">
        <div className="form-row">
          <div className="form-group">
            <label>Date *</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              max={new Date().toISOString().split('T')[0]}
            />
          </div>
          
          <div className="form-group">
            <label>Project</label>
            <input
              type="text"
              name="project"
              value={formData.project}
              onChange={handleChange}
              placeholder="Enter project name"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Task Description</label>
          <textarea
            name="task"
            value={formData.task}
            onChange={handleChange}
            placeholder="Describe the task you worked on..."
            rows="3"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Start Time *</label>
            <input
              type="time"
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>End Time *</label>
            <input
              type="time"
              name="endTime"
              value={formData.endTime}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Extra Time (hours)</label>
          <input
            type="number"
            name="extraTime"
            value={formData.extraTime}
            onChange={handleChange}
            min="0"
            max="8"
            step="0.5"
            placeholder="Additional hours"
          />
          <small>Enter overtime hours if any (0.5 = 30 minutes)</small>
        </div>

        {/* Hours Calculation Display */}
        <div className="hours-calculation">
          <div className="hours-info">
            <span className="hours-label">Total Hours Worked:</span>
            <span className="hours-value">{hoursWorked} hours</span>
          </div>
          <div className="breakdown">
            <small>
              Regular: {Math.floor(hoursWorked)}h {Math.round((hoursWorked % 1) * 60)}m
              {formData.extraTime > 0 && ` + Overtime: ${formData.extraTime}h`}
            </small>
          </div>
        </div>

        {message && <div className="success-message">{message}</div>}
        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
          </div>
        )}

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Submitting...' : 'Submit Timesheet'}
        </button>
      </form>
    </div>
  )
}

export default TimesheetForm