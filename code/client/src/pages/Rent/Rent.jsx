import React, { useState } from 'react';
import { Row, Col, Form, InputGroup, Button as BsButton } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { AuthModal } from '../../components/auth/AuthModal';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';
import './Rent.css';

const RENT_PROPERTIES = [
  {
    id: 2001,
    price: 3400,
    beds: 2,
    baths: 2,
    sqft: 1100,
    address: '55 Wall Street Apt 14B, New York, NY 10005',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
    status: 'RENTAL',
    broker: 'ZILLOW RENTALS',
    mapTop: '40%',
    mapLeft: '35%'
  },
  {
    id: 2002,
    price: 2450,
    beds: 1,
    baths: 1,
    sqft: 850,
    address: '1200 Grand Ave Unit 402, Chicago, IL 60611',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
    status: 'RENTAL',
    broker: 'ZILLOW RENTALS',
    mapTop: '60%',
    mapLeft: '60%'
  },
  {
    id: 2003,
    price: 4100,
    beds: 3,
    baths: 2,
    sqft: 1500,
    address: '450 Sutter St #801, San Francisco, CA 94108',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80',
    status: 'RENTAL',
    broker: 'ZILLOW RENTALS',
    mapTop: '30%',
    mapLeft: '70%'
  },
  {
    id: 2004,
    price: 2900,
    beds: 2,
    baths: 2,
    sqft: 1250,
    address: '780 NW 1st Ave, Miami, FL 33136',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
    status: 'RENTAL',
    broker: 'ZILLOW RENTALS',
    mapTop: '70%',
    mapLeft: '45%'
  }
];

export const Rent = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [activePinId, setActivePinId] = useState(null);

  return (
    <div className="rent-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      {/* Top Filter Bar */}
      <div className="bg-white border-bottom px-3 py-2">
        <Row className="g-2 align-items-center">
          <Col md={4}>
            <InputGroup size="sm">
              <Form.Control placeholder="City, Address, or ZIP code" />
              <BsButton variant="primary" style={{ backgroundColor: '#006aff' }}>
                <Search size={16} />
              </BsButton>
            </InputGroup>
          </Col>
          <Col xs={4} md={2}>
            <Form.Select size="sm">
              <option>For Rent</option>
              <option>Apartments</option>
              <option>Houses</option>
            </Form.Select>
          </Col>
          <Col xs={4} md={2}>
            <Form.Select size="sm">
              <option>Monthly Rent</option>
              <option>$1,500 - $2,500</option>
              <option>$2,500 - $4,000</option>
              <option>$4,000+</option>
            </Form.Select>
          </Col>
          <Col xs={4} md={2}>
            <Form.Select size="sm">
              <option>Beds & Baths</option>
              <option>Studio / 1 Bed</option>
              <option>2 Beds</option>
              <option>3+ Beds</option>
            </Form.Select>
          </Col>
          <Col md={2} className="text-end">
            <BsButton variant="outline-secondary" size="sm" className="d-inline-flex align-items-center gap-1">
              <SlidersHorizontal size={14} /> Filters
            </BsButton>
          </Col>
        </Row>
      </div>

      {/* Split Screen Container */}
      <div className="rent-split-container">
        {/* MAP PANEL (LEFT SIDE) */}
        <div className="rent-map-side">
          <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80" 
            alt="Interactive Rental Map View" 
            className="rent-map-img"
          />

          {/* Map Rental Price Pins */}
          {RENT_PROPERTIES.map((prop) => (
            <div 
              key={prop.id}
              className={`rent-price-pin ${activePinId === prop.id ? 'active' : ''}`}
              style={{ top: prop.mapTop, left: prop.mapLeft }}
              onClick={() => setActivePinId(prop.id)}
            >
              <MapPin size={12} className="me-1" />
              ${prop.price}/mo
            </div>
          ))}
        </div>

        {/* CARDS PANEL (RIGHT SIDE) */}
        <div className="rent-cards-side">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fw-bold text-dark mb-0">Rental Properties</h4>
            <span className="text-muted small">Showing {RENT_PROPERTIES.length} rentals</span>
          </div>

          <Row xs={1} sm={2} className="g-3">
            {RENT_PROPERTIES.map((property) => (
              <Col key={property.id}>
                <div 
                  onMouseEnter={() => setActivePinId(property.id)}
                  onMouseLeave={() => setActivePinId(null)}
                >
                  <PropertyCard property={property} />
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default Rent;
