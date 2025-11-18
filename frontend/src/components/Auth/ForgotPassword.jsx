import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

const ForgotPassword = ({ onBack, onOTPSent }) => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const { forgotPassword } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    const result = await forgotPassword(email)
    
    if (result.success) {
      setMessage('OTP sent to your email')
      setTimeout(() => onOTPSent(), 1500)
    } else {
      setError(result.message)
    }
    
    setLoading(false)
  }

  return (
    <div className="auth-form">
      <h2>Forgot Password</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}

        <button type="submit" disabled={loading}>
          {loading ? 'Sending OTP...' : 'Send OTP'}
        </button>

        <div className="auth-links">
          <button type="button" className="link-button" onClick={onBack}>
            Back to Login
          </button>
        </div>
      </form>
    </div>
  )
}

export default ForgotPassword