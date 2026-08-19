import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="bg-light border-top pt-5 pb-4 mt-5 text-secondary">
      <Container>
        <Row className="g-4 mb-4 text-start">
          <Col xs={12} sm={4} md={4}>
            <h6 className="fw-bold text-dark mb-3">Real Estate</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/browse-homes" className="text-secondary text-decoration-none footer-link">Browse Homes</Link></li>
              <li><Link to="/foreclosures" className="text-secondary text-decoration-none footer-link">Foreclosures</Link></li>
              <li><Link to="/open-houses" className="text-secondary text-decoration-none footer-link">Open Houses</Link></li>
              <li><Link to="/new-construction" className="text-secondary text-decoration-none footer-link">New Construction</Link></li>
            </ul>
          </Col>

          <Col xs={12} sm={4} md={4}>
            <h6 className="fw-bold text-dark mb-3">Rentals</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/rental-buildings" className="text-secondary text-decoration-none footer-link">Rental Buildings</Link></li>
              <li><Link to="/apartments-for-rent" className="text-secondary text-decoration-none footer-link">Apartments for Rent</Link></li>
              <li><Link to="/houses-for-rent" className="text-secondary text-decoration-none footer-link">Houses for Rent</Link></li>
            </ul>
          </Col>

          <Col xs={12} sm={4} md={4}>
            <h6 className="fw-bold text-dark mb-3">About Zillow</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/about-us" className="text-secondary text-decoration-none footer-link">About Us</Link></li>
              <li><Link to="/press" className="text-secondary text-decoration-none footer-link">Press</Link></li>
              <li><Link to="/investor-relations" className="text-secondary text-decoration-none footer-link">Investor Relations</Link></li>
            </ul>
          </Col>
        </Row>

        <hr className="my-4" />

        <div className="d-flex flex-column align-items-center text-center gap-3">
          <Link to="/" className="d-flex align-items-center gap-2 fs-4 fw-bold text-primary text-decoration-none">
            <Home size={26} strokeWidth={2.5} />
            <span style={{ color: '#006aff' }}>zillow</span>
          </Link>

          <p className="text-muted small mb-0" style={{ maxWidth: '850px', fontSize: '12px', lineHeight: '1.6' }}>
            Zillow Group is committed to ensuring digital accessibility for individuals with disabilities. We are continuously working to improve the accessibility of our web experience for everyone, and we welcome feedback and accommodation requests.
            <br /><br />
            Equal Housing Opportunity. Zillow, Inc. holds real estate brokerage licenses in multiple states. Zillow (Canada), Inc. holds real estate brokerage licenses in multiple provinces.
          </p>

          <div className="text-muted small" style={{ fontSize: '12px' }}>
            © 2006-2026 Zillow, Inc. All rights reserved.
          </div>
        </div>
      </Container>
    </footer>
  );
};
