import React, { createContext, useState, useContext, useEffect, useMemo } from 'react'
import { authService } from '../services/authService'

// Step 1: Create the context
const AuthContext = createContext()

// Step 2: Create the Provider component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState(null)

  useEffect(() => {
    // Initialize auth on mount
    const initializeAuth = () => {
      try {
        const storedToken = localStorage.getItem('token')
        const storedUser = localStorage.getItem('user')
        
        if (storedToken && storedUser) {
          setToken(storedToken)
          setUser(JSON.parse(storedUser))
        }
      } catch (error) {
        console.error('Failed to initialize auth:', error)
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      } finally {
        setLoading(false)
      }
    }

    initializeAuth()
  }, [])

  const login = async (username, password) => {
    try {
      const response = await authService.login(username, password)
      // Debug: log raw response
      // eslint-disable-next-line no-console
      console.debug('AuthContext.login received:', response)

      if (response && response.token && response.user) {
        localStorage.setItem('token', response.token)
        localStorage.setItem('user', JSON.stringify(response.user))
        setToken(response.token)
        setUser(response.user)
        // Return the user and token so callers can act immediately
        // Debug: confirm what we stored
        // eslint-disable-next-line no-console
        console.debug('AuthContext.login stored token and user:', {
          token: response.token,
          user: response.user,
          localStorageUser: localStorage.getItem('user'),
          localStorageToken: localStorage.getItem('token')
        })

        return { success: true, user: response.user, token: response.token }
      }

      return { success: false, message: 'Invalid response from server' }
    } catch (error) {
      console.error('Login error:', error)
      return { 
        success: false, 
        message: error.response?.data?.message || error.message || 'Login failed'
      }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    // Don't remove theme
    setToken(null)
    setUser(null)
    // Navigate to homepage after logout (works even though AuthProvider is outside Router)
    try {
      // use replace so user can't go back to protected page via back button
      window.location.replace('/')
    } catch (err) {
      // fallback
      window.location.href = '/'
    }
  }

  const forgotPassword = async (email) => {
    try {
      await authService.forgotPassword(email)
      return { success: true, message: 'OTP sent to your email' }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || error.message || 'Failed to send OTP'
      }
    }
  }

  const verifyOTP = async (otp) => {
    try {
      await authService.verifyOTP(otp)
      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || error.message || 'Invalid OTP'
      }
    }
  }

  const resetPassword = async (newPassword) => {
    try {
      await authService.resetPassword(newPassword)
      return { success: true, message: 'Password reset successfully' }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || error.message || 'Failed to reset password'
      }
    }
  }

  const contextValue = useMemo(() => ({
    user,
    token,
    loading,
    login,
    logout,
    forgotPassword,
    verifyOTP,
    resetPassword
  }), [user, token, loading])

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}

  

// Step 3: Create the custom hook
export function useAuth() {
  const context = useContext(AuthContext)
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  
  return context
}
export default AuthContext;