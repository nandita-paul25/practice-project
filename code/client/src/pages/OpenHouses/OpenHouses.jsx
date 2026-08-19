import React, { useState } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Calendar, Clock } from 'lucide-react';
import './OpenHouses.css';

const OPEN_HOUSE_DATA = [
  {
    id: 401,
    price: 820000,
    beds: 4,
    baths: 3,
    sqft: 2800,
    address: '915 Highland Ave, Denver, CO 80202',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    status: 'OPEN SAT 1-4PM',
    broker: 'KENTWOOD REAL ESTATE'
  },
  {
    id: 402,
    price: 645000,
    beds: 3,
    baths: 2.5,
    sqft: 2150,
    address: '320 Maple St, Portland, OR 97201',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    status: 'OPEN SUN 2-5PM',
    broker: 'HASSON COMPANY'
  }
];

export const OpenHouses = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="open-houses-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="open-houses-hero">
        <Container>
          <div className="d-inline-flex align-items-center gap-1 bg-white bg-opacity-25 px-3 py-1 rounded-pill mb-3">
            <Calendar size={16} /> Weekend Schedule
          </div>
          <h1 className="display-4 fw-bold mb-2">Upcoming Open Houses Near You</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Tour homes in person this weekend. View dates, times, and RSVP to meet local agents.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold text-dark mb-0">Open Houses This Weekend</h3>
            <Badge bg="success" className="px-3 py-2">
              <Clock size={12} className="me-1" /> Live Schedules
            </Badge>
          </div>

          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {OPEN_HOUSE_DATA.map((home) => (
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

export default OpenHouses;
