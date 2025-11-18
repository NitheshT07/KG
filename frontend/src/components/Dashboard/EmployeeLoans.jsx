// src/components/Dashboard/EmployeeLoans.jsx
import React, { useState, useEffect } from 'react';
import { loanService } from '../../services/loanService';
import { useAuth } from '../../context/AuthContext';
import LoanForm from '../Common/LoanForm';

const EmployeeLoans = ({ onLoansUpdated, loanSummary }) => {
  const { user } = useAuth();
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (user?.employeeId) fetchLoans();
  }, [user]);

  const fetchLoans = async () => {
  try {
    setLoading(true);
    const response = await loanService.getMyLoans(user.employeeId);
    console.log("🔍 Loan API Response:", response); // <--- add this
    setLoans(Array.isArray(response) ? response : response.loans || []);
  } catch (err) {
    setError('Failed to fetch loan applications');
    console.error('Error fetching loans:', err);
  } finally {
    setLoading(false);
  }
};


  const handleDeleteLoan = async (loanId) => {
    if (window.confirm('Are you sure you want to delete this loan application?')) {
      try {
        await loanService.deleteLoan(loanId, user.employeeId);
        await fetchLoans();
        if (onLoansUpdated) onLoansUpdated(); // 🔥 notify dashboard
        alert('Loan deleted successfully!');
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete loan');
        console.error('Delete error:', err);
      }
    }
  };

  const handleLoanApplied = async () => {
    setShowForm(false);
    await fetchLoans();
    if (onLoansUpdated) onLoansUpdated(); // 🔥 notify dashboard
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { class: 'status-pending', text: '⏳ Pending' },
      approved: { class: 'status-approved', text: '✅ Approved' },
      rejected: { class: 'status-rejected', text: '❌ Rejected' }
    };
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`status-badge ${config.class}`}>{config.text}</span>;
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN');
  const canDeleteLoan = (loan) => loan.status === 'pending';

  if (loading) return <div className="loading">Loading your loan applications...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="employee-loans">
      <div className="section-header">
        <h2>My Loan Applications</h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          className={`btn-primary ${showForm ? 'btn-secondary' : ''}`}
        >
          {showForm ? 'Cancel' : '💰 Apply for Loan'}
        </button>
      </div>

      {showForm && (
        <LoanForm 
          onLoanApplied={handleLoanApplied}
          employeeId={user.employeeId}
          employeeName={`${user.firstName} ${user.lastName}`}
        />
      )}

      <div className="loans-list">
        {loans.length === 0 ? (
          <div className="no-data">
            <p>No loan applications found</p>
          </div>
        ) : (
          <div className="loans-grid">
            {loans.map((loan) => (
              <div key={loan._id} className="loan-card" data-status={loan.status}>
                <div className="loan-header">
                  <h4>{loan.loanType}</h4>
                  {getStatusBadge(loan.status)}
                </div>

                <div className="loan-details">
                  <div className="loan-info"><span>Amount:</span> ₹{loan.amount}</div>
                  <div className="loan-info"><span>Tenure:</span> {loan.tenure} months</div>
                  <div className="loan-info"><span>Purpose:</span> {loan.purpose}</div>
                  <div className="loan-info"><span>Applied on:</span> {formatDate(loan.createdAt)}</div>
                  {loan.reviewedAt && <div className="loan-info"><span>Reviewed on:</span> {formatDate(loan.reviewedAt)}</div>}
                </div>

                {canDeleteLoan(loan) && (
                  <div className="loan-actions">
                    <button onClick={() => handleDeleteLoan(loan._id)} className="btn-delete">🗑️ Delete</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeLoans;
