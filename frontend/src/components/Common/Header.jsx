

import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'

const Header = () => {
  // const { user, logout} = useAuth()
  const { user } = useAuth()
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    // Load theme from localStorage on mount
    const savedTheme = localStorage.getItem('theme') || 'dark'
    setTheme(savedTheme)
    document.documentElement.setAttribute('data-theme', savedTheme)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  // Get user initials for avatar
  const getInitials = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()
    }
    if (user?.name) {
      const names = user.name.split(' ')
      return names.length > 1 
        ? `${names[0][0]}${names[1][0]}`.toUpperCase()
        : user.name.substring(0, 2).toUpperCase()
    }
    return 'U'
  }

  return (
    <header className="app-header">
      <div className="header-left">
        <h2>Employee Portal</h2>
        <br />
      </div>
      
      <div className="header-right">
        <button 
          className="theme-toggle" 
          onClick={toggleTheme} 
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        
        <div className="user-profile">
          <div className="user-avatar">
            {getInitials()}
          </div>
          <div className="user-details">
            <span className="user-name">
              {user?.name || `${user?.firstName} ${user?.lastName}`}
            </span>
            <span className="user-role">{user?.role}</span>
            

          </div>
          
        </div>
      
        
      </div>
      
    </header>
  )
}

export default Header