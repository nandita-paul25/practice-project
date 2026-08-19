import React, { useState } from 'react';
import { Row, Col, Form, InputGroup, Button as BsButton } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { AuthModal } from '../../components/auth/AuthModal';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';
import './Buy.css';

const BUY_PROPERTIES = [
  {
    id: 1001,
    price: 785000,
    beds: 4,
    baths: 3,
    sqft: 2650,
    address: '742 Evergreen Terrace, Seattle, WA 98101',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    status: 'FOR SALE',
    broker: 'REALTY ONE GROUP',
    mapTop: '35%',
    mapLeft: '40%'
  },
  {
    id: 1002,
    price: 1350000,
    beds: 5,
    baths: 4.5,
    sqft: 4100,
    address: '1042 Ocean Drive, Malibu, CA 90265',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
    status: 'NEW',
    broker: 'COMPASS REAL ESTATE',
    mapTop: '55%',
    mapLeft: '65%'
  },
  {
    id: 1003,
    price: 495000,
    beds: 3,
    baths: 2,
    sqft: 1820,
    address: '389 Pine Street, Austin, TX 78701',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    status: 'PRICE CUT',
    broker: 'KELLER WILLIAMS',
    mapTop: '25%',
    mapLeft: '75%'
  },
  {
    id: 1004,
    price: 920000,
    beds: 4,
    baths: 3.5,
    sqft: 3200,
    address: '210 Beacon Hill Ave, Boston, MA 02108',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    status: 'FOR SALE',
    broker: 'COLDWELL BANKER',
    mapTop: '65%',
    mapLeft: '30%'
  }
];

export const Buy = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [activePinId, setActivePinId] = useState(null);

  return (
    <div className="buy-page">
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
              <option>For Sale</option>
              <option>By Agent</option>
              <option>By Owner</option>
            </Form.Select>
          </Col>
          <Col xs={4} md={2}>
            <Form.Select size="sm">
              <option>Price</option>
              <option>$300k - $600k</option>
              <option>$600k - $1M</option>
              <option>$1M+</option>
            </Form.Select>
          </Col>
          <Col xs={4} md={2}>
            <Form.Select size="sm">
              <option>Beds & Baths</option>
              <option>2+ Beds</option>
              <option>3+ Beds</option>
              <option>4+ Beds</option>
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
      <div className="buy-split-container">
        {/* MAP PANEL (LEFT SIDE) */}
        <div className="map-side">
          <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80" 
            alt="Interactive Map View" 
            className="map-side-img"
          />

          {/* Map Price Pins */}
          {BUY_PROPERTIES.map((prop) => (
            <div 
              key={prop.id}
              className={`interactive-price-pin ${activePinId === prop.id ? 'active' : ''}`}
              style={{ top: prop.mapTop, left: prop.mapLeft }}
              onClick={() => setActivePinId(prop.id)}
            >
              <MapPin size={12} className="me-1" />
              ${(prop.price / 1000).toFixed(0)}K
            </div>
          ))}
        </div>

        {/* CARDS PANEL (RIGHT SIDE) */}
        <div className="cards-side">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fw-bold text-dark mb-0">Homes For Sale</h4>
            <span className="text-muted small">Showing {BUY_PROPERTIES.length} listings</span>
          </div>

          <Row xs={1} sm={2} className="g-3">
            {BUY_PROPERTIES.map((property) => (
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

export default Buy;
