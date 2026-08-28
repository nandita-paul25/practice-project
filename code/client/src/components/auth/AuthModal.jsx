import React, { useState } from 'react';
import { Modal, Form } from 'react-bootstrap';
import { User, Briefcase, Mail, Lock, Phone, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './AuthModal.css';

export const AuthModal = ({ isOpen, onClose }) => {
  const [activeRole, setActiveRole] = useState('buyer'); // 'buyer' | 'agent'
  const [isRegister, setIsRegister] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [resetUrl, setResetUrl] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    licenseNumber: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleForgotPasswordSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setResetUrl('');
    setLoading(true);

    try {
      const response = await fetch(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error processing request.');
      }

      setSuccessMsg(data.message);
      if (data.resetUrl) {
        setResetUrl(data.resetUrl);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async (customEmail, customName) => {
    setError('');
    setSuccessMsg('');
    setLoading(true);

    const googleEmail = customEmail || formData.email || `user.${Math.floor(100 + Math.random() * 900)}@gmail.com`;
    const googleName = customName || formData.name || googleEmail.split('@')[0];

    try {
      const response = await fetch(API_ENDPOINTS.AUTH.GOOGLE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: googleEmail,
          name: googleName,
          role: activeRole,
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80'
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Google Authentication failed.');
      }

      localStorage.setItem('zillow_token', data.token);
      localStorage.setItem('zillow_user', JSON.stringify(data));

      setSuccessMsg(`Signed in with Google successfully as ${data.name || data.email}!`);

      setTimeout(() => {
        onClose();
        window.location.reload();
      }, 1500);
    } catch (err) {
      setError(err.message || 'Google authentication error.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    const endpoint = isRegister ? API_ENDPOINTS.AUTH.REGISTER : API_ENDPOINTS.AUTH.LOGIN;

    const payload = isRegister 
      ? { 
          name: formData.name, 
          email: formData.email, 
          password: formData.password, 
          role: activeRole,
          phone: formData.phone,
          licenseNumber: formData.licenseNumber 
        }
      : { 
          email: formData.email, 
          password: formData.password 
        };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong. Please try again.');
      }

      // Save User session in localStorage
      localStorage.setItem('zillow_token', data.token);
      localStorage.setItem('zillow_user', JSON.stringify(data));

      const actionText = isRegister ? 'Account created' : 'Signed in';
      setSuccessMsg(`${actionText} successfully! Welcome, ${data.name || data.email}`);

      setTimeout(() => {
        onClose();
        window.location.reload(); // Refresh header state if needed
      }, 1500);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={isOpen} onHide={onClose} centered dialogClassName="auth-modal-dialog">
      <Modal.Body className="auth-modal-body p-4 p-md-5">
        <button type="button" className="auth-modal-close" onClick={onClose} aria-label="Close">
          &times;
        </button>

        {/* Header Title */}
        <div className="text-center mb-4">
          <h3 className="fw-extrabold text-dark mb-1">
            {isForgotPassword 
              ? 'Reset Your Password' 
              : isRegister 
                ? 'Create Your Zillow Account' 
                : 'Welcome to Zillow'}
          </h3>
          <p className="text-muted small">
            {isForgotPassword
              ? 'Enter your registered email address to generate a password reset link.'
              : activeRole === 'agent' 
                ? 'Access landlord tools, post properties & reach home buyers.' 
                : 'Sign in to save favorite homes, tour listings & get price alerts.'}
          </p>
        </div>

        {/* Role Switcher Tabs (Only if not Forgot Password) */}
        {!isForgotPassword && (
          <div className="role-switcher-container mb-4">
            <button
              type="button"
              className={`role-tab-btn ${activeRole === 'buyer' ? 'active' : ''}`}
              onClick={() => setActiveRole('buyer')}
            >
              <User size={18} className="role-icon" />
              <div className="role-text">
                <span className="role-title">Home Buyer / Renter</span>
                <span className="role-sub">Browse & Save</span>
              </div>
            </button>

            <button
              type="button"
              className={`role-tab-btn ${activeRole === 'agent' ? 'active' : ''}`}
              onClick={() => setActiveRole('agent')}
            >
              <Briefcase size={18} className="role-icon" />
              <div className="role-text">
                <span className="role-title">Real Estate Agent</span>
                <span className="role-sub">List & Manage</span>
              </div>
            </button>
          </div>
        )}

        {/* Role Active Badge Indicator */}
        {!isForgotPassword && (
          <div className={`role-badge-indicator mb-3 ${activeRole}`}>
            {activeRole === 'agent' ? (
              <>
                <ShieldCheck size={16} /> <span>Signing in to <strong>Premier Agent Portal</strong></span>
              </>
            ) : (
              <>
                <User size={16} /> <span>Signing in to <strong>Buyer & Renter Account</strong></span>
              </>
            )}
          </div>
        )}

        {/* Error / Success Alerts */}
        {error && (
          <div className="alert alert-danger py-2 px-3 small rounded-3 mb-3">
            {error}
          </div>
        )}
        {successMsg && (
          <div className="alert alert-success py-2 px-3 small rounded-3 mb-3">
            {successMsg}
          </div>
        )}

        {/* Local Dev Direct Reset Link Notification */}
        {resetUrl && (
          <div className="p-3 bg-light border rounded-3 mb-3 text-center">
            <div className="fw-bold text-dark mb-1 small">Local Development Test Link:</div>
            <a 
              href={resetUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-primary fw-bold text-break small"
              onClick={onClose}
            >
              Click Here To Reset Password
            </a>
          </div>
        )}

        {/* FORGOT PASSWORD FORM */}
        {isForgotPassword ? (
          <Form onSubmit={handleForgotPasswordSubmit} className="auth-custom-form">
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold small text-dark">Registered Email address</Form.Label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="enter your registered email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </Form.Group>

            <button type="submit" className="auth-submit-btn w-100 mt-2" disabled={loading}>
              {loading ? 'Sending Request...' : 'Generate Reset Link'}
            </button>

            <div className="text-center mt-3">
              <button
                type="button"
                className="btn btn-link p-0 text-decoration-none small text-secondary fw-semibold"
                onClick={() => { setIsForgotPassword(false); setError(''); setSuccessMsg(''); setResetUrl(''); }}
              >
                &larr; Back to Sign In
              </button>
            </div>
          </Form>
        ) : (
          /* AUTH FORM (SIGNIN / REGISTER) */
          <Form onSubmit={handleSubmit} className="auth-custom-form">
            {isRegister && (
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold small text-dark">Full Name</Form.Label>
                <div className="input-with-icon">
                  <User size={18} className="input-icon" />
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </Form.Group>
            )}

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold small text-dark">Email address</Form.Label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <Form.Control
                  type="email"
                  name="email"
                  placeholder={activeRole === 'agent' ? 'agent@realty.com' : 'your.email@domain.com'}
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </Form.Group>

            {isRegister && activeRole === 'agent' && (
              <>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold small text-dark">Phone Number</Form.Label>
                  <div className="input-with-icon">
                    <Phone size={18} className="input-icon" />
                    <Form.Control
                      type="tel"
                      name="phone"
                      placeholder="(555) 000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold small text-dark">License / BRE Number</Form.Label>
                  <div className="input-with-icon">
                    <Briefcase size={18} className="input-icon" />
                    <Form.Control
                      type="text"
                      name="licenseNumber"
                      placeholder="Auto-generated if left empty"
                      value={formData.licenseNumber}
                      onChange={handleChange}
                    />
                  </div>
                  <Form.Text className="text-muted" style={{ fontSize: '11px' }}>
                    Leave blank to auto-generate a unique DRE# License number.
                  </Form.Text>
                </Form.Group>
              </>
            )}

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold small text-dark">Password</Form.Label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <Form.Control
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex="-1"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </Form.Group>

            {!isRegister && (
              <div className="d-flex justify-content-end mb-3">
                <button 
                  type="button"
                  className="btn btn-link p-0 text-primary text-decoration-none small fw-semibold"
                  onClick={() => { setIsForgotPassword(true); setError(''); setSuccessMsg(''); }}
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button type="submit" className="auth-submit-btn w-100 mt-2" disabled={loading}>
              {loading ? (
                <span>Please wait...</span>
              ) : isRegister 
                ? (activeRole === 'agent' ? 'Register as Agent' : 'Create Account')
                : (activeRole === 'agent' ? 'Sign In as Agent' : 'Sign In')}
            </button>
          </Form>
        )}

        {/* Social Auth Divider */}
        <div className="auth-divider my-4">
          <span>OR</span>
        </div>

        {/* Google OAuth Button */}
        <button 
          type="button" 
          className="google-auth-btn w-100"
          onClick={() => handleGoogleSignIn()}
          disabled={loading}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
          </svg>
          {loading ? 'Authenticating with Google...' : 'Continue with Google'}
        </button>

        {/* Toggle Register vs Sign In */}
        <div className="text-center mt-4">
          <span className="text-muted small me-2">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}
          </span>
          <button
            type="button"
            className="auth-switch-link btn btn-link p-0 text-decoration-none fw-bold small text-primary"
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? 'Sign In' : 'New Account / Register'}
          </button>
        </div>
      </Modal.Body>
    </Modal>
  );
};

