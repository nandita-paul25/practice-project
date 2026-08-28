import React, { useState, useEffect } from 'react';
import {
  Building2,
  Users,
  MessageSquare,
  DollarSign,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Plus,
  Filter,
  CheckCircle2,
  Clock,
  ExternalLink,
  ChevronRight,
  Eye,
  Star
} from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './AdminDashboard.css';

function AdminDashboard({ onNavigate, onOpenAddProperty }) {
  const storedUser = localStorage.getItem('zillow_user');
  const currentUser = storedUser ? JSON.parse(storedUser) : null;
  const userRole = currentUser?.role || 'agent';

  const [usersCount, setUsersCount] = useState({ total: 0, agents: 0 });
  const [loadingUsers, setLoadingUsers] = useState(true);

  // Dynamic Properties & Inquiries state
  const [properties, setProperties] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loadingProperties, setLoadingProperties] = useState(true);

  useEffect(() => {
    const fetchUserStats = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.AUTH.GET_ALL_USERS);
        if (response.ok) {
          const users = await response.json();
          const agents = users.filter((u) => u.role === 'agent').length;
          setUsersCount({ total: users.length, agents });
        }
      } catch (err) {
        console.error('Failed to fetch user stats:', err);
      } finally {
        setLoadingUsers(false);
      }
    };

    const fetchPropertiesAndInquiries = async () => {
      setLoadingProperties(true);
      // 1. Fetch Properties
      try {
        const propRes = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
        if (propRes.ok) {
          const propData = await propRes.json();
          if (Array.isArray(propData) && propData.length > 0) {
            const formatted = propData.map((item, idx) => ({
              id: item._id ? `MLS-${item._id.slice(-5).toUpperCase()}` : `MLS-${1000 + idx}`,
              rawId: item._id,
              title: item.title,
              location: `${item.address}, ${item.city}`,
              price: item.listingStatus === 'For Rent' ? `$${Number(item.price).toLocaleString()} / mo` : `$${Number(item.price).toLocaleString()}`,
              numericPrice: Number(item.price) || 500000,
              type: item.listingStatus || 'For Sale',
              status: item.listingStatus === 'Pending' ? 'Pending' : 'Active',
              views: 800 + idx * 240,
              image: item.images && item.images.length > 0 ? item.images[0] : 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80',
            }));
            setProperties(formatted);
          }
        }
      } catch (e) {
        const stored = localStorage.getItem('zillow_properties_list');
        if (stored) {
          try { setProperties(JSON.parse(stored)); } catch (err) {}
        }
      }

      // 2. Fetch Inquiries
      try {
        const inqRes = await fetch(API_ENDPOINTS.INQUIRIES.BASE);
        if (inqRes.ok) {
          const inqData = await inqRes.json();
          if (Array.isArray(inqData)) {
            setInquiries(inqData);
          }
        }
      } catch (e) {
        const storedInq = localStorage.getItem('zillow_inquiries_list');
        if (storedInq) {
          try { setInquiries(JSON.parse(storedInq)); } catch (err) {}
        }
      }

      setLoadingProperties(false);
    };

    fetchUserStats();
    fetchPropertiesAndInquiries();
  }, []);

  const forSaleCount = properties.filter(p => p.type === 'For Sale').length;
  const forRentCount = properties.filter(p => p.type === 'For Rent').length;
  const pendingCount = properties.filter(p => p.status === 'Pending').length;
  const totalVolume = properties.reduce((sum, p) => sum + (p.numericPrice || 0), 0);

  const recentListings = properties.slice(0, 4);
  const recentLeads = inquiries.slice(0, 4);

  return (
    <div className="admin-dashboard-view">
      {/* Top Banner & Quick Header */}
      <div className="dashboard-welcome-card">
        <div className="welcome-text">
          <h2>Real Estate Overview Dashboard</h2>
          <p>Welcome back! Here is a summary of active inventory, lead traffic, and agent activities today.</p>
        </div>
        <div className="welcome-actions">
          <button className="btn-secondary-custom me-2" onClick={() => onNavigate('properties')}>
            <Filter size={16} />
            <span>Manage Inventory</span>
          </button>
          <button className="btn-primary-custom" onClick={onOpenAddProperty}>
            <Plus size={16} />
            <span>New Property</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Active Portfolio Volume</span>
            <div className="kpi-icon icon-blue">
              <DollarSign size={20} />
            </div>
          </div>
          <div className="kpi-value">${(totalVolume / 1000000).toFixed(1)}M</div>
          <div className="kpi-footer text-success">
            <TrendingUp size={14} />
            <span>Real-time Portfolio Value</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Total Active Listings</span>
            <div className="kpi-icon icon-indigo">
              <Building2 size={20} />
            </div>
          </div>
          <div className="kpi-value">{loadingProperties ? '...' : properties.length}</div>
          <div className="kpi-footer text-success">
            <TrendingUp size={14} />
            <span>{forSaleCount} For Sale / {forRentCount} For Rent</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Monthly Lead Inquiries</span>
            <div className="kpi-icon icon-green">
              <MessageSquare size={20} />
            </div>
          </div>
          <div className="kpi-value">{inquiries.length}</div>
          <div className="kpi-footer text-success">
            <TrendingUp size={14} />
            <span>Live CRM Incoming Leads</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Verified Premier Agents</span>
            <div className="kpi-icon icon-amber">
              <Users size={20} />
            </div>
          </div>
          <div className="kpi-value">{loadingUsers ? '...' : usersCount.agents}</div>
          <div className="kpi-footer text-muted">
            <CheckCircle2 size={14} />
            <span>{usersCount.total} Total Registered Accounts</span>
          </div>
        </div>
      </div>

      {/* Analytics & Charts Section */}
      <div className="dashboard-grid-2col">
        {/* Market Traffic & Inquiries Chart Visualizer */}
        <div className="dashboard-card chart-card">
          <div className="card-header-flex">
            <div>
              <h3 className="card-title">Listing Views & Lead Growth</h3>
              <p className="card-subtitle">Performance stats over the past 6 months</p>
            </div>
            <span className="badge-pill-blue">Live Traffic</span>
          </div>

          <div className="chart-placeholder-svg">
            <svg viewBox="0 0 500 150" className="analytics-svg">
              <defs>
                <linearGradient id="gradBlue" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#006aff" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#006aff" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              <line x1="0" y1="30" x2="500" y2="30" stroke="#f1f5f9" strokeDasharray="4" />
              <line x1="0" y1="75" x2="500" y2="75" stroke="#f1f5f9" strokeDasharray="4" />
              <line x1="0" y1="120" x2="500" y2="120" stroke="#f1f5f9" strokeDasharray="4" />
              
              {/* Area fill */}
              <polygon points="0,130 0,90 80,65 160,80 240,40 320,55 400,20 480,35 500,30 500,130" fill="url(#gradBlue)" />
              {/* Trend line */}
              <polyline
                fill="none"
                stroke="#006aff"
                strokeWidth="3"
                points="0,90 80,65 160,80 240,40 320,55 400,20 480,35 500,30"
              />
              {/* Data points */}
              <circle cx="80" cy="65" r="4" fill="#006aff" stroke="#fff" strokeWidth="2" />
              <circle cx="160" cy="80" r="4" fill="#006aff" stroke="#fff" strokeWidth="2" />
              <circle cx="240" cy="40" r="4" fill="#006aff" stroke="#fff" strokeWidth="2" />
              <circle cx="320" cy="55" r="4" fill="#006aff" stroke="#fff" strokeWidth="2" />
              <circle cx="400" cy="20" r="5" fill="#10b981" stroke="#fff" strokeWidth="2" />
              <circle cx="480" cy="35" r="4" fill="#006aff" stroke="#fff" strokeWidth="2" />
            </svg>
            <div className="chart-months">
              <span>MAR</span>
              <span>APR</span>
              <span>MAY</span>
              <span>JUN</span>
              <span>JUL</span>
              <span>AUG</span>
            </div>
          </div>

          <div className="chart-legend-row">
            <div className="legend-item">
              <span className="legend-dot blue"></span>
              <span>Total Listing Views (48.2k)</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot green"></span>
              <span>Lead Submissions (342)</span>
            </div>
          </div>
        </div>

        {/* Inventory Status Breakdown */}
        <div className="dashboard-card status-breakdown-card">
          <h3 className="card-title">Inventory Breakdown</h3>
          <p className="card-subtitle">Current listing distribution by status & category</p>

          <div className="breakdown-list">
            <div className="breakdown-item">
              <div className="breakdown-info">
                <span>Properties for Sale</span>
                <span className="fw-700">88 Listings</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill bg-blue" style={{ width: '68%' }}></div>
              </div>
            </div>

            <div className="breakdown-item">
              <div className="breakdown-info">
                <span>Rental Apartments & Houses</span>
                <span className="fw-700">40 Listings</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill bg-indigo" style={{ width: '32%' }}></div>
              </div>
            </div>

            <div className="breakdown-item">
              <div className="breakdown-info">
                <span>Pending Purchase Contracts</span>
                <span className="fw-700">14 Listings</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill bg-amber" style={{ width: '14%' }}></div>
              </div>
            </div>

            <div className="breakdown-item">
              <div className="breakdown-info">
                <span>Premier Agent Promoted (Featured)</span>
                <span className="fw-700">26 Listings</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill bg-green" style={{ width: '22%' }}></div>
              </div>
            </div>
          </div>

          <div className="quick-stat-box">
            <div className="stat-value">18 Days</div>
            <div className="stat-label">Average Days on Market (DOM)</div>
          </div>
        </div>
      </div>

      {/* Recent Listings Table & Activity Grid */}
      <div className="dashboard-grid-2col mt-4">
        {/* Featured Listings Preview */}
        <div className="dashboard-card overflow-hidden">
          <div className="card-header-flex">
            <div>
              <h3 className="card-title">Recently Listed Properties</h3>
              <p className="card-subtitle">Active inventory added in the last 7 days</p>
            </div>
            <button className="btn-link-action" onClick={() => onNavigate('properties')}>
              View All <ChevronRight size={14} />
            </button>
          </div>

          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Type</th>
                  <th>Price</th>
                  <th>Views</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {recentListings.map((prop) => (
                  <tr key={prop.id}>
                    <td>
                      <div className="table-property-cell">
                        <img src={prop.image} alt={prop.title} className="table-prop-img" />
                        <div>
                          <div className="table-prop-title">{prop.title}</div>
                          <div className="table-prop-sub">{prop.location}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge-pill ${prop.type === 'For Sale' ? 'pill-blue' : 'pill-purple'}`}>
                        {prop.type}
                      </span>
                    </td>
                    <td className="fw-700">{prop.price}</td>
                    <td>
                      <span className="text-muted d-flex align-items-center gap-1">
                        <Eye size={14} /> {prop.views}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${prop.status === 'Active' ? 'status-active' : 'status-pending'}`}>
                        {prop.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn-icon-sm" title="View Details">
                        <ExternalLink size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Lead Activity Feed */}
        <div className="dashboard-card">
          <div className="card-header-flex">
            <div>
              <h3 className="card-title">Recent Lead Requests</h3>
              <p className="card-subtitle">Inquiries requiring admin/agent action</p>
            </div>
            <button className="btn-link-action" onClick={() => onNavigate('inquiries')}>
              All Leads <ChevronRight size={14} />
            </button>
          </div>

          <div className="leads-feed-list">
            {recentLeads.map((lead, idx) => {
              const name = lead.leadName || lead.name || 'Anonymous Lead';
              const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2);
              return (
                <div key={lead._id || lead.id || idx} className="lead-feed-item">
                  <div className="lead-avatar">
                    {initials}
                  </div>
                  <div className="lead-details">
                    <div className="lead-name-row">
                      <span className="lead-name">{name}</span>
                      <span className={`lead-status-pill ${lead.status === 'New' ? 'new' : lead.status === 'In Contact' ? 'contacted' : 'closed'}`}>
                        {lead.status || 'New'}
                      </span>
                    </div>
                    <div className="lead-type">{lead.type || 'Tour Request'} • <small>{lead.property}</small></div>
                    <div className="lead-time">
                      <Clock size={12} /> {lead.receivedTime || lead.date || 'Recent'} • {lead.phone || '(555) 000-0000'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {userRole === 'admin' && (
            <div className="p-3 bg-light rounded text-center mt-3">
              <small className="text-muted">Need to manage permissions? Visit <button className="btn-link-sm" onClick={() => onNavigate('users')}>User Directory</button></small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
