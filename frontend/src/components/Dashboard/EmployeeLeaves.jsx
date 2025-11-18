import React, { useState, useEffect } from 'react'
import { leaveService } from '../../services/leaveService'
import { useAuth } from '../../context/AuthContext'
import LeaveForm from '../Common/LeaveForm'

const EmployeeLeaves = () => {
  const { user } = useAuth()
  const [leaves, setLeaves] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    if (user?.employeeId) {
      fetchLeaves()
    }
  }, [user])

  const fetchLeaves = async () => {
    try {
      setLoading(true)
      const response = await leaveService.getLeavesByEmployee(user.employeeId)
      console.log('📋 Fetched leaves:', response) // Debug log
      setLeaves(response || [])
    } catch (err) {
      setError('Failed to fetch leaves')
      console.error('Error fetching leaves:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteLeave = async (uniqueId) => {
    if (window.confirm('Are you sure you want to delete this leave application?')) {
      try {
        await leaveService.deleteLeave(uniqueId)
        setLeaves(prev => prev.filter(leave => leave.uniqueId !== uniqueId))
        alert('Leave application deleted successfully!')
      } catch (err) {
        alert('Failed to delete leave application')
        console.error('Delete error:', err)
      }
    }
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { class: 'status-pending', text: '⏳ Pending' },
      approved: { class: 'status-approved', text: '✅ Approved' },
      rejected: { class: 'status-rejected', text: '❌ Rejected' }
    }
    
    const config = statusConfig[status] || statusConfig.pending
    return <span className={`status-badge ${config.class}`}>{config.text}</span>
  }

  const formatDate = (dateString) => {
    if (!dateString) return null
    
    try {
      // Create date object from string
      let date = new Date(dateString)
      
      // Check if date is valid
      if (isNaN(date.getTime())) {
        console.warn('⚠️ Invalid date:', dateString)
        return null
      }
      
      // Return formatted date in DD/MM/YYYY format
      const day = String(date.getDate()).padStart(2, '0')
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const year = date.getFullYear()
      
      return `${day}/${month}/${year}`
    } catch (e) {
      console.warn('⚠️ Error parsing date:', dateString, e)
      return null
    }
  }

  if (loading) return <div className="loading">Loading your leaves...</div>
  if (error) return <div className="error-message">{error}</div>

  return (
    <div className="employee-leaves">
      <div className="section-header">
        <h2>My Leave Applications</h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          className={`btn-primary ${showForm ? 'btn-secondary' : ''}`}
        >
          {showForm ? 'Cancel' : '➕ Apply Leave'}
        </button>
      </div>

      {showForm && (
        <LeaveForm 
          onLeaveApplied={() => {
            setShowForm(false)
            fetchLeaves()
          }}
          employeeId={user.employeeId}
          employeeName={`${user.firstName} ${user.lastName}`}
        />
      )}

      <div className="leaves-list">
        {leaves.length === 0 ? (
          <div className="no-data">
            <p>No leave applications found</p>
            <p>Click "Apply Leave" to create your first leave request</p>
          </div>
        ) : (
          <div className="leaves-grid">
            {leaves.map((leave) => (
              <div key={leave.uniqueId} className="leave-card">
                <div className="leave-header">
                  <h4>{formatDate(leave.fromDate)} to {formatDate(leave.toDate)}</h4>
                  {getStatusBadge(leave.approved)}
                </div>
                
                <div className="leave-details">
                  <div className="leave-info">
                    <span className="info-label">Duration:</span>
                    <span className="info-value">{leave.noOfDays} days</span>
                  </div>
                  
                  <div className="leave-info">
                    <span className="info-label">Reason:</span>
                    <span className="info-value reason-text">{leave.reason}</span>
                  </div>
                  
                  <div className="leave-info">
                    <span className="info-label">Applied on:</span>
                    <span className="info-value">
                      {formatDate(leave.createdAt) || formatDate(leave.fromDate) || 'N/A'}
                    </span>
                  </div>
                </div>

                {leave.approved === 'pending' && (
                  <div className="leave-actions">
                    <button 
                      onClick={() => handleDeleteLeave(leave.uniqueId)}
                      className="btn-delete"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                )}

                {leave.approved !== 'pending' && (
                  <div className="leave-result">
                    <p><strong>Status Updated:</strong> {formatDate(leave.updatedAt) || formatDate(leave.toDate) || 'N/A'}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default EmployeeLeaves