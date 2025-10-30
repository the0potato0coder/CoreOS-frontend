// src/components/admin/CreatePlanForm.jsx
import React, { useState } from 'react';
import api from '../../services/api';

// DTO: { name, description, features, price, durationInDays }
const initialState = {
  name: '',
  description: '',
  features: '',
  price: 50,
  durationInDays: 30,
};

function CreatePlanForm({ onPlanCreated }) {
  const [formData, setFormData] = useState(initialState);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    
    const planData = {
      ...formData,
      price: Number(formData.price),
      durationInDays: Number(formData.durationInDays)
    };

    try {
      await api.post('/admin/membership-plans', planData);
      setMessage(`Successfully created plan: ${planData.name}`);
      setFormData(initialState); // Reset form
      if (onPlanCreated) onPlanCreated(); // Refresh the list
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Creation failed.';
      setError(`Error: ${errorMsg}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '1rem' }}>
      <h3>Create New Plan</h3>
      <input name="name" placeholder="Plan Name" value={formData.name} onChange={handleChange} required />
      <input name="description" placeholder="Description" value={formData.description} onChange={handleChange} required />
      <input name="features" placeholder="Features (comma-separated)" value={formData.features} onChange={handleChange} required />
      <input name="price" type="number" placeholder="Price" value={formData.price} onChange={handleChange} required />
      <input name="durationInDays" type="number" placeholder="Duration (days)" value={formData.durationInDays} onChange={handleChange} required />
      
      <button type="submit">Create Plan</button>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}

export default CreatePlanForm;