import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard({ setLoggedIn }) {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://klicks-backend.onrender.com/api/auth/dashboard', {
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => setEmail(data.email));
  }, []);

  const handleLogout = async () => {
    await fetch('https://klicks-backend.onrender.com/api/auth/logout', {
      method: 'POST',
      credentials: 'include'
    });
    setLoggedIn(false);
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <h2>Welcome, {email}</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;