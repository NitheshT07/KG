import React, { useState, useEffect } from 'react'
import { leaveService } from '../../services/leaveService'

const LeaveManagement = () => {
  const [leaves, setLeaves] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all') // all, pending, approved, rejected

  useEffect(() => {
    fetchAllLeaves()
  }, [])

  const fetchAllLeaves = async () => {
    try {
      setLoading(true)
      const response = await leaveService.getAllLeaves()
      setLeaves(response || [])
    } catch (err) {
      setError('Failed to fetch leaves')
      console.error('Error fetching leaves:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (uniqueId) => {
    try {
      await leaveService.approveLeave(uniqueId)
      setLeaves(prev => prev.map(leave => 
        leave.uniqueId === uniqueId 
          ? { ...leave, approved: 'approved', updatedAt: new Date().toISOString() }
          : leave
      ))
      alert('Leave approved successfully!')
    } catch (err) {
      alert('Failed to approve leave')
      console.error('Approve error:', err)
    }
  }

  const handleReject = async (uniqueId) => {
    try {
      await leaveService.rejectLeave(uniqueId)
      setLeaves(prev => prev.map(leave => 
        leave.uniqueId === uniqueId 
          ? { ...leave, approved: 'rejected', updatedAt: new Date().toISOString() }
          : leave
      ))
      alert('Leave rejected successfully!')
    } catch (err) {
      alert('Failed to reject leave')
      console.error('Reject error:', err)
    }
  }

  const handleDelete = async (uniqueId) => {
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
    return new Date(dateString).toLocaleDateString('en-IN')
  }

  const filteredLeaves = leaves.filter(leave => 
    filter === 'all' ? true : leave.approved === filter
  )

  const stats = {
    total: leaves.length,
    pending: leaves.filter(l => l.approved === 'pending').length,
    approved: leaves.filter(l => l.approved === 'approved').length,
    rejected: leaves.filter(l => l.approved === 'rejected').length
  }

  if (loading) return <div className="loading">Loading all leaves...</div>
  if (error) return <div className="error-message">{error}</div>

  return (
    <div className="leave-management">
      <div className="section-header">
        <h2>Leave Management</h2>
        <button onClick={fetchAllLeaves} className="btn-secondary">
          🔄 Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Leaves</h3>
          <p>{stats.total}</p>
        </div>
        <div className="stat-card">
          <h3>Pending</h3>
          <p>{stats.pending}</p>
        </div>
        <div className="stat-card">
          <h3>Approved</h3>
          <p>{stats.approved}</p>
        </div>
        <div className="stat-card">
          <h3>Rejected</h3>
          <p>{stats.rejected}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All ({stats.total})
        </button>
        <button 
          className={filter === 'pending' ? 'active' : ''}
          onClick={() => setFilter('pending')}
        >
          Pending ({stats.pending})
        </button>
        <button 
          className={filter === 'approved' ? 'active' : ''}
          onClick={() => setFilter('approved')}
        >
          Approved ({stats.approved})
        </button>
        <button 
          className={filter === 'rejected' ? 'active' : ''}
          onClick={() => setFilter('rejected')}
        >
          Rejected ({stats.rejected})
        </button>
      </div>

      {/* Leaves Table */}
      <div className="table-container">
        <table className="leaves-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>From Date</th>
              <th>To Date</th>
              <th>Days</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Applied On</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeaves.map((leave) => (
              <tr key={leave.uniqueId}>
                <td>
                  <div className="employee-info">
                    <strong>{leave.name}</strong>
                    <small>ID: {leave.employeeId}</small>
                  </div>
                </td>
                <td>{formatDate(leave.fromDate)}</td>
                <td>{formatDate(leave.toDate)}</td>
                <td><strong>{leave.noOfDays}</strong></td>
                <td className="reason-cell">{leave.reason}</td>
                <td>{getStatusBadge(leave.approved)}</td>
                <td>{formatDate(leave.createdAt)}</td>
                <td className="actions">
                  {leave.approved === 'pending' && (
                    <>
                      <button 
                        onClick={() => handleApprove(leave.uniqueId)}
                        className="btn-approve"
                        title="Approve Leave"
                      >
                        ✅ Approve
                      </button>
                      <button 
                        onClick={() => handleReject(leave.uniqueId)}
                        className="btn-reject"
                        title="Reject Leave"
                      >
                        ❌ Reject
                      </button>
                    </>
                  )}
                  <button 
                    onClick={() => handleDelete(leave.uniqueId)}
                    className="btn-delete"
                    title="Delete Leave"
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredLeaves.length === 0 && (
          <div className="no-data">
            <p>No leave applications found</p>
            <p>No {filter === 'all' ? '' : filter} leaves in the system</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default LeaveManagement