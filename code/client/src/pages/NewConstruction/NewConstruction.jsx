import React, { useState } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Sparkles, Hammer } from 'lucide-react';
import './NewConstruction.css';

const NEW_CONSTRUCTION_DATA = [
  {
    id: 501,
    price: 975000,
    beds: 5,
    baths: 4.5,
    sqft: 3600,
    address: '502 Construction Way, Austin, TX 78738',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
    status: 'BRAND NEW 2026',
    broker: 'TOLL BROTHERS HOMES'
  },
  {
    id: 502,
    price: 780000,
    beds: 4,
    baths: 3,
    sqft: 2900,
    address: '110 Innovation Drive, Raleigh, NC 27601',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    status: 'NEW BUILD',
    broker: 'LENNAR HOMES'
  }
];

export const NewConstruction = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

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
            <h3 className="fw-bold text-dark mb-0">Newly Built Homes</h3>
            <Badge bg="primary" className="px-3 py-2">
              <Sparkles size={12} className="me-1" /> 2026 Builds
            </Badge>
          </div>

          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {NEW_CONSTRUCTION_DATA.map((home) => (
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
