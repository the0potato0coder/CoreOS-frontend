// src/pages/member/ViewPlansPage.jsx
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import PlanList from '../../components/member/PlanList';

function ViewPlansPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/membership-plans')
      .then(res => {
        setPlans(res.data);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to load plans.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Membership Plans</h2>
      {loading && <p>Loading plans...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && <PlanList plans={plans} />}
    </div>
  );
}

export default ViewPlansPage;