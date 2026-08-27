import React, { useState, useEffect } from 'react';
import { Row, Col, Form, InputGroup, Button as BsButton } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { AuthModal } from '../../components/auth/AuthModal';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './Rent.css';

export const Rent = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [activePinId, setActivePinId] = useState(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRentProperties = async () => {
      setLoading(true);
      try {
        const response = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            // Filter for rent properties
            const forRent = data.filter(item => item.listingStatus === 'For Rent');
            const targetData = forRent.length > 0 ? forRent : data;

            const mapPositions = [
              { top: '40%', left: '35%' },
              { top: '60%', left: '60%' },
              { top: '30%', left: '70%' },
              { top: '70%', left: '45%' },
              { top: '25%', left: '40%' },
              { top: '50%', left: '25%' },
              { top: '65%', left: '75%' },
              { top: '35%', left: '55%' },
            ];

            const formatted = targetData.map((item, idx) => ({
              id: item._id,
              price: item.price,
              beds: item.bedrooms || 2,
              baths: item.bathrooms || 2,
              sqft: item.sqft || 1100,
              address: `${item.address}, ${item.city}, ${item.state} ${item.zipCode}`,
              image: item.images && item.images.length > 0 ? item.images[0] : 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
              status: 'RENTAL',
              broker: item.agent?.name ? item.agent.name.toUpperCase() : 'ZILLOW RENTALS',
              mapTop: mapPositions[idx % mapPositions.length].top,
              mapLeft: mapPositions[idx % mapPositions.length].left
            }));

            setProperties(formatted);
            setLoading(false);
            return;
          }
        }
      } catch (err) {
        console.error('Failed to fetch rent properties from API:', err);
      }

      // LocalStorage Fallback
      const stored = localStorage.getItem('zillow_properties_list');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const formattedLocal = parsed.map((item, idx) => ({
              id: item.id || item.rawId,
              price: item.numericPrice || 3200,
              beds: Number(item.beds) || 2,
              baths: Number(item.baths) || 2,
              sqft: Number(item.sqft?.toString().replace(/,/g, '')) || 1100,
              address: item.location || item.title,
              image: item.image,
              status: 'RENTAL',
              broker: (item.agent || 'ZILLOW RENTALS').toUpperCase(),
              mapTop: `${35 + (idx * 14) % 45}%`,
              mapLeft: `${30 + (idx * 20) % 55}%`
            }));
            setProperties(formattedLocal);
          }
        } catch (e) {
          console.error('Error parsing local properties:', e);
        }
      }
      setLoading(false);
    };

    fetchRentProperties();
  }, []);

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
          {properties.map((prop) => (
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
            <span className="text-muted small">Showing {properties.length} rentals</span>
          </div>

          <Row xs={1} sm={2} className="g-3">
            {properties.map((property) => (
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
