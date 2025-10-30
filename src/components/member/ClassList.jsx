// src/components/member/ClassList.jsx
import React, { useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

function ClassList({ classes }) {
  const { user } = useAuth();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleBookClass = async (classId) => {
    // ... (same handleBookClass logic as before) ...
    setMessage('');
    setError('');
    const bookingRequest = { userId: user.id, classId: classId };
    try {
      await api.post('/members/book-class', bookingRequest);
      setMessage(`Successfully booked class ${classId}!`);
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Booking failed.';
      setError(`Error: ${errorMsg}`);
    }
  };

  if (classes.length === 0) {
    return <p>No classes are currently available.</p>;
  }

  return (
    <div>
      {message && <p className="text-green-600 mb-4">{message}</p>}
      {error && <p className="text-red-600 mb-4">{error}</p>}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map(cls => (
          <div key={cls.id} className="bg-white shadow-lg rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-indigo-700">{cls.name}</h3>
              <p className="text-gray-600">
                Trainer: {cls.trainer ? `${cls.trainer.firstName} ${cls.trainer.lastName}` : 'N/A'}
              </p>
              <div className="my-4 space-y-1 text-sm">
                <p><strong>When:</strong> {new Date(cls.schedule).toLocaleString()}</p>
                <p><strong>Duration:</strong> {cls.durationInMinutes} minutes</p>
                <p><strong>Capacity:</strong> {cls.capacity}</p>
              </div>
            </div>
            <button 
              onClick={() => handleBookClass(cls.id)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition w-full"
            >
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ClassList;