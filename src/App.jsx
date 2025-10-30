// src/App.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';

// Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import RoleBasedRoute from './components/RoleBasedRoute';

// Public Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Shared Pages
import HomePage from './pages/HomePage';

// Dashboards
import MemberDashboard from './pages/dashboards/MemberDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';
import StaffDashboard from './pages/dashboards/StaffDashboard';

import ViewClassesPage from './pages/member/ViewClassesPage';
import ViewPlansPage from './pages/member/ViewPlansPage';
import AddFundsPage from './pages/member/AddFundsPage';

import ManagePlansPage from './pages/admin/ManagePlansPage';
import ManageUsersPage from './pages/admin/ManageUsersPage';
import ManageClassesPage from './pages/admin/ManageClassesPage';

import './App.css';

function App() {
  const { token } = useAuth();

  return (
    <>
      <Navbar />
      <div className="container mx-auto" id="main-content" style={{ padding: '1rem' }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes (All Logged-in Users) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<HomePage />} />
            
            {/* Member Routes */}
            <Route path="/member/dashboard" element={<MemberDashboard />} />
            <Route path="/member/classes" element={<ViewClassesPage />} /> {/* ADDED */}
            <Route path="/member/plans" element={<ViewPlansPage />} />     {/* ADDED */}
            <Route path="/member/add-funds" element={<AddFundsPage />} />  {/* ADDED */}

          </Route>

          {/* Role-Specific Protected Routes */}
          <Route element={<RoleBasedRoute allowedRole="ADMIN" />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            {/* We will add more admin routes here, e.g., /admin/manage-plans */}
            <Route path="/admin/manage-plans" element={<ManagePlansPage />} />   {/* ADDED */}
            <Route path="/admin/manage-users" element={<ManageUsersPage />} />   {/* ADDED */}
            <Route path="/admin/manage-classes" element={<ManageClassesPage />} /> {/* ADDED */}
          </Route>

          <Route element={<RoleBasedRoute allowedRole="STAFF" />}>
            <Route path="/staff/dashboard" element={<StaffDashboard />} />
            {/* We will add more staff routes here, e.g., /staff/manage-classes */}
            <Route path="/staff/manage-classes" element={<ManageClassesPage />} /> {/* ADDED (shared) */}
          </Route>

          {/* 404 Not Found or Redirect */}
          <Route path="*" element={token ? <Navigate to="/" /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </>
  );
}

export default App;