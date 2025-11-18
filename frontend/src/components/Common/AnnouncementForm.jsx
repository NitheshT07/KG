import React, { useState } from 'react'
import { announcementService } from '../../services/announcementService'

const AnnouncementForm = ({ onAnnouncementCreated, editAnnouncement, onCancelEdit }) => {
  const [formData, setFormData] = useState({
    title: editAnnouncement?.title || '',
    content: editAnnouncement?.content || '',
    imageUrl: editAnnouncement?.imageUrl || ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      if (editAnnouncement) {
        // Update existing announcement
        await announcementService.updateAnnouncement(editAnnouncement._id, formData)
        setMessage('Announcement updated successfully!')
      } else {
        // Create new announcement
        await announcementService.createAnnouncement(formData)
        setMessage('Announcement created successfully!')
      }

      // Reset form
      setFormData({ title: '', content: '', imageUrl: '' })
      
      if (onAnnouncementCreated) {
        onAnnouncementCreated()
      }

      if (onCancelEdit) {
        onCancelEdit()
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save announcement')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="announcement-form-container">
      <h3>{editAnnouncement ? 'Edit Announcement' : 'Create New Announcement'}</h3>
      
      <form onSubmit={handleSubmit} className="announcement-form">
        <div className="form-group">
          <label>Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Enter announcement title"
          />
        </div>

        <div className="form-group">
          <label>Content *</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            rows="5"
            required
            placeholder="Enter announcement content"
          />
        </div>

        <div className="form-group">
          <label>Image URL (Optional)</label>
          <input
            type="url"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
          <small>Paste image URL if you want to include an image</small>
        </div>

        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}

        <div className="form-actions">
          {editAnnouncement && (
            <button 
              type="button" 
              onClick={onCancelEdit}
              className="btn-secondary"
            >
              Cancel Edit
            </button>
          )}
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Saving...' : (editAnnouncement ? 'Update Announcement' : 'Create Announcement')}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AnnouncementForm