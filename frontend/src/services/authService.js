import api from './api'

export const authService = {
  async login(username, password) {
    const response = await api.post('/auth/login', { username, password })
    // Temporary debug: log server response payload
    // eslint-disable-next-line no-console
    console.debug('authService.login response.data:', response.data)
    return response.data
  },

  async signup(userData) {
    const formData = new FormData()
    
    // Append all fields to formData
    Object.keys(userData).forEach(key => {
      if (key === 'profileImage' && userData[key] instanceof File) {
        formData.append('profileImage', userData[key])
      } else {
        formData.append(key, userData[key])
      }
    })

    const response = await api.post('/auth/signup', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },

  async forgotPassword(email) {
    const response = await api.post('/auth/forgot-password', { email })
    return response.data
  },

  async verifyOTP(otp) {
    const response = await api.post('/auth/verify-otp', { otp })
    return response.data
  },

  async resetPassword(newPassword) {
    const response = await api.post('/auth/reset-password', { newPassword })
    return response.data
  },

  async updateEmployee(employeeData) {
    const response = await api.put('/auth/update-employee', employeeData)
    return response.data
  },

  async deleteEmployee(employeeId) {
    const response = await api.delete('/auth/delete', { data: { employeeId } })
    return response.data
  }
}