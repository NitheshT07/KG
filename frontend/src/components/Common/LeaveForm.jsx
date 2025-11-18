import React, { useState, useEffect } from 'react'
import { leaveService } from '../../services/leaveService'

const LeaveForm = ({ onLeaveApplied, employeeId, employeeName }) => {
  const [formData, setFormData] = useState({
    fromDate: '',
    toDate: '',
    reason: ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Debug props
  useEffect(() => {
    console.log('LeaveForm Props:', { employeeId, employeeName })
  }, [employeeId, employeeName])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const calculateDays = () => {
    if (formData.fromDate && formData.toDate) {
      const start = new Date(formData.fromDate)
      const end = new Date(formData.toDate)
      const timeDiff = end.getTime() - start.getTime()
      const daysDiff = Math.floor(timeDiff / (1000 * 3600 * 24)) + 1
      return daysDiff > 0 ? daysDiff : 0
    }
    return 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    // Validate props
    if (!employeeId || !employeeName) {
      setError('Employee information is missing. Please refresh the page.')
      setLoading(false)
      return
    }

    try {
      const days = calculateDays()
      
      const leaveData = {
        employeeId: employeeId,
        name: employeeName,
        fromDate: formData.fromDate,
        toDate: formData.toDate,
        reason: formData.reason,
        noOfDays: days,
        approved: 'pending'
      }

      console.log('Sending leave data:', leaveData) // Debug log

      await leaveService.applyLeave(leaveData)
      setMessage('Leave applied successfully!')
      setFormData({ fromDate: '', toDate: '', reason: '' })
      
      if (onLeaveApplied) {
        onLeaveApplied()
      }
    } catch (err) {
      console.error('Leave application error:', err)
      setError(err.response?.data?.message || 'Failed to apply leave. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const days = calculateDays()

  return (
    <div className="leave-form-container">
      <h3>Apply for Leave</h3>
      
      {/* Show current employee info */}
      {employeeName && employeeId && (
        <div className="employee-current-info">
          <p><strong>Employee:</strong> {employeeName} (ID: {employeeId})</p>
        </div>
      )}

      {(!employeeName || !employeeId) && (
        <div className="warning-message">
          ⚠️ Employee information not loaded. Please refresh the page.
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="leave-form">
        <div className="form-row">
          <div className="form-group">
            <label>From Date *</label>
            <input
              type="date"
              name="fromDate"
              value={formData.fromDate}
              onChange={handleChange}
              required
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          
          <div className="form-group">
            <label>To Date *</label>
            <input
              type="date"
              name="toDate"
              value={formData.toDate}
              onChange={handleChange}
              required
              min={formData.fromDate || new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>

        {days > 0 && (
          <div className="days-info">
            <span>Total Days: <strong>{days}</strong></span>
          </div>
        )}

        <div className="form-group">
          <label>Reason *</label>
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            placeholder="Enter reason for leave..."
            rows="4"
            required
          />
        </div>

        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}

        <button 
          type="submit" 
          disabled={loading || !employeeName || !employeeId} 
          className="btn-primary"
        >
          {loading ? 'Applying...' : 'Apply Leave'}
        </button>
      </form>
    </div>
  )
}

export default LeaveForm