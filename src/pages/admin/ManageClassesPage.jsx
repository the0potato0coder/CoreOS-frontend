// src/pages/admin/ManageClassesPage.jsx
import React from 'react';
import CreateClassForm from '../../components/shared/CreateClassForm';
// Note: We could also add a list of existing classes here, similar to the plans page.
// For brevity, we'll just include the creation form for now.

function ManageClassesPage() {
  return (
    <div>
      <h2>Manage Gym Classes</h2>
      <CreateClassForm />
    </div>
  );
}

export default ManageClassesPage;