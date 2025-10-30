// src/components/shared/CreateClassForm.jsx
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

// DTO: { name, trainerId, schedule, durationInMinutes, capacity }
const initialState = {
  name: '',
  trainerId: '',
  schedule: '',
  durationInMinutes: 60,
  capacity: 20,
};

function CreateClassForm() {
  const { user } = useAuth();
  const [formData, setFormData] = useState(initialState);
  const [staffList, setStaffList] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Admins need to select a trainer, so we fetch all users.
  // In a real app, we'd have a specific `/api/users/staff` endpoint.
  // For now, we'll just demonstrate the logic.
  // A staff member creating a class would just be assigned their own ID.
  useEffect(() => {
    if (user.role === 'ADMIN') {
      // This is a placeholder. The backend doesn't provide a
      // `/api/users/all` that returns full user objects,
      // so we'll just mock it. A real implementation would fetch staff.
      // setStaffList([ { id: 1, firstName: "Mock", lastName: "Staff" } ]);
      
      // For now, admin will have to know the Staff ID.
      // If user is staff, just set their ID
    } else if (user.role === 'STAFF') {
      setFormData(prev => ({ ...prev, trainerId: user.id }));
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    const classData = {
      ...formData,
      trainerId: Number(formData.trainerId),
      durationInMinutes: Number(formData.durationInMinutes),
      capacity: Number(formData.capacity),
      schedule: new Date(formData.schedule).toISOString(), // Format for backend
    };

    try {
      await api.post('/admin/gym-classes', classData);
      setMessage(`Successfully created class: ${classData.name}`);
      setFormData(initialState); // Reset form
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Creation failed.';
      setError(`Error: ${errorMsg}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '1rem' }}>
      <h3>Create New Gym Class</h3>
      
      <input name="name" placeholder="Class Name" value={formData.name} onChange={handleChange} required />
      
      {/* Trainer ID Input */}
      {user.role === 'ADMIN' ? (
        <input name="trainerId" type="number" placeholder="Trainer (Staff) ID" value={formData.trainerId} onChange={handleChange} required />
        // A dropdown (<select>) populated from `staffList` would be better here
      ) : (
        <input name="trainerId" type="text" value={`Trainer: ${user.firstName} (You)`} disabled />
      )}
      
      <div>
        <label>Schedule:</label>
        <input name="schedule" type="datetime-local" value={formData.schedule} onChange={handleChange} required />
      </div>
      
      <input name="durationInMinutes" type="number" placeholder="Duration (minutes)" value={formData.durationInMinutes} onChange={handleChange} required />
      <input name="capacity" type="number" placeholder="Capacity" value={formData.capacity} onChange={handleChange} required />

      <button type="submit">Create Class</button>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}

export default CreateClassForm;