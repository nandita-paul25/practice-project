import React, { useState } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { AlertTriangle } from 'lucide-react';
import './Foreclosures.css';

const FORECLOSURE_DATA = [
  {
    id: 301,
    price: 390000,
    beds: 3,
    baths: 2,
    sqft: 1750,
    address: '405 Oak Ridge Lane, Atlanta, GA 30309',
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=600&q=80',
    status: 'FORECLOSURE',
    broker: 'BANK OWNED REO'
  },
  {
    id: 302,
    price: 460000,
    beds: 4,
    baths: 2.5,
    sqft: 2100,
    address: '1209 Sycamore St, Phoenix, AZ 85001',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    status: 'PRE-FORECLOSURE',
    broker: 'AUCTION LISTING'
  }
];

export const Foreclosures = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="foreclosures-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="foreclosures-hero">
        <Container>
          <Badge bg="danger" className="px-3 py-2 text-uppercase mb-2">Exclusive Deals</Badge>
          <h1 className="display-4 fw-bold mb-2">Foreclosed & Bank-Owned Homes</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Find bank-owned REO properties, pre-foreclosures, and auction listings at below-market prices.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <div className="alert alert-warning d-flex align-items-center gap-2 mb-4" role="alert">
            <AlertTriangle size={20} className="text-warning flex-shrink-0" />
            <div>
              <strong>Foreclosure Notice:</strong> Bank-owned homes often sell quickly. Register to get instant notifications when new foreclosures hit the market.
            </div>
          </div>

          <h3 className="fw-bold text-dark mb-4">Current Foreclosure Listings</h3>

          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {FORECLOSURE_DATA.map((home) => (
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
