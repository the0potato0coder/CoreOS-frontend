// src/pages/admin/ManagePlansPage.jsx
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import PlanList from '../../components/member/PlanList'; // Re-using this component!
import CreatePlanForm from '../../components/admin/CreatePlanForm';

function ManagePlansPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPlans = () => {
    setLoading(true);
    api.get('/membership-plans')
      .then(res => setPlans(res.data))
      .catch(err => setError('Failed to load plans.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  return (
    <div>
      <h2>Manage Membership Plans</h2>
      <CreatePlanForm onPlanCreated={fetchPlans} /> {/* Pass refresh function */}
      <hr style={{ margin: '2rem 0' }} />
      <h3>Current Plans</h3>
      {loading && <p>Loading plans...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && <PlanList plans={plans} />}
    </div>
  );
}

export default ManagePlansPage;