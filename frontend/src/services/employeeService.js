import api from './api'

export const employeeService = {
  // Get all employees (Admin only)
  async getAllEmployees() {
    const response = await api.get('/auth/all')
    return response.data
  },

  // Get single employee by ID
  async getEmployeeById(employeeId) {
    const response = await api.get(`/auth/${employeeId}`)
    return response.data
  },

  // Update employee
  async updateEmployee(employeeData) {
    const response = await api.put('/auth/update-employee', employeeData)
    return response.data
  },

  // Delete employee
  async deleteEmployee(employeeId) {
    const response = await api.delete('/auth/delete', { data: { employeeId } })
    return response.data
  }
}