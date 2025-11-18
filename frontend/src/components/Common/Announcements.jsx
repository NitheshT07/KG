import React, { useState, useEffect } from 'react'
import { announcementService } from '../../services/announcementService'

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchAnnouncements()
  }, [])

  const fetchAnnouncements = async () => {
    try {
      setLoading(true)
      const response = await announcementService.getAnnouncements()
      setAnnouncements(response || [])
    } catch (err) {
      setError('Failed to load announcements')
      console.error('Error fetching announcements:', err)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) return <div className="loading">Loading announcements...</div>
  if (error) return <div className="error-message">{error}</div>

  return (
    <div className="announcements-section">
      <div className="section-header">
        <h3>📢 Announcements</h3>
        <button onClick={fetchAnnouncements} className="btn-secondary">
          🔄 Refresh
        </button>
      </div>

      <div className="announcements-list">
        {announcements.length === 0 ? (
          <div className="no-announcements">
            <p>No announcements yet</p>
            <p>Check back later for updates</p>
          </div>
        ) : (
          announcements.map((announcement) => (
            <div key={announcement._id} className="announcement-card">
              <div className="announcement-header">
                <h4>{announcement.title}</h4>
                <span className="announcement-date">
                  {formatDate(announcement.createdAt)}
                </span>
              </div>
              
              <div className="announcement-content">
                <p>{announcement.content}</p>
              </div>

              {announcement.imageUrl && (
                <div className="announcement-image">
                  <img 
                    src={announcement.imageUrl} 
                    alt={announcement.title}
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                </div>
              )}

              {announcement.updatedAt !== announcement.createdAt && (
                <div className="announcement-updated">
                  <small>Updated: {formatDate(announcement.updatedAt)}</small>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Announcements