import React, { useState, useEffect, useRef } from 'react'
import { announcementService } from '../../services/announcementService'
import AnnouncementForm from '../Common/AnnouncementForm'

const AnnouncementManagement = () => {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingAnnouncement, setEditingAnnouncement] = useState(null)
  const formRef = useRef(null)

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

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this announcement?')) {
      try {
        await announcementService.deleteAnnouncement(id)
        setAnnouncements(prev => prev.filter(ann => ann._id !== id))
        alert('Announcement deleted successfully!')
      } catch (err) {
        alert('Failed to delete announcement')
        console.error('Delete error:', err)
      }
    }
  }

  const handleEdit = (announcement) => {
    setEditingAnnouncement(announcement)
    setShowForm(true)
    // Scroll to form after a small delay to ensure it's rendered
    setTimeout(() => {
      formRef.current?.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      })
    }, 100)
  }

  const handleCancelEdit = () => {
    setEditingAnnouncement(null)
    setShowForm(false)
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

  // Function to group announcements into pairs for 2 per row
  const groupAnnouncements = (announcements) => {
    const groups = []
    for (let i = 0; i < announcements.length; i += 2) {
      groups.push(announcements.slice(i, i + 2))
    }
    return groups
  }

  if (loading) return <div className="loading">Loading announcements...</div>
  if (error) return <div className="error-message">{error}</div>

  return (
    <div className="announcement-management">
      <div className="section-header" style={{color:"white"}}>
        <h2>Announcement Management</h2>
        <div className="admin-controls">
          <span className="admin-badge">Admin Controls</span>
          <button 
            onClick={() => {
              setShowForm(!showForm)
              setEditingAnnouncement(null)
              if (!showForm) {
                setTimeout(() => {
                  formRef.current?.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                  })
                }, 100)
              }
            }}
            className={`btn-primary ${showForm ? 'btn-secondary' : ''}`}
          >
            {showForm ? 'Cancel' : '📢 Create Announcement'}
          </button>
          <button onClick={fetchAnnouncements} className="btn-secondary">
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Form Section with ref */}
      <div ref={formRef}>
        {showForm && (
          <AnnouncementForm 
            onAnnouncementCreated={() => {
              setShowForm(false)
              setEditingAnnouncement(null)
              fetchAnnouncements()
            }}
            editAnnouncement={editingAnnouncement}
            onCancelEdit={handleCancelEdit}
          />
        )}
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Announcements</h3>
          <p>{announcements.length}</p>
        </div>
        <div className="stat-card">
          <h3>This Month</h3>
          <p>
            {announcements.filter(ann => {
              const announcementDate = new Date(ann.createdAt)
              const now = new Date()
              return announcementDate.getMonth() === now.getMonth() && 
                     announcementDate.getFullYear() === now.getFullYear()
            }).length}
          </p>
        </div>
        <div className="stat-card">
          <h3>With Images</h3>
          <p>{announcements.filter(ann => ann.imageUrl).length}</p>
        </div>
      </div>

      {/* Admin Information */}
      <div className="admin-info-box">
        <h4>📢 Announcement Management:</h4>
        <ul>
          <li>Create announcements visible to all employees</li>
          <li>Edit or delete existing announcements</li>
          <li>Include images with announcements (optional)</li>
          <li>Announcements appear on employee dashboards</li>
        </ul>
      </div>

      {/* Announcements List */}
      <div className="announcements-list">
        <h3>All Announcements ({announcements.length})</h3>
        
        {announcements.length === 0 ? (
          <div className="no-data">
            <p>No announcements created yet</p>
            <p>Click "Create Announcement" to add your first announcement</p>
          </div>
        ) : (
          <div className="announcements-grid-two-per-row">
            {groupAnnouncements(announcements).map((row, rowIndex) => (
              <div key={rowIndex} className="announcement-row">
                {row.map((announcement) => (
                  <div key={announcement._id} className="announcement-card admin-card">
                    <div className="announcement-header">
                      <h4>{announcement.title}</h4>
                      <div className="announcement-actions">
                        <button 
                          onClick={() => handleEdit(announcement)}
                          className="btn-edit"
                          title="Edit Announcement"
                        >
                          ✏️ Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(announcement._id)}
                          className="btn-delete"
                          title="Delete Announcement"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                    
                    <div className="announcement-meta">
                      <span className="announcement-date">
                        Created: {formatDate(announcement.createdAt)}
                      </span>
                      {announcement.updatedAt !== announcement.createdAt && (
                        <span className="announcement-updated">
                          Updated: {formatDate(announcement.updatedAt)}
                        </span>
                      )}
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
                  </div>
                ))}
                {/* Add empty placeholder if row has only one item */}
                {row.length === 1 && (
                  <div className="announcement-card empty-card"></div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default AnnouncementManagement