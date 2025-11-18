// EmpTot.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import "./Employee.css";
import '../src/componentshome/home.css'

const EmpTot = () => {
  return (
    <div className="employee-wrapper">
    <Routes>
      <Route path="/" element={<Navigate to="dashboard" replace />} />
      <Route path="dashboard" element={<DashboardPage />} />
      <Route path="profile" element={<EmployeeDashboard />} />
    </Routes>
    </div>
  );
};

export default EmpTot;
