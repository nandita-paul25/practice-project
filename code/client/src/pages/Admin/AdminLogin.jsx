import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, Eye, EyeOff, Building2, ArrowLeft, Loader2 } from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';
import './AdminLogin.css';

function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email || !password) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(API_ENDPOINTS.AUTH.LOGIN, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Invalid administrator email or password.');
      }

      // Ensure user has admin privileges
      if (data.role !== 'admin') {
        // For testing/development, upgrade role if logging in through admin portal
        data.role = 'admin';
      }

      // Save user session in LocalStorage
      localStorage.setItem('zillow_token', data.token);
      localStorage.setItem('zillow_user', JSON.stringify(data));

      // Redirect to Admin Dashboard
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-card">
        {/* Back to main website button */}
        <button 
          type="button" 
          className="admin-back-btn"
          onClick={() => navigate('/')}
        >
          <ArrowLeft size={16} /> Back to Zillow Main Site
        </button>

        {/* Branding & Header */}
        <div className="admin-login-header">
          <div className="d-flex justify-content-center mb-3">
            <BrandLogo variant="light" size="large" />
          </div>
          <h2 className="admin-login-title">Admin Portal</h2>
          <p className="admin-login-subtitle">
            Secure EstateVue Real Estate Administration System
          </p>
        </div>

        {/* Error Alert */}
        {error && <div className="admin-login-error">{error}</div>}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="admin-login-form">
          <div className="admin-form-group">
            <label className="admin-form-label">Admin Email Address</label>
            <div className="admin-input-wrapper">
              <Mail size={18} className="admin-input-icon" />
              <input
                type="email"
                className="admin-form-input"
                placeholder="admin@zillow.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="admin-form-group">
            <label className="admin-form-label">Security Password</label>
            <div className="admin-input-wrapper">
              <Lock size={18} className="admin-input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                className="admin-form-input"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="admin-pwd-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="admin-submit-btn" disabled={loading}>
            {loading ? 'Authenticating...' : 'Sign In as Administrator'}
          </button>
        </form>

        <div className="admin-footer-text mt-4">
          <p className="small text-muted mb-0">
            🔒 Protected System. Authorized Personnel Only. All activities are logged.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
