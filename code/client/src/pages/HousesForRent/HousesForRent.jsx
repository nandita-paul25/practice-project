import React, { useState } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Home } from 'lucide-react';
import './HousesForRent.css';

const HOUSES_RENT_DATA = [
  {
    id: 801,
    price: 3800,
    beds: 4,
    baths: 3,
    sqft: 2500,
    address: '108 Westlake Dr, Austin, TX 78746',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    status: 'HOUSE FOR RENT',
    broker: 'TEXAS HOMES RENTAL'
  },
  {
    id: 802,
    price: 4200,
    beds: 4,
    baths: 3.5,
    sqft: 2800,
    address: '450 Pine Forest Rd, Atlanta, GA 30327',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    status: 'SINGLE FAMILY RENTAL',
    broker: 'PROGRESS RESIDENTIAL'
  }
];

export const HousesForRent = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="houses-for-rent-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="houses-rent-hero">
        <Container>
          <Home size={40} className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">Single Family Houses For Rent</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Rent spacious single-family homes with yards, garages, and pet-friendly policies.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold text-dark mb-0">Houses For Rent</h3>
            <Badge bg="success" className="px-3 py-2">Private Yards & Garages</Badge>
          </div>

          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {HOUSES_RENT_DATA.map((house) => (
              <Col key={house.id}>
                <PropertyCard property={house} />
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

export default HousesForRent;
