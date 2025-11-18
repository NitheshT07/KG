// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
// Use the single login component from componentshome as the canonical login UI
import { Login as HomeLogin } from './componentshome/Login';
import { useNavigate } from 'react-router-dom';
import AdminTot from "./AdminTot";
import EmpTot from "./EmpTot";


import { Navbar } from './componentshome/Navbar';
import { Hero } from './componentshome/Hero';
import { AboutOrganization } from './componentshome/AboutOrganization';
import { HRPolicy } from './componentshome/HRPolicy';
import { Directory } from './componentshome/Directory';
import { Hierarchy } from './componentshome/Hierarchy';
import { News } from './componentshome/News';
import { Footer } from './componentshome/Footer';
import { Chatbot } from './componentshome/Chatbot';


// 🔐 Protected route for logged-in users
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  // If user is present in context, allow. Otherwise, if a token exists
  // in localStorage we allow access (helps avoid a brief race where
  // the context hasn't updated yet after login). If neither exists,
  // redirect to login.
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  
  // TEMPORARY DEBUG: Log what we're seeing
  // eslint-disable-next-line no-console
  console.debug('ProtectedRoute check:', { 
    user, 
    token: token ? 'EXISTS' : 'MISSING', 
    loading,
    currentPath: window.location.pathname
  });

  if (!user && !token) {
    // eslint-disable-next-line no-console
    console.warn('ProtectedRoute: Redirecting to /login (no user, no token)');
    return <Navigate to="/login" replace />;
  }

  return children;
};

// 🌐 Public route for guests only
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  // Allow access to public routes if no user and no token.
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  return (!user && !token) ? children : <Navigate to="/redirect" replace />;
};

// 🔁 Redirect users by their role
const RedirectByRole = () => {
  const { user } = useAuth();

  // Handle role case-insensitively and be tolerant of unexpected values
  const role = user?.role?.toString?.().toLowerCase?.();

  if (role === 'admin') return <Navigate to="/admin/dashboard" replace />;
  if (role === 'employee') return <Navigate to="/employee/dashboard" replace />;

  // Best-effort matches for unusual role strings
  if (role?.includes('admin')) return <Navigate to="/admin/dashboard" replace />;
  if (role?.includes('employee') || role?.includes('emp')) return <Navigate to="/employee/dashboard" replace />;

  // Unknown role -> log for debugging and send user to homepage
  // (This helps diagnose why a logged-in user might be redirected to home)
  // eslint-disable-next-line no-console
  console.warn('RedirectByRole: unknown role, falling back to home', user);

  return <Navigate to="/" replace />;
};

// Wrapper to render the modal login component as a full page.
function LoginFullPage() {
  const navigate = useNavigate();
  return <HomeLogin isOpen={true} onClose={() => navigate('/')} />;
}

// 🏠 Homepage layout (public)
const HomePage = () => (
  <div className="home">
  <div className="min-h-screen">
    <Hero />
    <Navbar />
    <AboutOrganization />
    <HRPolicy />
    <Directory />
    <Hierarchy />
    <News />
    <Footer />
    <Chatbot />
  </div>
  </div>
);

// 📍 Define all routes
const AppRoutes = () => (
  <Routes>
    {/* Home page - accessible to everyone */}
    <Route path="/" element={<HomePage />} />

    {/* Login - single source of truth: render componentshome Login as a full page */}
    <Route
      path="/login"
      element={<LoginFullPage />}
    />

    {/* Redirect after login */}
    <Route path="/redirect" element={<RedirectByRole />} />

    {/* Admin section */}
    <Route
      path="/admin/*"
      element={
        <ProtectedRoute>
          <AdminTot />
        </ProtectedRoute>
      }
    />

    {/* Employee section */}
    <Route
      path="/employee/*"
      element={
        <ProtectedRoute>
          <EmpTot />
        </ProtectedRoute>
      }
    />

    {/* Default redirect */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

// 🚀 Main App component
function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;  
