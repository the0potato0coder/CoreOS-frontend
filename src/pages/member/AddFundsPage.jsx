// src/pages/member/AddFundsPage.jsx
import React, { useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate }from 'react-router-dom';

function AddFundsPage() {
  const { user } = useAuth();
  const [amount, setAmount] = useState(50);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    const paymentRequest = {
      userId: user.id,
      amount: Number(amount)
    };

    try {
      await api.post('/members/payments', paymentRequest);
      setMessage(`Successfully added $${amount} to your account.`);
      // Ideally, update user in AuthContext here
      navigate('/member/dashboard');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Payment failed.';
      setError(`Error: ${errorMsg}`);
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Add Dummy Funds</h2>
      <p>This is a dummy payment system. Add "tokens" to your account to purchase memberships.</p>
      
      <form onSubmit={handleSubmit}>
        <div>
          <label>Amount:</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="1"
            required
          />
        </div>
        {message && <p style={{ color: 'green' }}>{message}</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit">Add Funds</button>
      </form>
    </div>
  );
}

export default AddFundsPage;