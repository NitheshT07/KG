import api from './api'

export const timesheetService = {
  // Submit daily timesheet
  async postTimesheet(timesheetData) {
    const response = await api.post('/timesheet/timesheet', timesheetData) // Correct endpoint: /api/timesheet/timesheet
    return response.data
  },

  // Get employee's timesheets
  async getTimesheetsByEmployeeId(employeeId) {
    const response = await api.get(`/timesheet/timesheet/${employeeId}`) // Correct endpoint: /api/timesheet/timesheet/EMP001
    return response.data
  },

  // Get all timesheets (Admin)
  async getAllTimesheets() {
    const response = await api.get('/timesheet/alltimesheets') // Correct endpoint: /api/timesheet/alltimesheets
    return response.data
  }
}