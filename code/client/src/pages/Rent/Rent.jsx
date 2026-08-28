import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Row, Col, Form, InputGroup, Button as BsButton } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { AuthModal } from '../../components/auth/AuthModal';
import { GoogleMapView } from '../../components/map/GoogleMapView';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './Rent.css';

export const Rent = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [activePinId, setActivePinId] = useState(null);
  const [properties, setProperties] = useState([]);
  const [mapBounds, setMapBounds] = useState(null);
  const [loading, setLoading] = useState(true);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [priceFilter, setPriceFilter] = useState('All');
  const [bedsFilter, setBedsFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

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

            const formatted = targetData.map((item, idx) => ({
              id: item._id,
              title: item.title,
              price: item.price,
              beds: item.bedrooms || 2,
              baths: item.bathrooms || 2,
              sqft: item.sqft || 1100,
              address: `${item.address}, ${item.city}, ${item.state} ${item.zipCode}`,
              image: item.images && item.images.length > 0 ? item.images[0] : 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
              status: 'RENTAL',
              listingStatus: item.listingStatus || 'For Rent',
              broker: item.agent?.name ? item.agent.name.toUpperCase() : 'ZILLOW RENTALS',
              latitude: item.latitude || (37.7749 + (idx * 0.008)),
              longitude: item.longitude || (-122.4194 + (idx * 0.012))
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
              title: item.title,
              price: item.numericPrice || 3200,
              beds: Number(item.beds) || 2,
              baths: Number(item.baths) || 2,
              sqft: Number(item.sqft?.toString().replace(/,/g, '')) || 1100,
              address: item.location || item.title,
              image: item.image,
              status: 'RENTAL',
              broker: (item.agent || 'ZILLOW RENTALS').toUpperCase(),
              latitude: 37.7749 + (idx * 0.008),
              longitude: -122.4194 + (idx * 0.012)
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

  // Dynamically filter properties strictly by Search, Price, Beds, and Map Bounds
  const visibleProperties = React.useMemo(() => {
    return properties.filter((p) => {
      // 1. Search Query Filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchAddress = p.address?.toLowerCase().includes(q);
        const matchTitle = p.title?.toLowerCase().includes(q);
        if (!matchAddress && !matchTitle) return false;
      }

      // 2. Monthly Rent Filter
      if (priceFilter && priceFilter !== 'All' && priceFilter !== 'Monthly Rent') {
        const price = Number(p.price) || 0;
        if (priceFilter === '$1,500 - $2,500' && (price < 1500 || price > 2500)) return false;
        if (priceFilter === '$2,500 - $4,000' && (price < 2500 || price > 4000)) return false;
        if (priceFilter === '$4,000+' && price < 4000) return false;
      }

      // 3. Beds Filter
      if (bedsFilter && bedsFilter !== 'All' && bedsFilter !== 'Beds & Baths') {
        const beds = Number(p.beds) || 0;
        if (bedsFilter === 'Studio / 1 Bed' && beds > 1) return false;
        if (bedsFilter === '2 Beds' && beds !== 2) return false;
        if (bedsFilter === '3+ Beds' && beds < 3) return false;
      }

      // 4. Map Bounds Filter
      if (mapBounds) {
        const lat = Number(p.latitude);
        const lng = Number(p.longitude);
        const inBounds = (
          lat >= mapBounds.south &&
          lat <= mapBounds.north &&
          lng >= mapBounds.west &&
          lng <= mapBounds.east
        );
        if (!inBounds) return false;
      }

      return true;
    });
  }, [properties, searchQuery, priceFilter, bedsFilter, mapBounds]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setPriceFilter('All');
    setBedsFilter('All');
    setTypeFilter('All');
  };

  return (
    <div className="rent-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      {/* Top Filter Bar */}
      <div className="bg-white border-bottom px-3 py-2">
        <Row className="g-2 align-items-center">
          <Col md={4}>
            <InputGroup size="sm">
              <Form.Control
                placeholder="Search City, Address, or ZIP code..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <BsButton variant="primary" style={{ backgroundColor: '#006aff' }}>
                <Search size={16} />
              </BsButton>
            </InputGroup>
          </Col>
          <Col xs={4} md={2}>
            <Form.Select size="sm" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option value="All">All Property Types</option>
              <option value="For Rent">For Rent</option>
              <option value="Apartments">Apartments</option>
              <option value="Houses">Houses</option>
            </Form.Select>
          </Col>
          <Col xs={4} md={2}>
            <Form.Select size="sm" value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
              <option value="All">All Monthly Rent</option>
              <option value="$1,500 - $2,500">$1,500 - $2,500</option>
              <option value="$2,500 - $4,000">$2,500 - $4,000</option>
              <option value="$4,000+">$4,000+</option>
            </Form.Select>
          </Col>
          <Col xs={4} md={2}>
            <Form.Select size="sm" value={bedsFilter} onChange={(e) => setBedsFilter(e.target.value)}>
              <option value="All">All Bedrooms</option>
              <option value="Studio / 1 Bed">Studio / 1 Bed</option>
              <option value="2 Beds">2 Beds</option>
              <option value="3+ Beds">3+ Beds</option>
            </Form.Select>
          </Col>
          <Col md={2} className="text-end">
            <BsButton variant="outline-secondary" size="sm" onClick={handleResetFilters} className="d-inline-flex align-items-center gap-1">
              <SlidersHorizontal size={14} /> Reset Filters
            </BsButton>
          </Col>
        </Row>
      </div>

      {/* Split Screen Container */}
      <div className="rent-split-container">
        {/* MAP PANEL (LEFT SIDE) */}
        <div className="rent-map-side">
          <GoogleMapView
            properties={properties}
            activePinId={activePinId}
            setActivePinId={setActivePinId}
            onBoundsChange={setMapBounds}
          />
        </div>

        {/* CARDS PANEL (RIGHT SIDE) */}
        <div className="rent-cards-side">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fw-bold text-dark mb-0">Rental Properties</h4>
            <span className="badge bg-primary bg-opacity-10 text-primary px-2 py-1 rounded-pill fw-semibold">
              Showing {visibleProperties.length} of {properties.length} in map view
            </span>
          </div>

          <Row xs={1} sm={2} className="g-3">
            {visibleProperties.map((property) => (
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
