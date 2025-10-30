// src/pages/dashboards/StaffDashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

function StaffDashboard() {
  const { user } = useAuth();
  
  return (
    <div>
      <h1>Staff Dashboard</h1>
      <p>Welcome, {user?.firstName}! You can manage your classes here.</p>
      
      <div style={{ marginTop: '2rem' }}>
        <Link to="/staff/manage-classes">
          <button>Create a New Class</button>
        </Link>
        {/* We could also add a list of classes taught by this staff member */}
      </div>
    </div>
  );
}

export default StaffDashboard;