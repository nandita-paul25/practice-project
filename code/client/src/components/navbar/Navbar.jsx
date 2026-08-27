import React, { useState, useEffect, useRef } from 'react';
import { Offcanvas, Nav, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { Home, Menu, User, Heart, LogOut, Shield, Briefcase, ChevronDown, LayoutDashboard } from 'lucide-react';
import { Button } from '../ui/Button';
import { getSavedHomes, subscribeWishlist } from '../../utils/wishlistService';
import './Navbar.css';

export const Navbar = ({ onOpenAuth }) => {
  const [showDrawer, setShowDrawer] = useState(false);
  const [user, setUser] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [savedCount, setSavedCount] = useState(() => getSavedHomes().length);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  // Subscribe to wishlist updates
  useEffect(() => {
    setSavedCount(getSavedHomes().length);
    const unsubscribe = subscribeWishlist((list) => {
      setSavedCount(list.length);
    });
    return () => unsubscribe();
  }, []);

  // Check logged in user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('zillow_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Error parsing stored user:', e);
      }
    }
  }, []);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleClose = () => setShowDrawer(false);
  const handleShow = () => setShowDrawer(true);

  const handleLogout = () => {
    localStorage.removeItem('zillow_token');
    localStorage.removeItem('zillow_user');
    setUser(null);
    setShowProfileMenu(false);
    navigate('/');
    window.location.reload();
  };

  const getUserInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <header className="zillow-header">
      <div className="header-container">
        {/* Left Section (Desktop Links / Mobile Hamburger) */}
        <div className="header-left">
          {/* Mobile Hamburger Toggle */}
          <button 
            className="hamburger-btn d-lg-none" 
            onClick={handleShow}
            aria-label="Open Navigation Menu"
          >
            <Menu size={26} />
          </button>

          {/* Desktop Left Nav Links */}
          <nav className="d-none d-lg-flex align-items-center gap-1">
            <Link to="/buy" className="header-nav-link">Buy</Link>
            <Link to="/rent" className="header-nav-link">Rent</Link>
            <Link to="/sell" className="header-nav-link">Sell</Link>
            <Link to="/home-loans" className="header-nav-link">Home Loans</Link>
            <Link to="/agent-finder" className="header-nav-link">Agent Finder</Link>
          </nav>
        </div>

        {/* CENTER SECTION: Logo strictly in center */}
        <div className="header-center">
          <Link to="/" className="zillow-brand-logo">
            <Home size={30} strokeWidth={2.5} />
            <span>zillow</span>
          </Link>
        </div>

        {/* Right Section (Secondary Links & User Profile / Sign In) */}
        <div className="header-right">
          <nav className="d-none d-xl-flex align-items-center gap-1">
            <Link to="/manage-rentals" className="header-nav-link">Manage Rentals</Link>
            <Link to="/advertise" className="header-nav-link">Advertise</Link>
            <Link to="/help" className="header-nav-link">Help</Link>
            <Link to="/saved" className="header-nav-link d-flex align-items-center gap-1">
              <Heart size={16} fill={savedCount > 0 ? '#e0245e' : 'none'} color={savedCount > 0 ? '#e0245e' : 'currentColor'} />
              <span>Saved</span>
              {savedCount > 0 && (
                <Badge bg="danger" className="rounded-pill px-2 py-1 fs-11 ms-1">
                  {savedCount}
                </Badge>
              )}
            </Link>
          </nav>

          {/* Render User Profile Dropdown if logged in, else render Sign In button */}
          {user ? (
            <div className="profile-menu-wrapper" ref={profileRef}>
              <button 
                type="button"
                className="profile-avatar-btn"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              >
                <div className="avatar-circle">
                  {getUserInitials(user.name || user.email)}
                </div>
                <span className="user-firstname d-none d-sm-inline">
                  {user.name ? user.name.split(' ')[0] : 'Account'}
                </span>
                <ChevronDown size={14} className={`chevron-icon ${showProfileMenu ? 'open' : ''}`} />
              </button>

              {/* Profile Dropdown Menu */}
              {showProfileMenu && (
                <div className="profile-dropdown-menu">
                  <div className="dropdown-user-header">
                    <div className="dropdown-user-name">{user.name || 'User'}</div>
                    <div className="dropdown-user-email">{user.email}</div>
                    <div className={`dropdown-role-badge ${user.role}`}>
                      {user.role === 'agent' && <Briefcase size={12} />}
                      {user.role === 'admin' && <Shield size={12} />}
                      {user.role === 'buyer' && <User size={12} />}
                      <span>{user.role ? user.role.toUpperCase() : 'USER'}</span>
                    </div>
                  </div>

                  <hr className="dropdown-divider" />

                  <div className="dropdown-links">
                    <Link to="/saved" className="dropdown-item-link" onClick={() => setShowProfileMenu(false)}>
                      <Heart size={16} /> Saved Homes & Wishlist
                    </Link>
                    
                    {user.role === 'agent' && (
                      <>
                        <Link to="/manage-rentals" className="dropdown-item-link" onClick={() => setShowProfileMenu(false)}>
                          <Briefcase size={16} /> Agent Rental Dashboard
                        </Link>
                        <Link to="/admin" className="dropdown-item-link" onClick={() => setShowProfileMenu(false)}>
                          <LayoutDashboard size={16} /> Agent Dashboard
                        </Link>
                      </>
                    )}

                    {user.role === 'admin' && (
                      <Link to="/admin" className="dropdown-item-link" onClick={() => setShowProfileMenu(false)}>
                        <Shield size={16} /> Admin Control Panel
                      </Link>
                    )}
                  </div>

                  <hr className="dropdown-divider" />

                  <button 
                    type="button" 
                    className="dropdown-logout-btn"
                    onClick={handleLogout}
                  >
                    <LogOut size={16} /> Sign Out / Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Button variant="outline" size="sm" onClick={onOpenAuth} className="px-3">
              <User size={16} className="me-1" />
              <span className="d-none d-sm-inline">Sign In</span>
            </Button>
          )}
        </div>
      </div>

      {/* Mobile Drawer (Offcanvas) */}
      <Offcanvas show={showDrawer} onHide={handleClose} placement="start">
        <Offcanvas.Header closeButton className="border-bottom">
          <Offcanvas.Title className="d-flex align-items-center gap-2 text-primary fw-bold fs-4">
            <Home size={26} strokeWidth={2.5} />
            <span>zillow</span>
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="p-0">
          <Nav className="flex-column">
            <Nav.Link as={Link} to="/buy" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Buy Homes</Nav.Link>
            <Nav.Link as={Link} to="/rent" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Rent Homes</Nav.Link>
            <Nav.Link as={Link} to="/sell" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Sell Your Home</Nav.Link>
            <Nav.Link as={Link} to="/home-loans" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Home Loans</Nav.Link>
            <Nav.Link as={Link} to="/agent-finder" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Find an Agent</Nav.Link>
            <Nav.Link as={Link} to="/manage-rentals" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Manage Rentals</Nav.Link>
            <Nav.Link as={Link} to="/saved" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Saved Homes</Nav.Link>
          </Nav>

          <div className="p-4 mt-3">
            {user ? (
              <div className="d-flex flex-column gap-2">
                <div className="p-3 bg-light rounded-3 mb-2">
                  <div className="fw-bold text-dark">{user.name}</div>
                  <div className="small text-muted">{user.email}</div>
                </div>
                <Button variant="danger" size="lg" className="w-100" onClick={handleLogout}>
                  <LogOut size={18} className="me-2" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <Button variant="primary" size="lg" className="w-100" onClick={() => { handleClose(); onOpenAuth(); }}>
                <User size={18} className="me-2" />
                Sign In / Register
              </Button>
            )}
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </header>
  );
};

