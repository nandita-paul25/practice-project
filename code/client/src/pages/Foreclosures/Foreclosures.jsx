import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { AlertTriangle } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './Foreclosures.css';

export const Foreclosures = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [foreclosures, setForeclosures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchForeclosures = async () => {
      setLoading(true);
      try {
        const response = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            // Format properties with foreclosure tag
            const formatted = data.map((item, index) => ({
              id: item._id,
              price: item.price,
              beds: item.bedrooms || 3,
              baths: item.bathrooms || 2,
              sqft: item.sqft || 1900,
              address: `${item.address}, ${item.city}, ${item.state} ${item.zipCode}`,
              image: item.images && item.images.length > 0 ? item.images[0] : 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=600&q=80',
              status: index % 2 === 0 ? 'FORECLOSURE' : 'PRE-FORECLOSURE',
              broker: item.agent?.name ? item.agent.name.toUpperCase() : 'BANK OWNED REO'
            }));

            setForeclosures(formatted);
            return;
          }
        }
      } catch (err) {
        console.error('Failed to fetch foreclosures from API:', err);
      }

      // LocalStorage Fallback
      const stored = localStorage.getItem('zillow_properties_list');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const formattedLocal = parsed.map((item, idx) => ({
              id: item.id || item.rawId,
              price: item.numericPrice || 450000,
              beds: Number(item.beds) || 3,
              baths: Number(item.baths) || 2,
              sqft: Number(item.sqft?.toString().replace(/,/g, '')) || 1900,
              address: item.location || item.title,
              image: item.image,
              status: idx % 2 === 0 ? 'FORECLOSURE' : 'PRE-FORECLOSURE',
              broker: (item.agent || 'BANK OWNED REO').toUpperCase()
            }));
            setForeclosures(formattedLocal);
          }
        } catch (e) {
          console.error('Error parsing local properties:', e);
        }
      }
      setLoading(false);
    };

    fetchForeclosures();
  }, []);

  return (
    <div className="foreclosures-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="foreclosures-hero">
        <Container>
          <Badge bg="danger" className="px-3 py-2 text-uppercase mb-2 fs-13">Exclusive Deals</Badge>
          <h1 className="display-4 fw-bold mb-2">Foreclosed & Bank-Owned Homes</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Find bank-owned REO properties, pre-foreclosures, and auction listings at below-market prices.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <div className="alert alert-warning d-flex align-items-center gap-2 mb-4 rounded-3 shadow-sm" role="alert">
            <AlertTriangle size={20} className="text-warning flex-shrink-0" />
            <div>
              <strong>Foreclosure Notice:</strong> Bank-owned homes often sell quickly. Register to get instant notifications when new foreclosures hit the market.
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3 className="fw-bold text-dark mb-1">Current Foreclosure Listings</h3>
              <p className="text-muted small mb-0">Bank-owned properties synced with Admin real estate inventory ({foreclosures.length} Properties)</p>
            </div>
            <Badge bg="danger" className="px-3 py-2 fs-13">REO Bank Owned</Badge>
          </div>

          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {foreclosures.map((home) => (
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

export default Foreclosures;
