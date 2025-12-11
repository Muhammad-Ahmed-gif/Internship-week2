import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = ({ user }) => {
  const [protectedData, setProtectedData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProtectedData();
  }, []);

  const fetchProtectedData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/protected/dashboard');
      setProtectedData(response.data);
      setError('');
    } catch (err) {
      if (err.response && err.response.status === 401) {
        setError('Session expired. Please login again.');
      } else {
        setError('Failed to load dashboard data.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1 className="dashboard-title">Dashboard</h1>
        
        {loading ? (
          <div className="loading-spinner-small"></div>
        ) : error ? (
          <div className="error-message">{error}</div>
        ) : (
          <>
            <div className="welcome-section">
              <h2>Welcome, {user.name}!</h2>
              <p className="user-email">{user.email}</p>
              <p className="hint">Your session is protected with a JWT stored in an httpOnly cookie.</p>
            </div>

            {protectedData && (
              <div className="info-section">
                <div className="info-card">
                  <h3>Protected Route Data</h3>
                  <p>This data is only accessible to authenticated users.</p>
                  <div className="user-info">
                    <p><strong>User ID:</strong> {protectedData.user.id}</p>
                    <p><strong>Name:</strong> {protectedData.user.name}</p>
                    <p><strong>Email:</strong> {protectedData.user.email}</p>
                  </div>
                </div>
                <div className="info-card secondary">
                  <h3>Session Health</h3>
                  <p>JWT expires after server-configured duration to reduce risk.</p>
                  <ul className="info-list">
                    <li><span className="info-icon">✓</span> Token verified on each protected request</li>
                    <li><span className="info-icon">✓</span> Token revoked on logout (cookie cleared)</li>
                    <li><span className="info-icon">✓</span> Minimal data stored client-side</li>
                  </ul>
                </div>
              </div>
            )}

            <div className="security-info">
              <h3>🔒 Security Features</h3>
              <ul>
                <li>✓ Passwords are hashed using bcrypt</li>
                <li>✓ JWT tokens stored in httpOnly cookies</li>
                <li>✓ Protected routes require authentication</li>
                <li>✓ Token-based session management</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

