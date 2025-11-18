import api from './api'

export const leaveService = {
  // Apply for leave
  async applyLeave(leaveData) {
    const response = await api.post('/leave/apply', leaveData)
    return response.data
  },

  // Get all leaves (Admin)
  async getAllLeaves() {
    const response = await api.get('/leave/all')
    return response.data
  },

  // Get leaves by employee ID
  async getLeavesByEmployee(employeeId) {
    const response = await api.get(`/leave/employee/${employeeId}`)
    return response.data
  },

  // Approve leave
  async approveLeave(uniqueId) {
    const response = await api.patch(`/leave/approve/${uniqueId}`)
    return response.data
  },

  // Reject leave
  async rejectLeave(uniqueId) {
    const response = await api.patch(`/leave/reject/${uniqueId}`)
    return response.data
  },

  // Delete leave
  async deleteLeave(uniqueId) {
    const response = await api.delete(`/leave/delete/${uniqueId}`)
    return response.data
  }
}