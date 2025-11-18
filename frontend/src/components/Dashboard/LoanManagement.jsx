import React, { useState, useEffect } from 'react'
import { loanService } from '../../services/loanService'

const LoanManagement = () => {
  const [loans, setLoans] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all') // all, pending, approved, rejected
  const [selectedLoan, setSelectedLoan] = useState(null)
  const [statusUpdate, setStatusUpdate] = useState({
    status: '',
    adminNotes: ''
  })

  useEffect(() => {
    fetchAllLoans()
  }, [])

  const fetchAllLoans = async () => {
    try {
      setLoading(true)
      const response = await loanService.getAllLoans()
      setLoans(response.loans || [])
    } catch (err) {
      setError('Failed to fetch loan applications')
      console.error('Error fetching loans:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchPendingLoans = async () => {
    try {
      const response = await loanService.getPendingLoans()
      setLoans(response.loans || [])
    } catch (err) {
      setError('Failed to fetch pending loans')
    }
  }

  const handleStatusUpdate = async (e) => {
    e.preventDefault()
    if (!selectedLoan) return

    try {
      await loanService.updateLoanStatus(selectedLoan._id, statusUpdate)
      
      // Update local state
      setLoans(prev => prev.map(loan => 
        loan._id === selectedLoan._id 
          ? { 
              ...loan, 
              status: statusUpdate.status,
              adminNotes: statusUpdate.adminNotes,
              reviewedAt: new Date().toISOString()
            }
          : loan
      ))
      
      setSelectedLoan(null)
      setStatusUpdate({ status: '', adminNotes: '' })
      alert(`Loan ${statusUpdate.status} successfully!`)
    } catch (err) {
      alert('Failed to update loan status')
      console.error('Status update error:', err)
    }
  }

  const handleDelete = async (loanId) => {
    if (window.confirm('Are you sure you want to delete this loan application?')) {
      try {
        // Note: This would require a separate admin delete endpoint
        // For now, we'll just filter it out from the local state
        setLoans(prev => prev.filter(loan => loan._id !== loanId))
        alert('Loan application removed from view!')
      } catch (err) {
        alert('Failed to delete loan application')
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

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const filteredLoans = loans.filter(loan => 
    filter === 'all' ? true : loan.status === filter
  )

  const stats = {
    total: loans.length,
    pending: loans.filter(l => l.status === 'pending').length,
    approved: loans.filter(l => l.status === 'approved').length,
    rejected: loans.filter(l => l.status === 'rejected').length
  }

  if (loading) return <div className="loading">Loading all loan applications...</div>
  if (error) return <div className="error-message">{error}</div>

  return (
    <div className="loan-management">
      <div className="section-header">
        <h2>Loan Management</h2>
        <div className="admin-controls">
          <span className="admin-badge">Admin Controls</span>
          <button onClick={fetchAllLoans} className="btn-secondary">
            🔄 All Loans
          </button>
          <button onClick={fetchPendingLoans} className="btn-primary">
            ⏳ Pending Loans
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Loans</h3>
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

      {/* Admin Information */}
      <div className="admin-info-box">
        <h4>👑 Loan Management Privileges:</h4>
        <ul>
          <li>You can <strong>approve</strong> or <strong>reject</strong> pending loans</li>
          <li>Approved loans are automatically sent to the loan company</li>
          <li>Employees can only delete their own <strong>pending</strong> loans</li>
          <li>Add admin notes when approving/rejecting loans</li>
        </ul>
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

      {/* Loans Table */}
      <div className="table-container">
        <table className="loans-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Loan Type</th>
              <th>Amount</th>
              <th>Tenure</th>
              <th>Purpose</th>
              <th>Status</th>
              <th>Applied On</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLoans.map((loan) => (
              <tr key={loan._id}>
                <td>
                  <div className="employee-info">
                    <strong>{loan.employee.fullName}</strong>
                    <small>ID: {loan.employee.employeeId}</small>
                    <small>Dept: {loan.employee.department}</small>
                  </div>
                </td>
                <td>
                  <strong>{loan.loanType.charAt(0).toUpperCase() + loan.loanType.slice(1)}</strong>
                </td>
                <td>
                  <strong className="amount">{formatCurrency(loan.amount)}</strong>
                </td>
                <td>{loan.tenure} months</td>
                <td className="purpose-cell" title={loan.purpose}>
                  {loan.purpose.length > 30 ? `${loan.purpose.substring(0, 30)}...` : loan.purpose}
                </td>
                <td>{getStatusBadge(loan.status)}</td>
                <td>{formatDate(loan.createdAt)}</td>
                <td className="actions">
                  {/* Approve/Reject - Only for pending loans */}
                  {loan.status === 'pending' && (
                    <>
                      <button 
                        onClick={() => {
                          setSelectedLoan(loan)
                          setStatusUpdate({ status: 'approved', adminNotes: '' })
                        }}
                        className="btn-approve"
                        title="Approve Loan"
                      >
                        ✅ Approve
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedLoan(loan)
                          setStatusUpdate({ status: 'rejected', adminNotes: '' })
                        }}
                        className="btn-reject"
                        title="Reject Loan"
                      >
                        ❌ Reject
                      </button>
                    </>
                  )}
                  
                  {/* View Details */}
                  <button 
                    onClick={() => {
                      setSelectedLoan(loan)
                      setStatusUpdate({ 
                        status: loan.status, 
                        adminNotes: loan.adminNotes || '' 
                      })
                    }}
                    className="btn-info"
                    title="View Details"
                  >
                    👁️ View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredLoans.length === 0 && (
          <div className="no-data">
            <p>No loan applications found</p>
            <p>No {filter === 'all' ? '' : filter} loans in the system</p>
          </div>
        )}
      </div>

      {/* Status Update Modal */}
      {selectedLoan && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>
                {statusUpdate.status === 'approved' ? 'Approve Loan' : 
                 statusUpdate.status === 'rejected' ? 'Reject Loan' : 'Loan Details'}
              </h3>
              <button 
                onClick={() => {
                  setSelectedLoan(null)
                  setStatusUpdate({ status: '', adminNotes: '' })
                }}
                className="close-btn"
              >
                ×
              </button>
            </div>
            
            <div className="loan-details-preview">
              <h4>Loan Application Details:</h4>
              <div className="detail-grid">
                <div className="detail-item">
                  <label>Employee:</label>
                  <span>{selectedLoan.employee.fullName}</span>
                </div>
                <div className="detail-item">
                  <label>Employee ID:</label>
                  <span>{selectedLoan.employee.employeeId}</span>
                </div>
                <div className="detail-item">
                  <label>Loan Type:</label>
                  <span>{selectedLoan.loanType.charAt(0).toUpperCase() + selectedLoan.loanType.slice(1)}</span>
                </div>
                <div className="detail-item">
                  <label>Amount:</label>
                  <span className="amount">{formatCurrency(selectedLoan.amount)}</span>
                </div>
                <div className="detail-item">
                  <label>Tenure:</label>
                  <span>{selectedLoan.tenure} months</span>
                </div>
                <div className="detail-item full-width">
                  <label>Purpose:</label>
                  <span>{selectedLoan.purpose}</span>
                </div>
                <div className="detail-item">
                  <label>Applied On:</label>
                  <span>{formatDate(selectedLoan.createdAt)}</span>
                </div>
                <div className="detail-item">
                  <label>Current Status:</label>
                  <span>{getStatusBadge(selectedLoan.status)}</span>
                </div>
              </div>
            </div>

            {(statusUpdate.status === 'approved' || statusUpdate.status === 'rejected') && (
              <form onSubmit={handleStatusUpdate}>
                <div className="form-group">
                  <label>Admin Notes (Optional)</label>
                  <textarea
                    value={statusUpdate.adminNotes}
                    onChange={(e) => setStatusUpdate(prev => ({
                      ...prev,
                      adminNotes: e.target.value
                    }))}
                    placeholder="Add any notes or comments for the employee..."
                    rows="3"
                  />
                </div>

                <div className="modal-actions">
                  <button 
                    type="button" 
                    onClick={() => {
                      setSelectedLoan(null)
                      setStatusUpdate({ status: '', adminNotes: '' })
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className={statusUpdate.status === 'approved' ? 'btn-approve' : 'btn-reject'}
                  >
                    {statusUpdate.status === 'approved' ? '✅ Approve Loan' : '❌ Reject Loan'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default LoanManagement