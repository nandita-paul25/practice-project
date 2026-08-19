import React, { useState } from 'react';
import { Offcanvas, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Home, Menu, User, Heart } from 'lucide-react';
import { Button } from '../ui/Button';
import './Navbar.css';

export const Navbar = ({ onOpenAuth }) => {
  const [showDrawer, setShowDrawer] = useState(false);

  const handleClose = () => setShowDrawer(false);
  const handleShow = () => setShowDrawer(true);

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

        {/* Right Section (Secondary Links & Sign In) */}
        <div className="header-right">
          <nav className="d-none d-xl-flex align-items-center gap-1">
            <Link to="/manage-rentals" className="header-nav-link">Manage Rentals</Link>
            <Link to="/advertise" className="header-nav-link">Advertise</Link>
            <Link to="/help" className="header-nav-link">Help</Link>
            <Link to="/saved" className="header-nav-link d-flex align-items-center gap-1">
              <Heart size={16} />
              <span>Saved</span>
            </Link>
          </nav>

          <Button variant="outline" size="sm" onClick={onOpenAuth} className="px-3">
            <User size={16} className="me-1" />
            <span className="d-none d-sm-inline">Sign In</span>
          </Button>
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
            <Nav.Link href="#buy" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Buy Homes</Nav.Link>
            <Nav.Link href="#rent" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Rent Homes</Nav.Link>
            <Nav.Link href="#sell" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Sell Your Home</Nav.Link>
            <Nav.Link href="#home-loans" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Home Loans</Nav.Link>
            <Nav.Link href="#agent-finder" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Find an Agent</Nav.Link>
            <Nav.Link href="#manage-rentals" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Manage Rentals</Nav.Link>
            <Nav.Link href="#advertise" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Advertise</Nav.Link>
            <Nav.Link href="#help" onClick={handleClose} className="py-3 px-4 fw-semibold text-dark border-bottom">Help & Support</Nav.Link>
          </Nav>
          <div className="p-4 mt-3">
            <Button variant="primary" size="lg" className="w-100" onClick={() => { handleClose(); onOpenAuth(); }}>
              <User size={18} className="me-2" />
              Sign In / Register
            </Button>
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </header>
  );
};
