// AdminTot.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import CreateUserPage from "./pages/CreateUserPage";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import './Admin.css'
import '../src/componentshome/home.css'
//import styles from './Admin.module.css'
const AdminTot = () => {
  return (
    <div className="admin-wrapper">
    <Routes>
      <Route path="/" element={<Navigate to="dashboard" replace />} />
      <Route path="dashboard" element={<DashboardPage />} />
      <Route path="create-user" element={<CreateUserPage />} />
      <Route path="profile" element={<AdminDashboard />} />
    </Routes>
    </div>
  );
};

export default AdminTot;
