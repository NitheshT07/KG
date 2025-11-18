import api from './api'

export const loanService = {
  // Apply for loan
  async applyForLoan(loanData) {
    const response = await api.post('/loans/apply', loanData)
    return response.data
  },

  // Get employee's loans
  async getMyLoans(employeeId) {
    const response = await api.get(`/loans/my-loans/${employeeId}`)
    return response.data
  },

  // Get pending loans (Admin)
  async getPendingLoans() {
    const response = await api.get('/loans/admin/pending')
    return response.data
  },

  // Get all loans (Admin)
  async getAllLoans() {
    const response = await api.get('/loans/admin/all')
    return response.data
  },

  // Update loan status (Admin)
  async updateLoanStatus(loanId, statusData) {
    const response = await api.put(`/loans/admin/${loanId}/status`, statusData)
    return response.data
  },

  // Get loan types
  async getLoanTypes() {
    const response = await api.get('/loans/types')
    return response.data
  },

  // Delete loan (Employee - only pending loans)
  async deleteLoan(loanId, employeeId) {
    const response = await api.delete(`/loans/${loanId}/employee/${employeeId}`)
    return response.data
  }
}