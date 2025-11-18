import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

const VerifyOTP = ({ onBack, onSuccess }) => {
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [step, setStep] = useState('verify') // 'verify' or 'reset'
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const { verifyOTP, resetPassword } = useAuth()

  const handleVerifyOTP = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const result = await verifyOTP(otp)
    
    if (result.success) {
      setStep('reset')
      setMessage('OTP verified. Please set new password.')
    } else {
      setError(result.message)
    }
    
    setLoading(false)
  }

  const handleResetPassword = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const result = await resetPassword(newPassword)
    
    if (result.success) {
      setMessage('Password reset successfully!')
      setTimeout(() => onSuccess(), 1500)
    } else {
      setError(result.message)
    }
    
    setLoading(false)
  }

  return (
    <div className="auth-form">
      <h2>{step === 'verify' ? 'Verify OTP' : 'Reset Password'}</h2>
      
      {step === 'verify' ? (
        <form onSubmit={handleVerifyOTP}>
          <div className="form-group">
            <label>Enter OTP</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              maxLength={6}
            />
          </div>

          {message && <div className="success-message">{message}</div>}
          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={loading}>
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleResetPassword}>
          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>

          {message && <div className="success-message">{message}</div>}
          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={loading}>
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
      )}

      <div className="auth-links">
        <button type="button" className="link-button" onClick={onBack}>
          Back
        </button>
      </div>
    </div>
  )
}

export default VerifyOTP