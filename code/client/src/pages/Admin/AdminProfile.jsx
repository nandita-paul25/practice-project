import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, Briefcase, Lock, Eye, EyeOff, ShieldCheck, Save, CheckCircle2 } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './AdminProfile.css';

function AdminProfile() {
  const [storedUser, setStoredUser] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    licenseNumber: '',
    password: ''
  });

  useEffect(() => {
    const userJson = localStorage.getItem('zillow_user');
    if (userJson) {
      const parsed = JSON.parse(userJson);
      setStoredUser(parsed);
      setFormData({
        name: parsed.name || '',
        email: parsed.email || '',
        phone: parsed.phone || '',
        licenseNumber: parsed.licenseNumber || '',
        password: ''
      });
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
    if (successMsg) setSuccessMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMsg('');

    try {
      const targetId = storedUser?._id && storedUser._id.length === 24 ? storedUser._id : 'me';

      const response = await fetch(API_ENDPOINTS.AUTH.UPDATE_USER(targetId), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          // Send email so backend can look up existing user if targetId is fallback
          email: formData.email || storedUser?.email
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update profile.');
      }

      // Update LocalStorage with the exact updated user returned from MongoDB
      const updatedSession = { ...storedUser, ...data };
      localStorage.setItem('zillow_user', JSON.stringify(updatedSession));
      setStoredUser(updatedSession);

      setSuccessMsg('Profile updated successfully!');
      setFormData((prev) => ({ ...prev, password: '' }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="admin-profile-page">
      {/* Header Banner */}
      <div className="profile-welcome-card">
        <div className="profile-header-flex">
          <div className="profile-avatar-large">
            {getInitials(formData.name || formData.email)}
          </div>
          <div>
            <h2 className="profile-user-name">{storedUser?.name || 'User Profile'}</h2>
            <p className="profile-user-email">{storedUser?.email}</p>
            <div className="profile-role-badge">
              <ShieldCheck size={14} />
              <span>{storedUser?.role ? storedUser.role.toUpperCase() : 'USER'} PORTAL</span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Form Card */}
      <div className="profile-form-card">
        <h3 className="card-title mb-1">Account & Security Settings</h3>
        <p className="card-subtitle mb-4">Update your contact details, agent licensing, and security password.</p>

        {error && <div className="alert alert-danger py-2 px-3 small rounded-3 mb-3">{error}</div>}
        {successMsg && (
          <div className="alert alert-success py-2 px-3 small rounded-3 mb-3 d-flex align-items-center gap-2">
            <CheckCircle2 size={16} />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="profile-custom-form">
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-semibold small">Full Name</label>
              <div className="input-icon-wrapper">
                <User size={18} className="input-icon" />
                <input
                  type="text"
                  name="name"
                  className="form-control profile-input"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold small">Email Address</label>
              <div className="input-icon-wrapper">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  name="email"
                  className="form-control profile-input"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="admin@zillow.com"
                  required
                />
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold small">Phone Number</label>
              <div className="input-icon-wrapper">
                <Phone size={18} className="input-icon" />
                <input
                  type="tel"
                  name="phone"
                  className="form-control profile-input"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(555) 000-0000"
                />
              </div>
            </div>

            {storedUser?.role === 'agent' && (
              <div className="col-md-6">
                <label className="form-label fw-semibold small">License / BRE Number</label>
                <div className="input-icon-wrapper">
                  <Briefcase size={18} className="input-icon" />
                  <input
                    type="text"
                    name="licenseNumber"
                    className="form-control profile-input"
                    value={formData.licenseNumber}
                    onChange={handleChange}
                    placeholder="DRE# 0XXXXXXX"
                  />
                </div>
              </div>
            )}

            <div className="col-12 mt-4">
              <h5 className="fw-bold fs-6 mb-2">Change Password</h5>
              <p className="text-muted small mb-3">Leave blank if you do not want to update your current password.</p>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold small">New Security Password</label>
              <div className="input-icon-wrapper">
                <Lock size={18} className="input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  className="form-control profile-input"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••••••"
                />
                <button
                  type="button"
                  className="pwd-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex="-1"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-top d-flex justify-content-end">
            <button type="submit" className="btn-primary-save" disabled={loading}>
              <Save size={18} />
              <span>{loading ? 'Saving Changes...' : 'Save Profile Changes'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminProfile;
