import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Lock, Eye, EyeOff, CheckCircle2, Building2, ArrowLeft } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './ResetPassword.css';

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API_ENDPOINTS.AUTH.RESET_PASSWORD(token), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to reset password. Link may be expired.');
      }

      setIsSuccess(true);

      // Save token if provided
      if (data.token) {
        localStorage.setItem('zillow_token', data.token);
      }

      setTimeout(() => {
        navigate('/');
        window.location.reload();
      }, 2500);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reset-pwd-container">
      <div className="reset-pwd-card">
        <Link to="/" className="reset-back-link">
          <ArrowLeft size={16} /> Back to Zillow
        </Link>

        <div className="text-center mb-4">
          <div className="reset-logo-icon mb-3">
            <Building2 size={28} className="text-primary" />
          </div>
          <h2 className="fw-bold text-dark mb-1">Set New Password</h2>
          <p className="text-muted small">
            Please enter and confirm your new secure password.
          </p>
        </div>

        {error && (
          <div className="alert alert-danger py-2 px-3 small rounded-3 mb-3">
            {error}
          </div>
        )}

        {isSuccess ? (
          <div className="text-center py-4">
            <CheckCircle2 size={48} className="text-success mb-3" />
            <h4 className="fw-bold text-dark mb-2">Password Reset Successful!</h4>
            <p className="text-muted small mb-3">
              Your password has been updated. Redirecting to Zillow home page...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="reset-form">
            <div className="mb-3">
              <label className="form-label fw-semibold small text-dark">New Password</label>
              <div className="reset-input-wrapper">
                <Lock size={18} className="reset-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control reset-control"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="reset-pwd-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex="-1"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold small text-dark">Confirm New Password</label>
              <div className="reset-input-wrapper">
                <Lock size={18} className="reset-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control reset-control"
                  placeholder="Re-enter new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="reset-submit-btn w-100" disabled={loading}>
              {loading ? 'Updating Password...' : 'Save New Password'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ResetPassword;
