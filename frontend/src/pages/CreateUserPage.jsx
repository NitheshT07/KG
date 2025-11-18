import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import Header from '../components/Common/Header'

const CreateUserPage = () => {
  const navigate = useNavigate()
  const [userType, setUserType] = useState('Employee')
  const [formData, setFormData] = useState({
    role: 'Employee',
    // Employee fields
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    mobileNumber: '',
    employeeId: '',
    department: '',
    employeePosition: '',
    salary: '',
    startDate: '',
    // Admin fields
    name: '',
    adminId: '',
    profileImage: null
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      profileImage: e.target.files[0]
    }))
  }

  const handleUserTypeChange = (type) => {
    setUserType(type)
    setFormData(prev => ({
      ...prev,
      role: type
    }))
    
    // Clear error and message when switching
    setError('')
    setMessage('')
    
    // Scroll to form smoothly
    setTimeout(() => {
      const formElement = document.querySelector('.user-form')
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      }
    }, 100)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      // Prepare data based on user type
      const submitData = {
        role: userType,
        email: formData.email,
        password: formData.password,
        profileImage: formData.profileImage
      }

      if (userType === 'Employee') {
        Object.assign(submitData, {
          firstName: formData.firstName,
          lastName: formData.lastName,
          mobileNumber: formData.mobileNumber,
          employeeId: formData.employeeId,
          department: formData.department,
          employeePosition: formData.employeePosition,
          salary: formData.salary,
          startDate: formData.startDate
        })
      } else {
        Object.assign(submitData, {
          name: formData.name,
          adminId: formData.adminId
        })
      }

      await authService.signup(submitData)
      setMessage(`${userType} created successfully!`)
      
      // Reset form after success
      setTimeout(() => {
        navigate('/dashboard')
      }, 2000)
    } catch (err) {
      setError(err.response?.data?.message || `Failed to create ${userType.toLowerCase()}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="create-user-page">
      {user?.role === 'Admin' && <Header />}
      
      <div className="create-user-wrapper">
        <div className="create-user-container">
          <div className="page-header">
            <div className="header-content">
              <h1 className="page-title">Create New User</h1>
              <p className="page-subtitle">Add a new employee or admin to your organization</p>
            </div>
          </div>
          
          <div className="user-type-selector">
            <div className="selector-wrapper">
              <button
                type="button"
                className={`type-btn ${userType === 'Employee' ? 'active' : ''}`}
                onClick={() => handleUserTypeChange('Employee')}
              >
                <div className="btn-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <span>Employee</span>
              </button>
              <button
                type="button"
                className={`type-btn ${userType === 'Admin' ? 'active' : ''}`}
                onClick={() => handleUserTypeChange('Admin')}
              >
                <div className="btn-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <span>Admin</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="user-form">
            <div className="form-content">
              {userType === 'Employee' ? (
                <div className="form-sections" key="employee-form">
                  <div className="form-section">
                    <h3 className="section-title">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                      Personal Information
                    </h3>
                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">First Name <span className="required">*</span></label>
                        <input
                          type="text"
                          name="firstName"
                          className="form-input"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder="Enter first name"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Last Name <span className="required">*</span></label>
                        <input
                          type="text"
                          name="lastName"
                          className="form-input"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Enter last name"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">Employee ID <span className="required">*</span></label>
                        <input
                          type="text"
                          name="employeeId"
                          className="form-input"
                          value={formData.employeeId}
                          onChange={handleInputChange}
                          placeholder="Enter employee ID"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Mobile Number <span className="required">*</span></label>
                        <input
                          type="tel"
                          name="mobileNumber"
                          className="form-input"
                          value={formData.mobileNumber}
                          onChange={handleInputChange}
                          placeholder="Enter mobile number"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                      </svg>
                      Employment Details
                    </h3>
                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">Department <span className="required">*</span></label>
                        <input
                          type="text"
                          name="department"
                          className="form-input"
                          value={formData.department}
                          onChange={handleInputChange}
                          placeholder="Enter department"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Position <span className="required">*</span></label>
                        <input
                          type="text"
                          name="employeePosition"
                          className="form-input"
                          value={formData.employeePosition}
                          onChange={handleInputChange}
                          placeholder="Enter position"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">Salary <span className="required">*</span></label>
                        <input
                          type="number"
                          name="salary"
                          className="form-input"
                          value={formData.salary}
                          onChange={handleInputChange}
                          placeholder="Enter salary"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Start Date <span className="required">*</span></label>
                        <input
                          type="date"
                          name="startDate"
                          className="form-input"
                          value={formData.startDate}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="form-sections" key="admin-form">
                  <div className="form-section">
                    <h3 className="section-title">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2L2 7l10 5 10-5-10-5z" />
                        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                      Admin Information
                    </h3>
                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">Admin Name <span className="required">*</span></label>
                        <input
                          type="text"
                          name="name"
                          className="form-input"
                          value={formData.name || ''}
                          onChange={handleInputChange}
                          placeholder="Enter admin name"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Admin ID <span className="required">*</span></label>
                        <input
                          type="text"
                          name="adminId"
                          className="form-input"
                          value={formData.adminId || ''}
                          onChange={handleInputChange}
                          placeholder="Enter admin ID"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="form-section">
                <h3 className="section-title">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  Account Credentials
                </h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Email Address <span className="required">*</span></label>
                    <input
                      type="email"
                      name="email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter email address"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Password <span className="required">*</span></label>
                    <input
                      type="password"
                      name="password"
                      className="form-input"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Enter password"
                      minLength="6"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Profile Image</label>
                  <div className="file-input-wrapper">
                    <input
                      type="file"
                      accept="image/*"
                      id="profileImage"
                      className="file-input"
                      onChange={handleFileChange}
                    />
                    <label htmlFor="profileImage" className="file-label">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                      </svg>
                      <span>{formData.profileImage ? formData.profileImage.name : 'Choose file or drag here'}</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {message && (
              <div className="alert alert-success">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{message}</span>
              </div>
            )}
            
            {error && (
              <div className="alert alert-error">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <div className="form-actions">
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => navigate('/dashboard')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Creating...
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="8.5" cy="7" r="4" />
                      <line x1="20" y1="8" x2="20" y2="14" />
                      <line x1="23" y1="11" x2="17" y2="11" />
                    </svg>
                    Create {userType}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreateUserPage