import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './AuthForm.css';

const Login = ({ onAuth }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('/api/auth/login', {
        email: formData.email,
        password: formData.password
      });

      if (response.data) {
        onAuth();
        // Redirect will happen automatically via App.js
      }
    } catch (error) {
      if (error.response) {
        const errorData = error.response.data;
        if (errorData.errors && Array.isArray(errorData.errors)) {
          const validationErrors = {};
          errorData.errors.forEach(err => {
            validationErrors[err.param] = err.msg;
          });
          setErrors(validationErrors);
        } else {
          setServerError(errorData.error || 'Login failed. Please check your credentials.');
        }
      } else {
        setServerError('Network error. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-shell">
        <div className="auth-card">
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Login to access your secure dashboard.</p>

          {serverError && (
            <div className="error-message server-error">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'input-error' : ''}
                placeholder="you@example.com"
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className={`password-input ${errors.password ? 'input-error' : ''}`}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  style={{ flex: 1, border: 'none', outline: 'none' }}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(prev => !prev)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && <span className="error-text">{errors.password}</span>}
              <p className="hint">Tokens are stored in httpOnly cookies for safety.</p>
            </div>

            <div className="secondary-action">
              <span>New here?</span>
              <Link to="/signup" className="auth-link">Create account</Link>
            </div>

            <button
              type="submit"
              className="auth-button"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login securely'}
            </button>
          </form>
        </div>

        <div className="info-card">
          <h3>Why we keep you safe</h3>
          <ul className="info-list">
            <li><span className="info-icon">✓</span> Hashed passwords with bcrypt</li>
            <li><span className="info-icon">✓</span> JWT stored in httpOnly cookies</li>
            <li><span className="info-icon">✓</span> Input validation & server errors surfaced</li>
            <li><span className="info-icon">✓</span> Protected routes with middleware</li>
          </ul>
          <p className="hint">If you are on a shared device, log out after each session.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;

