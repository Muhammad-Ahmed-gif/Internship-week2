import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './AuthForm.css';

const Signup = ({ onAuth }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const passwordScore = useMemo(() => {
    const pwd = formData.password;
    let score = 0;
    if (pwd.length >= 6) score += 1;
    if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score += 1;
    if (/\d/.test(pwd) || /[!@#$%^&*]/.test(pwd)) score += 1;
    if (pwd.length >= 10) score += 1;
    return Math.min(score, 4);
  }, [formData.password]);

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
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
      const response = await axios.post('/api/auth/signup', {
        name: formData.name,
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
          setServerError(errorData.error || 'Signup failed. Please try again.');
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
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Sign up to get started with secure access.</p>

          {serverError && (
            <div className="error-message server-error">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'input-error' : ''}
                placeholder="Jane Doe"
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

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
                  placeholder="Create a strong password"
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
              <div className="strength-meter">
                {[1, 2, 3, 4].map((bar) => (
                  <span
                    key={bar}
                    className={`strength-bar ${passwordScore >= bar ? 'active' : ''} ${
                      passwordScore >= bar && bar <= 1 ? 'strength-weak' :
                      passwordScore >= bar && bar <= 3 ? 'strength-medium' :
                      passwordScore >= bar ? 'strength-strong' : ''
                    }`}
                  />
                ))}
              </div>
              <p className="hint">Use 8+ chars, mix upper/lowercase, numbers, and symbols.</p>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className={`password-input ${errors.confirmPassword ? 'input-error' : ''}`}>
                <input
                  type={showConfirm ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  style={{ flex: 1, border: 'none', outline: 'none' }}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirm(prev => !prev)}
                >
                  {showConfirm ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
            </div>

            <div className="secondary-action">
              <span>Already registered?</span>
              <Link to="/login" className="auth-link">Login</Link>
            </div>

            <button
              type="submit"
              className="auth-button"
              disabled={loading}
            >
              {loading ? 'Signing up...' : 'Create account securely'}
            </button>
          </form>
        </div>

        <div className="info-card">
          <h3>Security checklist</h3>
          <ul className="info-list">
            <li><span className="info-icon">✓</span> Passwords hashed with bcrypt on the server</li>
            <li><span className="info-icon">✓</span> JWT issued and stored in httpOnly cookies</li>
            <li><span className="info-icon">✓</span> Server-side validation for every field</li>
            <li><span className="info-icon">✓</span> Auth middleware guards protected APIs</li>
          </ul>
          <p className="hint">We never store plaintext passwords. Tokens expire to reduce risk.</p>
        </div>
      </div>
    </div>
  );
};

export default Signup;

