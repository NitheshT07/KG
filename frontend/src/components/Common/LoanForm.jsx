import React, { useState, useEffect } from 'react'
import { loanService } from '../../services/loanService'

const LoanForm = ({ onLoanApplied, employeeId, employeeName }) => {
  const [formData, setFormData] = useState({
    loanType: '',
    amount: '',
    purpose: '',
    tenure: ''
  })
  const [loanTypes, setLoanTypes] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [selectedLoanType, setSelectedLoanType] = useState(null)

  useEffect(() => {
    fetchLoanTypes()
  }, [])

  const fetchLoanTypes = async () => {
    try {
      const response = await loanService.getLoanTypes()
      setLoanTypes(response.loanTypes || [])
    } catch (err) {
      console.error('Error fetching loan types:', err)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })

    if (name === 'loanType') {
      const loanType = loanTypes.find(lt => lt.name === value)
      setSelectedLoanType(loanType)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      const loanData = {
        employeeId,
        loanType: formData.loanType,
        amount: parseFloat(formData.amount),
        purpose: formData.purpose,
        tenure: parseInt(formData.tenure)
      }

      await loanService.applyForLoan(loanData)
      setMessage('Loan application submitted successfully!')
      setFormData({ loanType: '', amount: '', purpose: '', tenure: '' })
      setSelectedLoanType(null)
      
      if (onLoanApplied) {
        onLoanApplied()
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to apply for loan')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="loan-form-container">
      <h3>Apply for Loan</h3>
      
      <form onSubmit={handleSubmit} className="loan-form">
        <div className="form-group">
          <label>Loan Type *</label>
          <select
            name="loanType"
            value={formData.loanType}
            onChange={handleChange}
            required
          >
            <option value="">Select Loan Type</option>
            {loanTypes.map((type) => (
              <option key={type._id} value={type.name}>
                {type.name.charAt(0).toUpperCase() + type.name.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {selectedLoanType && (
          <div className="loan-type-info">
            <h4>Loan Details:</h4>
            <div className="loan-details">
              <p><strong>Maximum Amount:</strong> ₹{selectedLoanType.maxAmount?.toLocaleString()}</p>
              <p><strong>Interest Rate:</strong> {selectedLoanType.interestRate}%</p>
              <p><strong>Maximum Tenure:</strong> {selectedLoanType.tenure} months</p>
              {selectedLoanType.description && (
                <p><strong>Description:</strong> {selectedLoanType.description}</p>
              )}
            </div>
          </div>
        )}

        <div className="form-row">
          <div className="form-group">
            <label>Loan Amount (₹) *</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
              min="1000"
              max={selectedLoanType?.maxAmount || 1000000}
              placeholder="Enter loan amount"
            />
          </div>
          
          <div className="form-group">
            <label>Tenure (Months) *</label>
            <input
              type="number"
              name="tenure"
              value={formData.tenure}
              onChange={handleChange}
              required
              min="1"
              max={selectedLoanType?.tenure || 60}
              placeholder="Enter tenure in months"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Purpose of Loan *</label>
          <textarea
            name="purpose"
            value={formData.purpose}
            onChange={handleChange}
            placeholder="Describe the purpose of this loan..."
            rows="3"
            required
          />
        </div>

        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Submitting...' : 'Apply for Loan'}
        </button>
      </form>
    </div>
  )
}

export default LoanForm