// src/components/member/PlanList.jsx
import React, { useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

function PlanList({ plans }) {
  const { user } = useAuth();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubscribe = async (planId) => {
    setMessage('');
    setError('');
    
    // DTO requires userId and planId
    const subscriptionRequest = {
      userId: user.id,
      planId: planId
    };

    try {
      await api.post('/members/subscribe', subscriptionRequest);
      setMessage('Subscription successful! You may need to refresh to see updates.');
      // Ideally, we'd update the AuthContext user here
      navigate('/member/dashboard'); // Go back to dashboard
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Subscription failed.';
      setError(`Error: ${errorMsg}`);
      console.error(err);
    }
  };

  if (plans.length === 0) {
    return <p>No membership plans are currently available.</p>;
  }

  return (
    <div>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        {plans.map(plan => (
          <div key={plan.id} style={{ border: '1px solid black', padding: '1rem' }}>
            <h3>{plan.name}</h3>
            <p>{plan.description}</p>
            <p>Features: {plan.features}</p>
            <h4>Price: ${plan.price.toFixed(2)}</h4>
            <p>Duration: {plan.durationInDays} days</p>
            <button onClick={() => handleSubscribe(plan.id)}>Subscribe Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlanList;