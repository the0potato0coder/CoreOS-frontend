// src/pages/dashboards/AdminDashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Welcome, {user?.firstName}! You have full administrative access.</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
        <h3>Management Panels</h3>
        <Link to="/admin/manage-plans">
          <button style={{ width: '200px' }}>Manage Membership Plans</button>
        </Link>
        <Link to="/admin/manage-classes">
          <button style={{ width: '200px' }}>Manage Gym Classes</button>
        </Link>
        <Link to="/admin/manage-users">
          <button style={{ width: '200px' }}>Manage Users (Register Staff/Admin)</button>
        </Link>
      </div>
    </div>
  );
}

export default AdminDashboard;