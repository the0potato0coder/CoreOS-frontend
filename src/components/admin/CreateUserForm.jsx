// src/components/admin/CreateUserForm.jsx
import React, { useState } from 'react';
import api from '../../services/api';

// DTO: { firstName, lastName, email, password, dateOfBirth }
const initialState = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  dateOfBirth: '',
  role: 'STAFF', // Default to creating STAFF
};

function CreateUserForm() {
  const [formData, setFormData] = useState(initialState);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    const { role, ...userData } = formData;
    const endpoint = role === 'ADMIN' ? '/auth/register/admin' : '/auth/register/staff';

    try {
      await api.post(endpoint, userData);
      setMessage(`Successfully registered new ${role}: ${userData.email}`);
      setFormData(initialState); // Reset form
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Registration failed.';
      setError(`Error: ${errorMsg}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '1rem' }}>
      <h3>Register New User</h3>
      
      <div>
        <label>Role:</label>
        <select name="role" value={formData.role} onChange={handleChange}>
          <option value="STAFF">Staff</option>
          <option value="ADMIN">Admin</option>
        </select>
      </div>
      
      <input name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
      <input name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
      <input name="password" type="password" placeholder="Temporary Password" value={formData.password} onChange={handleChange} required />
      <div>
        <label>Date of Birth:</label>
        <input name="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={handleChange} required />
      </div>

      <button type="submit">Create User</button>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}

export default CreateUserForm;