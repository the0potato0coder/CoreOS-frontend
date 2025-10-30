// src/components/RoleBasedRoute.jsx
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate, Outlet } from 'react-router-dom';

function RoleBasedRoute({ allowedRole }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>; // Or a spinner component
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // The backend enum values are "ADMIN", "STAFF", "MEMBER"
  return user.role === allowedRole ? (
    <Outlet />
  ) : (
    <Navigate to="/" replace /> // Redirect to their own dashboard
  );
}

export default RoleBasedRoute;