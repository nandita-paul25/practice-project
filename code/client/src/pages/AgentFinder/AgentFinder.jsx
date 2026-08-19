import React, { useState } from 'react';
import { Container, Row, Col, Form, InputGroup, Card, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Button } from '../../components/ui/Button';
import { Users, Search, Star, Phone, Mail, MapPin } from 'lucide-react';
import './AgentFinder.css';

const AGENTS_DATA = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    agency: 'Premier Premier Realty',
    location: 'Seattle, WA',
    rating: 4.9,
    reviews: 128,
    sales: '42 Homes Sold in 2026',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    specialty: 'Buyer & Seller Agent'
  },
  {
    id: 2,
    name: 'Michael Rodriguez',
    agency: 'Compass Luxury Real Estate',
    location: 'Los Angeles, CA',
    rating: 5.0,
    reviews: 210,
    sales: '68 Homes Sold in 2026',
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    specialty: 'Luxury Waterfront Homes'
  },
  {
    id: 3,
    name: 'Emily Chen',
    agency: 'Austin Urban Homes',
    location: 'Austin, TX',
    rating: 4.8,
    reviews: 95,
    sales: '35 Homes Sold in 2026',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    specialty: 'Relocation & First-time Buyers'
  }
];

export const AgentFinder = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="agent-finder-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="agent-hero">
        <Container>
          <Users size={44} className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">Find a Top Real Estate Agent</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto mb-4">
            Connect with top-rated local real estate agents who know your neighborhood inside and out.
          </p>

          <div className="bg-white p-3 rounded-4 shadow-lg mx-auto" style={{ maxWidth: '640px' }}>
            <InputGroup>
              <Form.Control
                type="text"
                placeholder="Search by Agent Name, City, or ZIP code"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="py-2 px-3 border-0 fs-6 shadow-none"
              />
              <Button variant="primary" size="md">
                <Search size={18} className="me-1" /> Search
              </Button>
            </InputGroup>
          </div>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <h3 className="fw-bold text-dark mb-4">Top Premier Agents Near You</h3>

          <Row xs={1} md={3} className="g-4">
            {AGENTS_DATA.map((agent) => (
              <Col key={agent.id}>
                <Card className="agent-card h-100 text-center">
                  <div className="position-relative d-inline-block mx-auto mb-3">
                    <img
                      src={agent.img}
                      alt={agent.name}
                      className="rounded-circle object-fit-cover shadow-sm"
                      style={{ width: '110px', height: '110px' }}
                    />
                    <Badge bg="success" className="position-absolute bottom-0 end-0 px-2 py-1">Verified</Badge>
                  </div>

                  <h4 className="fw-bold text-dark mb-1">{agent.name}</h4>
                  <div className="text-primary small fw-semibold mb-2">{agent.agency}</div>

                  <div className="d-flex align-items-center justify-content-center gap-1 text-warning mb-2 small fw-bold">
                    <Star size={16} fill="#ffc107" />
                    <span className="text-dark">{agent.rating}</span>
                    <span className="text-muted font-normal">({agent.reviews} reviews)</span>
                  </div>

                  <div className="text-muted small mb-3 d-flex align-items-center justify-content-center gap-1">
                    <MapPin size={14} /> {agent.location}
                  </div>

                  <Badge bg="light" className="text-dark border px-3 py-2 mb-4 d-inline-block">
                    {agent.sales}
                  </Badge>

                  <div className="d-flex gap-2">
                    <Button variant="outline" size="sm" className="w-50 d-flex align-items-center justify-content-center gap-1">
                      <Phone size={14} /> Call
                    </Button>
                    <Button variant="primary" size="sm" className="w-50 d-flex align-items-center justify-content-center gap-1">
                      <Mail size={14} /> Contact
                    </Button>
                  </div>
                </Card>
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

export default AgentFinder;
