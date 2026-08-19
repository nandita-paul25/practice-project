import React, { useState } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Home } from 'lucide-react';
import './ApartmentsForRent.css';

const APARTMENTS_DATA = [
  {
    id: 701,
    price: 2600,
    beds: 2,
    baths: 1,
    sqft: 900,
    address: '410 Sutter St Apt 3A, San Francisco, CA 94108',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
    status: 'APARTMENT FOR RENT',
    broker: 'BAY AREA RENTALS'
  },
  {
    id: 702,
    price: 3100,
    beds: 2,
    baths: 2,
    sqft: 1050,
    address: '780 NW 1st Ave Unit 12, Miami, FL 33136',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80',
    status: 'PET FRIENDLY',
    broker: 'MIAMI REALTY'
  }
];

export const ApartmentsForRent = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="apartments-for-rent-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="apartments-hero">
        <Container>
          <h1 className="display-4 fw-bold mb-2">Apartments For Rent</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Find apartment listings with 3D virtual tours, verified reviews, and instant online applications.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold text-dark mb-0">Featured Apartments</h3>
            <Badge bg="success" className="px-3 py-2">Instant Apply</Badge>
          </div>

          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {APARTMENTS_DATA.map((apt) => (
              <Col key={apt.id}>
                <PropertyCard property={apt} />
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

export default ApartmentsForRent;
