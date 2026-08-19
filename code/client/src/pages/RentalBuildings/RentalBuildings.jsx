import React, { useState } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Building2 } from 'lucide-react';
import './RentalBuildings.css';

const RENTAL_BUILDINGS_DATA = [
  {
    id: 601,
    price: 3400,
    beds: 2,
    baths: 2,
    sqft: 1150,
    address: '200 Park Ave Luxury Towers, New York, NY 10166',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
    status: 'MANAGED BUILDING',
    broker: 'EQUITY RESIDENTIAL'
  },
  {
    id: 602,
    price: 2850,
    beds: 1,
    baths: 1,
    sqft: 820,
    address: '500 N Michigan Ave Skyline Apartments, Chicago, IL 60611',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
    status: 'MANAGED BUILDING',
    broker: 'AVALONBAY COMMUNITIES'
  }
];

export const RentalBuildings = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="rental-buildings-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="rentals-hero">
        <Container>
          <Building2 size={40} className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">Top Luxury Rental Buildings</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Explore premier apartment communities with world-class amenities, concierge services, and online applications.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold text-dark mb-0">Verified Apartment Complexes</h3>
            <Badge bg="primary" className="px-3 py-2">Verified Communities</Badge>
          </div>

          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {RENTAL_BUILDINGS_DATA.map((building) => (
              <Col key={building.id}>
                <PropertyCard property={building} />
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

export default RentalBuildings;
