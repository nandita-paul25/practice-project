import React, { useState, useEffect } from 'react';
import {
  Settings,
  ShieldCheck,
  Globe,
  Bell,
  Save,
  CheckCircle,
  RotateCcw
} from 'lucide-react';
import './AdminSettings.css';

const DEFAULT_SETTINGS = {
  siteName: 'Zillow Real Estate Portal',
  contactEmail: 'admin@realestateplatform.com',
  currency: 'USD ($)',
  autoApproveListings: true,
  requireAgentLicense: true,
  announcementActive: true,
  announcementText: '🔥 Welcome to Zillow Portal! Discover your dream home or list your property with Premier Agents.'
};

function AdminSettings() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [successMsg, setSuccessMsg] = useState('');

  // Load saved settings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('zillow_platform_settings');
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to parse saved settings:', err);
      }
    }
  }, []);

  const handleSave = (e) => {
    if (e) e.preventDefault();
    localStorage.setItem('zillow_platform_settings', JSON.stringify(settings));
    setSuccessMsg('Platform settings updated successfully! Preferences saved to local system storage.');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
    localStorage.setItem('zillow_platform_settings', JSON.stringify(DEFAULT_SETTINGS));
    setSuccessMsg('Settings reset to default factory configuration.');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="admin-settings-page">
      {/* Header */}
      <div className="settings-header-bar">
        <div>
          <h2 className="page-title">System Settings</h2>
          <p className="page-subtitle">Configure core platform identity, security policies, and announcement banner.</p>
        </div>
        <div className="d-flex gap-2">
          <button type="button" className="btn-outline-custom" onClick={handleReset} title="Reset to defaults">
            <RotateCcw size={16} />
            <span>Reset Defaults</span>
          </button>
          <button type="button" className="btn-save-settings" onClick={handleSave}>
            <Save size={18} />
            <span>Save Settings</span>
          </button>
        </div>
      </div>

      {/* Success Feedback Alert */}
      {successMsg && (
        <div className="alert-success-banner">
          <CheckCircle size={18} />
          <span>{successMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="settings-form-grid">
        {/* General Portal Settings */}
        <div className="settings-card">
          <div className="card-title-row">
            <Globe size={20} className="text-primary" />
            <div>
              <h3>General Configuration</h3>
              <p>Platform identity and regional formatting</p>
            </div>
          </div>

          <div className="settings-fields-body">
            <div className="field-group">
              <label>Portal Platform Name</label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                required
              />
            </div>

            <div className="field-group">
              <label>Admin Support Email</label>
              <input
                type="email"
                value={settings.contactEmail}
                onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                required
              />
            </div>

            <div className="field-group">
              <label>Default Currency Symbol</label>
              <select
                value={settings.currency}
                onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
              >
                <option value="USD ($)">USD ($)</option>
                <option value="EUR (€)">EUR (€)</option>
                <option value="GBP (£)">GBP (£)</option>
                <option value="INR (₹)">INR (₹)</option>
                <option value="CAD ($)">CAD ($)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Listing & Security Policies */}
        <div className="settings-card">
          <div className="card-title-row">
            <ShieldCheck size={20} className="text-primary" />
            <div>
              <h3>Listing & Agent Security</h3>
              <p>Security rules and agent verification policies</p>
            </div>
          </div>

          <div className="settings-fields-body">
            <div className="toggle-switch-row">
              <div>
                <strong>Auto-Approve Agent Listings</strong>
                <p>When enabled, agent-submitted listings go live immediately without admin review.</p>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={settings.autoApproveListings}
                  onChange={(e) => setSettings({ ...settings, autoApproveListings: e.target.checked })}
                />
                <span className="slider round"></span>
              </label>
            </div>

            <div className="toggle-switch-row">
              <div>
                <strong>Mandatory License Verification</strong>
                <p>Require state real estate license documentation for Premier Agent badge.</p>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={settings.requireAgentLicense}
                  onChange={(e) => setSettings({ ...settings, requireAgentLicense: e.target.checked })}
                />
                <span className="slider round"></span>
              </label>
            </div>
          </div>
        </div>

        {/* Announcement Banner (Full Width) */}
        <div className="settings-card grid-span-full">
          <div className="card-title-row">
            <Bell size={20} className="text-primary" />
            <div>
              <h3>Site Announcement Banner</h3>
              <p>Broadcast site-wide announcement bar to all home buyers and visitors</p>
            </div>
          </div>

          <div className="settings-fields-body">
            <div className="toggle-switch-row">
              <div>
                <strong>Enable Announcement Banner</strong>
                <p>Show top alert banner across portal pages.</p>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={settings.announcementActive}
                  onChange={(e) => setSettings({ ...settings, announcementActive: e.target.checked })}
                />
                <span className="slider round"></span>
              </label>
            </div>

            <div className="field-group">
              <label>Announcement Text Content</label>
              <input
                type="text"
                value={settings.announcementText}
                onChange={(e) => setSettings({ ...settings, announcementText: e.target.value })}
                disabled={!settings.announcementActive}
                placeholder="Enter announcement text to display on header..."
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AdminSettings;
