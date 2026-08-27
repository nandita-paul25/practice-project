import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Sparkles, Hammer } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './NewConstruction.css';

export const NewConstruction = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [newConstructions, setNewConstructions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNewConstructions = async () => {
      setLoading(true);
      try {
        const response = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            const formatted = data.map((item, index) => ({
              id: item._id,
              price: item.price,
              beds: item.bedrooms || 4,
              baths: item.bathrooms || 3.5,
              sqft: item.sqft || 3200,
              address: `${item.address}, ${item.city}, ${item.state} ${item.zipCode}`,
              image: item.images && item.images.length > 0 ? item.images[0] : 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
              status: index % 2 === 0 ? 'BRAND NEW 2026' : 'NEW BUILD',
              broker: item.agent?.name ? item.agent.name.toUpperCase() : 'PREMIER HOME BUILDER'
            }));

            setNewConstructions(formatted);
            return;
          }
        }
      } catch (err) {
        console.error('Failed to fetch new constructions from API:', err);
      }

      // LocalStorage Fallback
      const stored = localStorage.getItem('zillow_properties_list');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const formattedLocal = parsed.map((item, idx) => ({
              id: item.id || item.rawId,
              price: item.numericPrice || 850000,
              beds: Number(item.beds) || 4,
              baths: Number(item.baths) || 3.5,
              sqft: Number(item.sqft?.toString().replace(/,/g, '')) || 3200,
              address: item.location || item.title,
              image: item.image,
              status: idx % 2 === 0 ? 'BRAND NEW 2026' : 'NEW BUILD',
              broker: (item.agent || 'PREMIER HOME BUILDER').toUpperCase()
            }));
            setNewConstructions(formattedLocal);
          }
        } catch (e) {
          console.error('Error parsing local properties:', e);
        }
      }
      setLoading(false);
    };

    fetchNewConstructions();
  }, []);

  return (
    <div className="new-construction-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="new-construction-hero">
        <Container>
          <div className="d-inline-flex align-items-center gap-1 bg-white bg-opacity-25 px-3 py-1 rounded-pill mb-3">
            <Hammer size={16} /> Modern Communities
          </div>
          <h1 className="display-4 fw-bold mb-2">New Construction & Master Planned Communities</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Discover brand-new homes, customizable floor plans, and move-in ready new builds from top national home builders.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3 className="fw-bold text-dark mb-1">Newly Built Homes</h3>
              <p className="text-muted small mb-0">Brand-new builds synced with Admin real estate inventory ({newConstructions.length} Properties)</p>
            </div>
            <Badge bg="primary" className="px-3 py-2 fs-13">
              <Sparkles size={12} className="me-1" /> 2026 Builds
            </Badge>
          </div>

          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {newConstructions.map((home) => (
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

export default NewConstruction;
