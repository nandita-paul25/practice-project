import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup, Button as BsButton } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Search, SlidersHorizontal } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './BrowseHomes.css';

export const BrowseHomes = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState('');
  const [bedsFilter, setBedsFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBrowseHomes = async () => {
      setLoading(true);
      try {
        const response = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            const formatted = data.map((item) => ({
              id: item._id,
              price: item.price,
              beds: item.bedrooms || 3,
              baths: item.bathrooms || 2,
              sqft: item.sqft || 2000,
              address: `${item.address}, ${item.city}, ${item.state} ${item.zipCode}`,
              image: item.images && item.images.length > 0 ? item.images[0] : 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
              status: (item.listingStatus || 'FOR SALE').toUpperCase(),
              broker: item.agent?.name ? item.agent.name.toUpperCase() : 'ZILLOW PREMIER NETWORK'
            }));

            setProperties(formatted);
            setFilteredProperties(formatted);
            setLoading(false);
            return;
          }
        }
      } catch (err) {
        console.error('Failed to fetch browse homes from API:', err);
      }

      // LocalStorage Fallback
      const stored = localStorage.getItem('zillow_properties_list');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const formattedLocal = parsed.map((item) => ({
              id: item.id || item.rawId,
              price: item.numericPrice || 650000,
              beds: Number(item.beds) || 3,
              baths: Number(item.baths) || 2,
              sqft: Number(item.sqft?.toString().replace(/,/g, '')) || 2000,
              address: item.location || item.title,
              image: item.image,
              status: (item.status || 'FOR SALE').toUpperCase(),
              broker: (item.agent || 'ZILLOW PREMIER NETWORK').toUpperCase()
            }));
            setProperties(formattedLocal);
            setFilteredProperties(formattedLocal);
          }
        } catch (e) {
          console.error('Error parsing local properties:', e);
        }
      }
      setLoading(false);
    };

    fetchBrowseHomes();
  }, []);

  // Filter logic
  useEffect(() => {
    let result = [...properties];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.address.toLowerCase().includes(q) || p.status.toLowerCase().includes(q));
    }
    if (priceFilter) {
      if (priceFilter === '1') result = result.filter(p => p.price >= 200000 && p.price <= 500000);
      else if (priceFilter === '2') result = result.filter(p => p.price > 500000 && p.price <= 1000000);
      else if (priceFilter === '3') result = result.filter(p => p.price > 1000000);
    }
    if (bedsFilter) {
      const minBeds = Number(bedsFilter);
      result = result.filter(p => p.beds >= minBeds + 1);
    }
    setFilteredProperties(result);
  }, [searchQuery, priceFilter, bedsFilter, properties]);

  return (
    <div className="browse-homes-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="browse-hero">
        <Container>
          <h1 className="display-4 fw-bold mb-2">Browse Real Estate & Homes For Sale</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Explore active home listings, single family homes, condos, and townhomes across top markets.
          </p>
        </Container>
      </section>

      {/* Filter Bar */}
      <div className="filter-bar py-3 bg-white border-bottom shadow-sm">
        <Container>
          <Row className="g-2 align-items-center">
            <Col md={5}>
              <InputGroup>
                <Form.Control 
                  placeholder="City, Neighborhood, or ZIP code" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <BsButton variant="primary" style={{ backgroundColor: '#006aff' }}>
                  <Search size={18} />
                </BsButton>
              </InputGroup>
            </Col>
            <Col xs={6} md={2}>
              <Form.Select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
                <option value="">Price Range</option>
                <option value="1">$200k - $500k</option>
                <option value="2">$500k - $1M</option>
                <option value="3">$1M+</option>
              </Form.Select>
            </Col>
            <Col xs={6} md={2}>
              <Form.Select value={bedsFilter} onChange={(e) => setBedsFilter(e.target.value)}>
                <option value="">Beds & Baths</option>
                <option value="1">2+ Beds</option>
                <option value="2">3+ Beds</option>
                <option value="3">4+ Beds</option>
              </Form.Select>
            </Col>
            <Col xs={12} md={3} className="text-md-end">
              <BsButton 
                variant="outline-secondary" 
                className="d-inline-flex align-items-center gap-2 fw-semibold"
                onClick={() => { setSearchQuery(''); setPriceFilter(''); setBedsFilter(''); }}
              >
                <SlidersHorizontal size={16} /> Reset Filters
              </BsButton>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Listings Grid */}
      <section className="py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3 className="fw-bold text-dark mb-1">Active Homes For Sale</h3>
              <p className="text-muted small mb-0">Synced with Admin real estate inventory ({filteredProperties.length} Homes)</p>
            </div>
            <span className="text-muted small">Showing {filteredProperties.length} Live Results</span>
          </div>

          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {filteredProperties.map((home) => (
              <Col key={home.id}>
                <PropertyCard property={home} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default BrowseHomes;
