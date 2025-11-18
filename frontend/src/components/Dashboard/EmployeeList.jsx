import React, { useState, useEffect } from 'react'
import { employeeService } from '../../services/employeeService'

const EmployeeList = () => {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [editForm, setEditForm] = useState({
    mobileNumber: '',
    employeePosition: '',
    salary: ''
  })

  useEffect(() => {
    fetchEmployees()
  }, [])

  const fetchEmployees = async () => {
    try {
      setLoading(true)
      const response = await employeeService.getAllEmployees()
      setEmployees(response.employees || [])
    } catch (err) {
      setError('Failed to fetch employees')
      console.error('Error fetching employees:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (employee) => {
    setEditingEmployee(employee)
    setEditForm({
      mobileNumber: employee.mobileNumber || '',
      employeePosition: employee.employeePosition || '',
      salary: employee.salary || ''
    })
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      await employeeService.updateEmployee({
        employeeId: editingEmployee.employeeId,
        ...editForm
      })
      
      // Update local state
      setEmployees(prev => prev.map(emp => 
        emp.employeeId === editingEmployee.employeeId 
          ? { ...emp, ...editForm }
          : emp
      ))
      
      setEditingEmployee(null)
      alert('Employee updated successfully!')
    } catch (err) {
      alert('Failed to update employee')
      console.error('Update error:', err)
    }
  }

  const handleDelete = async (employeeId) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await employeeService.deleteEmployee(employeeId)
        setEmployees(prev => prev.filter(emp => emp.employeeId !== employeeId))
        alert('Employee deleted successfully!')
      } catch (err) {
        alert('Failed to delete employee')
        console.error('Delete error:', err)
      }
    }
  }

  if (loading) return <div className="loading">Loading employees...</div>
  if (error) return <div className="error-message">{error}</div>

  return (
    <div className="employee-list">
      <div className="section-header">
        <h3>Employee Management ({employees.length} employees)</h3>
        <div className="admin-controls">
          <span className="admin-badge">Admin Controls</span>
          <button onClick={fetchEmployees} className="btn-secondary">
            Refresh
          </button>
        </div>
      </div>

      <div className="table-container">
        <table className="employees-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Department</th>
              <th>Position</th>
              <th>Salary</th>
              <th>Start Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.employeeId}>
                <td>
                  <strong>{employee.employeeId}</strong>
                </td>
                <td>
                  <div className="employee-name">
                    {employee.firstName} {employee.lastName}
                  </div>
                </td>
                <td>{employee.email}</td>
                <td>{employee.mobileNumber}</td>
                <td>{employee.department}</td>
                <td>{employee.employeePosition}</td>
                <td>₹{employee.salary?.toLocaleString()}</td>
                <td>{employee.startDate}</td>
                <td className="actions">
                  <button 
                    onClick={() => handleEdit(employee)}
                    className="btn-edit"
                    title="Edit Employee"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(employee.employeeId)}
                    className="btn-delete"
                    title="Delete Employee"
                  >
                     Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {employees.length === 0 && (
          <div className="no-data">
            <p>No employees found in the system</p>
            <p>Use "Create Employee" button to add new employees</p>
          </div>
        )}
      </div>

      {/* Edit Modal - Only for Admin */}
      {editingEmployee && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Edit Employee - {editingEmployee.firstName} {editingEmployee.lastName}</h3>
              <button 
                onClick={() => setEditingEmployee(null)}
                className="close-btn"
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleUpdate}>
              <div className="form-group">
                <label>Mobile Number *</label>
                <input
                  type="text"
                  value={editForm.mobileNumber}
                  onChange={(e) => setEditForm(prev => ({
                    ...prev,
                    mobileNumber: e.target.value
                  }))}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Position *</label>
                <input
                  type="text"
                  value={editForm.employeePosition}
                  onChange={(e) => setEditForm(prev => ({
                    ...prev,
                    employeePosition: e.target.value
                  }))}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Salary (₹) *</label>
                <input
                  type="number"
                  value={editForm.salary}
                  onChange={(e) => setEditForm(prev => ({
                    ...prev,
                    salary: e.target.value
                  }))}
                  required
                />
              </div>

              <div className="modal-actions">
                <button 
                  type="button" 
                  onClick={() => setEditingEmployee(null)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Update Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default EmployeeList