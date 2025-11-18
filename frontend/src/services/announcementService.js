import api from './api'

export const announcementService = {
  // Get all announcements
  async getAnnouncements() {
    const response = await api.get('/announcements/all')
    return response.data
  },

  // Create announcement (Admin only)
  async createAnnouncement(announcementData) {
    const response = await api.post('/announcements/add', announcementData)
    return response.data
  },

  // Update announcement (Admin only)
  async updateAnnouncement(id, announcementData) {
    const response = await api.put(`/announcements/update/${id}`, announcementData)
    return response.data
  },

  // Delete announcement (Admin only)
  async deleteAnnouncement(id) {
    const response = await api.delete(`/announcements/delete/${id}`)
    return response.data
  }
}