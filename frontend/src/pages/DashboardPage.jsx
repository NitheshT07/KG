import React from 'react'
import { useAuth } from '../context/AuthContext'
import AdminDashboard from '../components/Dashboard/AdminDashboard'
import EmployeeDashboard from '../components/Dashboard/EmployeeDashboard'
import Header from '../components/Common/Header'

const DashboardPage = () => {
  const { user } = useAuth()

  return (
    <div className="dashboard-page">
      {user?.role === 'Admin' && <Header />}
      <main className="dashboard-main">
        {user?.role === 'Admin' ? <AdminDashboard /> : <EmployeeDashboard />}
      </main>
    </div>
  )
}

export default DashboardPage