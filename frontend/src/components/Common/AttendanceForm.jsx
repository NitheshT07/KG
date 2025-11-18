import React, { useState } from 'react'
import { attendanceService } from '../../services/attendanceService'

const AttendanceForm = ({ onAttendanceMarked, employees }) => {
  const [formData, setFormData] = useState({
    employeeId: '',
    date: new Date().toISOString().split('T')[0],
    checkIn: '09:00',
    checkOut: '18:00',
    status: 'Present' // 🟩 Default to Present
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

  const calculateWorkedTime = () => {
    if (formData.status !== 'Present') return 'N/A' // 🟩 Only calculate if Present

    const [inH, inM] = formData.checkIn.split(':').map(Number)
    const [outH, outM] = formData.checkOut.split(':').map(Number)
    
    const inMinutes = inH * 60 + inM
    const outMinutes = outH * 60 + outM
    const diff = outMinutes - inMinutes
    
    if (diff < 0) return 'Invalid time range'
    
    const hours = Math.floor(diff / 60)
    const minutes = diff % 60
    return `${hours} hrs ${minutes} mins`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      const attendanceData = {
        employeeId: formData.employeeId,
        date: formData.date,
        status: formData.status,
        checkIn: formData.status === 'Present' ? formData.checkIn : '',
        checkOut: formData.status === 'Present' ? formData.checkOut : ''
      }

      await attendanceService.markAttendance(attendanceData)
      setMessage(`Attendance (${formData.status}) marked successfully!`)
      
      // Reset form
      setFormData({
        employeeId: '',
        date: new Date().toISOString().split('T')[0],
        checkIn: '09:00',
        checkOut: '18:00',
        status: 'Present'
      })
      
      if (onAttendanceMarked) {
        onAttendanceMarked()
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to mark attendance')
    } finally {
      setLoading(false)
    }
  }

  const workedTime = calculateWorkedTime()

  return (
    <div className="attendance-form-container">
      <h3>Mark Employee Attendance</h3>
      
      <form onSubmit={handleSubmit} className="attendance-form">
        {/* 🟩 Employee and Date */}
        <div className="form-row">
          <div className="form-group">
            <label>Employee *</label>
            <select
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              required
            >
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp.employeeId} value={emp.employeeId}>
                  {emp.employeeId} - {emp.firstName} {emp.lastName}
                </option>
              ))}
            </select>
          </div>
          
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
        </div>

        {/* 🟩 Status Dropdown */}
        <div className="form-group">
          <label>Status *</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Permission">Permission</option>
          </select>
        </div>

        {/* 🟩 Show Check-In/Out only if Present */}
        {formData.status === 'Present' && (
          <div className="form-row">
            <div className="form-group">
              <label>Check-In Time *</label>
              <input
                type="time"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleChange}
                required={formData.status === 'Present'}
              />
            </div>
            
            <div className="form-group">
              <label>Check-Out Time *</label>
              <input
                type="time"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleChange}
                required={formData.status === 'Present'}
              />
            </div>
          </div>
        )}

        {/* 🟩 Worked Time */}
        <div className="worked-time-calculation">
          <div className="time-info">
            <span className="time-label">Total Worked Time:</span>
            <span className="time-value">{workedTime}</span>
          </div>
        </div>

        {/* Messages */}
        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Marking Attendance...' : 'Mark Attendance'}
        </button>
      </form>
    </div>
  )
}

export default AttendanceForm
