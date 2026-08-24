import React, { useState } from 'react';
import {
  Settings,
  ShieldCheck,
  Globe,
  Bell,
  Database,
  Save,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import './AdminSettings.css';

function AdminSettings() {
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [settings, setSettings] = useState({
    siteName: 'Zillow Clone Real Estate',
    contactEmail: 'admin@realestateplatform.com',
    currency: 'USD ($)',
    commissionRate: '2.5',
    autoApproveListings: false,
    requireAgentLicense: true,
    announcementActive: true,
    announcementText: '🔥 New Premier Agent Features Live! List your homes faster with Instant Virtual Tours.',
    maintenanceMode: false
  });

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="admin-settings-page">
      {/* Header */}
      <div className="settings-header-bar">
        <div>
          <h2 className="page-title">System Settings & Platform Control</h2>
          <p className="page-subtitle">Configure real estate portal branding, agent policies, notification banners, and system maintenance.</p>
        </div>
        <button type="button" className="btn-save-settings" onClick={handleSave}>
          <Save size={18} />
          <span>Save Changes</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="alert-success-banner">
          <CheckCircle size={18} />
          <span>Platform settings updated successfully! Changes take effect immediately across all nodes.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="settings-form-grid">
        {/* General Portal Settings */}
        <div className="settings-card">
          <div className="card-title-row">
            <Globe size={20} className="text-primary" />
            <div>
              <h3>General Portal Configuration</h3>
              <p>Platform identity and regional formatting</p>
            </div>
          </div>

          <div className="settings-fields-body">
            <div className="field-group">
              <label>Portal Platform Title</label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              />
            </div>

            <div className="field-group">
              <label>Admin System Contact Email</label>
              <input
                type="email"
                value={settings.contactEmail}
                onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              />
            </div>

            <div className="field-row">
              <div className="field-group">
                <label>Default Currency Symbol</label>
                <select
                  value={settings.currency}
                  onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                >
                  <option value="USD ($)">USD ($)</option>
                  <option value="EUR (€)">EUR (€)</option>
                  <option value="GBP (£)">GBP (£)</option>
                  <option value="CAD ($)">CAD ($)</option>
                </select>
              </div>

              <div className="field-group">
                <label>Platform Agent Fee (%)</label>
                <input
                  type="text"
                  value={settings.commissionRate}
                  onChange={(e) => setSettings({ ...settings, commissionRate: e.target.value })}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Listing & Agent Policies */}
        <div className="settings-card">
          <div className="card-title-row">
            <ShieldCheck size={20} className="text-primary" />
            <div>
              <h3>Listing & Agent Policies</h3>
              <p>Security rules and listing verification requirements</p>
            </div>
          </div>

          <div className="settings-fields-body">
            <div className="toggle-switch-row">
              <div>
                <strong>Auto-Approve Agent Listings</strong>
                <p>When enabled, agent-submitted listings go live immediately without admin manual review.</p>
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
                <p>Require state real estate license documentation before issuing Premier Agent badge.</p>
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

        {/* Announcement Banner */}
        <div className="settings-card">
          <div className="card-title-row">
            <Bell size={20} className="text-primary" />
            <div>
              <h3>Header Announcement Banner</h3>
              <p>Broadcast site-wide announcements to all home buyers & sellers</p>
            </div>
          </div>

          <div className="settings-fields-body">
            <div className="toggle-switch-row">
              <div>
                <strong>Show Top Alert Banner</strong>
                <p>Toggle visibility of the notification bar on main pages.</p>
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
              <label>Banner Text Content</label>
              <input
                type="text"
                value={settings.announcementText}
                onChange={(e) => setSettings({ ...settings, announcementText: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Maintenance Controls */}
        <div className="settings-card border-warning-subtle">
          <div className="card-title-row">
            <AlertTriangle size={20} className="text-warning" />
            <div>
              <h3>Maintenance & Database Controls</h3>
              <p>System status override & backup actions</p>
            </div>
          </div>

          <div className="settings-fields-body">
            <div className="toggle-switch-row">
              <div>
                <strong>Maintenance Mode</strong>
                <p>Display maintenance screen to non-admin visitors.</p>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                />
                <span className="slider round"></span>
              </label>
            </div>

            <div className="d-flex gap-2 mt-2">
              <button type="button" className="btn-outline-custom">
                <Database size={15} /> Trigger MongoDB Backup
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AdminSettings;
