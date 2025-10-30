// src/pages/member/ViewClassesPage.jsx
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import ClassList from '../../components/member/ClassList';

function ViewClassesPage() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/gym-classes')
      .then(res => {
        setClasses(res.data);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to load classes.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Available Gym Classes</h2>
      {loading && <p>Loading classes...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && <ClassList classes={classes} />}
    </div>
  );
}

export default ViewClassesPage;