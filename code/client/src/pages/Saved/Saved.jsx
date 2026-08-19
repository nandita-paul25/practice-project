import React, { useState } from 'react';
import { Container, Row, Col, Nav, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Heart, Search } from 'lucide-react';
import './Saved.css';

const SAVED_HOMES = [
  {
    id: 901,
    price: 685000,
    beds: 4,
    baths: 3,
    sqft: 2450,
    address: '742 Evergreen Terrace, Springfield, OR 97477',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    status: 'SAVED',
    broker: 'REALTY ONE GROUP'
  },
  {
    id: 902,
    price: 1250000,
    beds: 5,
    baths: 4.5,
    sqft: 3800,
    address: '1042 Ocean Drive, Malibu, CA 90265',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
    status: 'SAVED',
    broker: 'COMPASS REAL ESTATE'
  }
];

export const Saved = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('homes');

  return (
    <div className="saved-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="saved-hero">
        <Container>
          <Heart size={44} fill="#ffffff" className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">Your Saved Homes & Searches</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Keep track of your favorite properties and get instant alerts when prices drop.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <Nav variant="tabs" defaultActiveKey="homes" className="mb-4">
            <Nav.Item>
              <Nav.Link 
                active={activeTab === 'homes'} 
                onClick={() => setActiveTab('homes')}
                className="fw-bold px-4 py-2"
              >
                Saved Homes ({SAVED_HOMES.length})
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link 
                active={activeTab === 'searches'} 
                onClick={() => setActiveTab('searches')}
                className="fw-bold px-4 py-2"
              >
                Saved Searches (1)
              </Nav.Link>
            </Nav.Item>
          </Nav>

          {activeTab === 'homes' ? (
            <Row xs={1} sm={2} md={3} lg={4} className="g-4">
              {SAVED_HOMES.map((home) => (
                <Col key={home.id}>
                  <PropertyCard property={home} />
                </Col>
              ))}
            </Row>
          ) : (
            <div className="p-4 bg-light rounded-4 border">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <Search size={18} className="text-primary" />
                    <h5 className="fw-bold text-dark mb-0">Seattle, WA 3+ Beds Under $800K</h5>
                  </div>
                  <div className="text-muted small">Instant Email Alerts Enabled</div>
                </div>
                <Badge bg="primary" className="px-3 py-2">Active Alert</Badge>
              </div>
            </div>
          )}
        </Container>
      </section>

      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default Saved;
