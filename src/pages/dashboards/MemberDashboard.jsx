// src/pages/dashboards/MemberDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import api from '../../services/api';

// A re-usable Card component
const Card = ({ children, className = '' }) => (
  <div className={`bg-black shadow-lg rounded-xl p-6 ${className}`}>
    {children}
  </div>
);

// A re-usable Button component
const Button = ({ children, onClick, className = '' }) => (
  <button
    onClick={onClick}
    className={`bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition w-full ${className}`}
  >
    {children}
  </button>
);

function MemberDashboard() {
  const { user, setUser } = useAuth(); // We'll need setUser to refresh data
  const [message, setMessage] = useState('');
  const [attendance, setAttendance] = useState([]);
  const [loadingAtt, setLoadingAtt] = useState(false);

  // Function to fetch all user data
  const refreshUserData = () => {
    api.get('/users/me')
      .then(res => setUser(res.data))
      .catch(err => console.error("Could not refresh user data", err));
  };
  
  // Function to fetch attendance
  const getAttendance = () => {
    if (!user) return;
    setLoadingAtt(true);
    api.get(`/attendance/${user.id}`)
      .then(res => setAttendance(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoadingAtt(false));
  };

  useEffect(() => {
    getAttendance();
  }, [user]);

  const handleCheckIn = async () => {
    setMessage('');
    try {
      const response = await api.post('/attendance/check-in');
      setMessage(`Check-in successful at ${new Date(response.data.checkInTime).toLocaleTimeString()}`);
      getAttendance(); // Refresh attendance list
    } catch (err) {
      const msg = err.response?.data?.message || 'Check-in failed.';
      setMessage(msg);
    }
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-white-900 mb-6">
        Welcome, {user.firstName}!
      </h1>
      
      {message && (
        <div className={`p-4 rounded-md mb-4 ${message.includes('successful') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Column 1: Profile & Actions */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <h3 className="text-xl font-semibold mb-4">Your Profile</h3>
            <div className="space-y-2">
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Tokens:</strong> <span className="font-bold text-green-600">${user.dummyTokens.toFixed(2)}</span></p>
              <p>
                <strong>Subscription:</strong> 
                {user.subscription && user.subscription.active 
                  ? ` Active until ${user.subscription.endDate}` 
                  : ' None'}
              </p>
              <button onClick={refreshUserData} className="text-sm text-indigo-600 hover:underline">Refresh Data</button>
            </div>
          </Card>
          
          <Card>
            <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button onClick={handleCheckIn}>Mark Today's Attendance</Button>
              <Link to="/member/add-funds"><Button>Add Funds (Tokens)</Button></Link>
            </div>
          </Card>
        </div>

        {/* Column 2: Navigation */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <h3 className="text-xl font-semibold mb-4">Explore</h3>
            <div className="space-y-3">
              <Link to="/member/classes"><Button>Book a Class</Button></Link>
              <Link to="/member/plans"><Button>View Membership Plans</Button></Link>
            </div>
          </Card>
        </div>

        {/* Column 3: Attendance */}
        <div className="lg:col-span-1">
          <Card>
            <h3 className="text-xl font-semibold mb-4">Attendance History</h3>
            {loadingAtt && <p>Loading attendance...</p>}
            <ul className="h-64 overflow-y-auto divide-y divide-gray-200">
              {attendance.length > 0 ? (
                attendance.map(record => (
                  <li key={record.id} className="py-2">
                    {new Date(record.checkInTime).toLocaleString()}
                  </li>
                ))
              ) : (
                <li className="py-2 text-gray-500">No attendance records found.</li>
              )}
            </ul>
          </Card>
        </div>

      </div>
    </div>
  );
}

export default MemberDashboard;