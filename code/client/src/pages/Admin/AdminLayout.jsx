import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Users,
  MessageSquare,
  Settings,
  Search,
  Bell,
  Menu,
  X,
  LogOut,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  UserCheck,
  BookOpen
} from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';
import './AdminLayout.css';

function AdminLayout({ activeTab, setActiveTab, children, onOpenAddProperty, globalSearch = '', setGlobalSearch }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [userCountBadge, setUserCountBadge] = useState(null);
  const [propertyCountBadge, setPropertyCountBadge] = useState(10);

  // Retrieve logged-in user from localStorage
  const storedUser = localStorage.getItem('zillow_user');
  const currentUser = storedUser ? JSON.parse(storedUser) : null;
  const userRole = currentUser?.role || 'agent';

  useEffect(() => {
    const fetchUserBadge = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.AUTH.GET_ALL_USERS);
        if (response.ok) {
          const data = await response.json();
          setUserCountBadge(data.length);
        }
      } catch (err) {
        console.error('Failed to fetch user badge count:', err);
      }
    };
    fetchUserBadge();

    // Calculate dynamic properties badge from storage
    const savedProps = localStorage.getItem('zillow_properties_list');
    if (savedProps) {
      try {
        const parsedProps = JSON.parse(savedProps);
        setPropertyCountBadge(parsedProps.length);
      } catch (err) {
        console.error('Failed to parse properties badge:', err);
      }
    }
  }, [activeTab]);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'properties', label: 'Listings Management', icon: Building2, badge: String(propertyCountBadge) },
    { id: 'blogs', label: 'Blogs & Guides', icon: BookOpen },
    { id: 'users', label: 'Users & Agents', icon: Users, badge: userCountBadge !== null ? String(userCountBadge) : '...' },
    { id: 'inquiries', label: 'Leads & Inquiries', icon: MessageSquare, badge: '4' },
    { id: 'profile', label: 'My Profile', icon: UserCheck },
    { id: 'settings', label: 'System Settings', icon: Settings },
  ];

  // Filter navigation items: 'users' tab is strictly for Admin
  const filteredNavItems = navItems.filter((item) => {
    if (item.id === 'users' && userRole !== 'admin') {
      return false;
    }
    return true;
  });

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className={`admin-container ${sidebarOpen ? 'sidebar-expanded' : 'sidebar-collapsed'}`}>
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <div className="d-flex align-items-center justify-content-between w-100">
            <BrandLogo variant="dark" size="small" />
            <small className="admin-badge ms-2">{userRole.toUpperCase()}</small>
          </div>
          <button className="sidebar-toggle-btn d-lg-none" onClick={toggleSidebar} aria-label="Toggle Navigation">
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-user-card">
          <div className="admin-avatar">
            <ShieldCheck size={22} />
          </div>
          <div className="admin-user-info">
            <div className="admin-name">{currentUser?.name || (userRole === 'admin' ? 'Master Admin' : 'Agent User')}</div>
            <div className="admin-role">{userRole === 'admin' ? 'System Administrator' : 'Real Estate Agent'}</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-title">MAIN NAVIGATION</div>
          <ul>
            {filteredNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <li key={item.id}>
                  <button
                    className={`nav-link-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveTab(item.id)}
                  >
                    <Icon size={18} className="nav-icon" />
                    <span className="nav-label">{item.label}</span>
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="nav-section-title mt-4">QUICK ACTIONS</div>
          <div className="sidebar-quick-actions">
            <button className="quick-add-btn" onClick={onOpenAddProperty}>
              {/* <Plus size={16} /> */}
              <span>Add Listing</span>
            </button>
            <Link to="/" className="quick-site-btn" target="_blank">
              <ExternalLink size={16} />
              <span>View Main Site</span>
            </Link>
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="system-health">
            <span className="pulse-dot"></span>
            <span>API Server: <strong>Online</strong></span>
          </div>
          <button 
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem('zillow_token');
              localStorage.removeItem('zillow_user');
              window.location.href = '/';
            }}
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="admin-main">
        {/* Header */}
        <header className="admin-header">
          <div className="header-left">
            <button className="sidebar-toggle-btn" onClick={toggleSidebar}>
              <Menu size={20} />
            </button>
          </div>

          <div className="header-right">
            <div className="notification-wrapper">
              <button
                className="notification-btn"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={20} />
                <span className="notification-badge">3</span>
              </button>

              {showNotifications && (
                <div className="notification-dropdown">
                  <div className="dropdown-header">
                    <span>Notifications</span>
                    <span className="badge bg-primary text-white">3 New</span>
                  </div>
                  <ul className="notification-list">
                    <li className="notification-item unread">
                      <div className="notif-dot"></div>
                      <div>
                        <strong>New Lead Request</strong>
                        <p>John Doe requested a tour for 742 Evergreen Terr.</p>
                        <small>5 mins ago</small>
                      </div>
                    </li>
                    <li className="notification-item unread">
                      <div className="notif-dot"></div>
                      <div>
                        <strong>Agent Verification</strong>
                        <p>Sarah Connor submitted license for review.</p>
                        <small>1 hour ago</small>
                      </div>
                    </li>
                    <li className="notification-item">
                      <div>
                        <strong>Listing Price Updated</strong>
                        <p>MLS #98432 price changed to $1,250,000.</p>
                        <small>3 hours ago</small>
                      </div>
                    </li>
                  </ul>
                  <div className="dropdown-footer">
                    <button onClick={() => setActiveTab('inquiries')}>View All Inquiries</button>
                  </div>
                </div>
              )}
            </div>

            <div className="header-profile">
              <div className="header-avatar">MA</div>
              <span className="d-none d-md-inline font-weight-600 fs-14">Admin Portal</span>
            </div>
          </div>
        </header>

        {/* Breadcrumb Bar */}
        <div className="admin-breadcrumb-bar">
          <div className="breadcrumb-path">
            <span>Admin</span>
            <ChevronRight size={14} />
            <span className="current-path">{activeTab.toUpperCase()}</span>
          </div>
          <div className="admin-status-tag">
            <span className="status-indicator"></span> Real Estate Control Center v2.4
          </div>
        </div>

        {/* Dynamic View Content */}
        <main className="admin-content-viewport">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
