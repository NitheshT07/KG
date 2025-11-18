import React, { useState, useEffect } from 'react'
import { employeeService } from '../../services/employeeService'
import { useAuth } from '../../context/AuthContext'

const EmployeeProfile = () => {
  const { user } = useAuth()
  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (user?.employeeId) {
      fetchEmployee()
    }
  }, [user])

  const fetchEmployee = async () => {
    try {
      setLoading(true)
      const response = await employeeService.getEmployeeById(user.employeeId)
      setEmployee(response.employee)
    } catch (err) {
      setError('Failed to fetch employee details')
      console.error('Error fetching employee:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="loading">Loading profile...</div>
  if (error) return <div className="error-message">{error}</div>
  if (!employee) return <div>No employee data found</div>

  // Get initials for avatar
  const getInitials = () => {
    return `${employee.firstName?.charAt(0) || ''}${employee.lastName?.charAt(0) || ''}`.toUpperCase()
  }

  return (
    <div className="employee-profile">
      

      <div className="profile-details">
        {/* Left Card - Profile Avatar and Basic Info */}
        <div className="profile-card-left">
          <div className="profile-avatar">
            {getInitials()}
          </div>
          <div className="profile-name">
            {employee.firstName} {employee.lastName}
          </div>
          <div className="profile-role">{employee.employeePosition}</div>
          <div className="profile-employee-id">Employee ID: {employee.employeeId}</div>
        </div>

        {/* Right Card - Personal Information */}
        <div className="profile-card-right">
          <h3 className="info-section-title">Personal Information</h3>
          
          <div className="profile-grid">
            <div className="profile-field">
              <label>Role</label>
              <div className="field-value role">Employee</div>
            </div>

            <div className="profile-field">
              <label>First Name</label>
              <div className="field-value name">{employee.firstName}</div>
            </div>

            <div className="profile-field">
              <label>Last Name</label>
              <div className="field-value name">{employee.lastName}</div>
            </div>

            <div className="profile-field">
              <label>Mobile Number</label>
              <div className="field-value mobile">{employee.mobileNumber}</div>
            </div>

            <div className="profile-field">
              <label>Email Address</label>
              <div className="field-value email">{employee.email}</div>
            </div>

            <div className="profile-field">
              <label>Employee ID</label>
              <div className="field-value employee-id">{employee.employeeId}</div>
            </div>

            <div className="profile-field">
              <label>Department</label>
              <div className="field-value department">{employee.department}</div>
            </div>

            <div className="profile-field">
              <label>Position</label>
              <div className="field-value position">{employee.employeePosition}</div>
            </div>

            <div className="profile-field">
              <label>Salary</label>
              <div className="field-value salary">${employee.salary?.toLocaleString()}</div>
            </div>

            <div className="profile-field">
              <label>Start Date</label>
              <div className="field-value date">{employee.startDate}</div>
            </div>

            <div className="profile-field">
              <label>Password</label>
              <div className="field-value password">••••••••••</div>
            </div>

            <div className="profile-field full-width">
              <label>Address</label>
              <div className="field-value address">123 Main Street, City, State 12345</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeeProfile