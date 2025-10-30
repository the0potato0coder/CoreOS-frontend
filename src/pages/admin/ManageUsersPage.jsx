// src/pages/admin/ManageUsersPage.jsx
import React from 'react';
import CreateUserForm from '../../components/admin/CreateUserForm';

function ManageUsersPage() {
  return (
    <div>
      <h2>Manage Users</h2>
      <p>Use this form to register new administrators or staff members.</p>
      <CreateUserForm />
    </div>
  );
}

export default ManageUsersPage;