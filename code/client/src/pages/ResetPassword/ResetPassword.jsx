import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Container, Card, Form, Alert } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { BrandLogo } from '../../components/common/BrandLogo';
import { Lock, Eye, EyeOff, CheckCircle2, ShieldAlert, ArrowLeft } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './ResetPassword.css';

export const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please verify your entries.');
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

      setSuccess(true);

      if (data.token) {
        localStorage.setItem('zillow_token', data.token);
      }

      setTimeout(() => {
        navigate('/buy');
      }, 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reset-password-page min-vh-100 d-flex flex-column bg-light">
      <Navbar />

      <Container className="flex-grow-1 d-flex align-items-center justify-content-center py-5">
        <Card className="reset-password-card border-0 shadow-lg p-4 p-md-5 rounded-4" style={{ maxWidth: '480px', width: '100%' }}>
          <div className="text-center mb-4">
            <div className="d-flex justify-content-center mb-3">
              <BrandLogo size="medium" />
            </div>
            <h3 className="fw-extrabold text-dark mb-2">Set New Password</h3>
            <p className="text-muted small">
              Please enter your new secure password below to complete your account recovery.
            </p>
          </div>

          {error && (
            <Alert variant="danger" className="d-flex align-items-center gap-2 small py-2 px-3 rounded-3 mb-3">
              <ShieldAlert size={18} className="flex-shrink-0" />
              <div>{error}</div>
            </Alert>
          )}

          {success ? (
            <div className="text-center py-4">
              <CheckCircle2 size={48} className="text-success mb-3" />
              <h5 className="fw-bold text-dark mb-2">Password Reset Successful!</h5>
              <p className="text-muted small mb-4">
                Your account password has been updated. Redirecting you to the home search portal...
              </p>
              <Link to="/buy" className="btn btn-primary btn-sm px-4 rounded-pill fw-bold">
                Go to Homes Portal Now &rarr;
              </Link>
            </div>
          ) : (
            <Form onSubmit={handleSubmit} className="reset-password-form">
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold small text-dark">New Password</Form.Label>
                <div className="input-with-icon position-relative">
                  <Lock size={18} className="input-icon" />
                  <Form.Control
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Minimum 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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

              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold small text-dark">Confirm New Password</Form.Label>
                <div className="input-with-icon position-relative">
                  <Lock size={18} className="input-icon" />
                  <Form.Control
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Re-enter password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </Form.Group>

              <button type="submit" className="auth-submit-btn w-100 py-3 fw-bold rounded-3" disabled={loading}>
                {loading ? 'Updating Password...' : 'Reset & Save Password'}
              </button>

              <div className="text-center mt-4">
                <Link to="/buy" className="text-decoration-none small text-secondary fw-semibold d-inline-flex align-items-center gap-1">
                  <ArrowLeft size={16} /> Return to EstateVue Homepage
                </Link>
              </div>
            </Form>
          )}
        </Card>
      </Container>

      <Footer />
    </div>
  );
};
