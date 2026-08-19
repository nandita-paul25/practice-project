import React, { useState } from 'react';
import { Container, Row, Col, Card, Badge, Accordion } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Button } from '../../components/ui/Button';
import { Megaphone, Target, BarChart2, CheckCircle, Star, Users, ShieldCheck } from 'lucide-react';
import './Advertise.css';

const TESTIMONIALS = [
  {
    name: 'David Miller',
    role: 'Premier Agent in Seattle, WA',
    text: 'Zillow Premier Agent boosted my active buyer leads by 300% in the first quarter. The ROI is unmatched.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80'
  },
  {
    name: 'Amanda Brooks',
    role: 'Managing Broker in Austin, TX',
    text: 'Connecting with ready-to-buy clients directly on active listing pages transformed our team pipeline.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
  }
];

export const Advertise = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="advertise-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="advertise-hero">
        <Container>
          <Megaphone size={44} className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">Advertise on Zillow</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Connect with millions of active homebuyers, sellers, and renters looking for agents and properties.
          </p>
        </Container>
      </section>

      {/* Metrics Banner */}
      <section className="py-5 bg-white border-bottom text-center">
        <Container>
          <Row xs={1} md={3} className="g-4">
            <Col>
              <div className="p-3">
                <div className="display-4 fw-bold text-primary">200M+</div>
                <div className="text-muted small fw-semibold uppercase mt-1">Monthly Active Visitors</div>
              </div>
            </Col>
            <Col>
              <div className="p-3">
                <div className="display-4 fw-bold text-primary">80%</div>
                <div className="text-muted small fw-semibold uppercase mt-1">Visitors Planning to Buy/Rent</div>
              </div>
            </Col>
            <Col>
              <div className="p-3">
                <div className="display-4 fw-bold text-primary">#1</div>
                <div className="text-muted small fw-semibold uppercase mt-1">Most Visited Real Estate Network</div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Advertising Packages */}
      <section className="py-5">
        <Container>
          <div className="text-center max-w-700 mx-auto mb-5">
            <h2 className="fw-bold text-dark fs-2 mb-2">Advertising Solutions</h2>
            <p className="text-secondary fs-6">Tailored marketing programs for real estate agents, brokers, and landlords.</p>
          </div>

          <Row xs={1} md={3} className="g-4 mb-5">
            <Col>
              <Card className="ad-package-card text-center">
                <Badge bg="primary" className="mb-3 px-3 py-2 text-uppercase">For Premier Agents</Badge>
                <h4 className="fw-bold text-dark mb-2">Premier Agent®</h4>
                <p className="text-secondary small mb-4">
                  Get featured on active home listings in your ZIP codes and receive buyer inquiries directly.
                </p>
                <Button variant="primary" size="md">Start Agent Ads</Button>
              </Card>
            </Col>

            <Col>
              <Card className="ad-package-card text-center">
                <Badge bg="success" className="mb-3 px-3 py-2 text-uppercase">For Multifamily</Badge>
                <h4 className="fw-bold text-dark mb-2">Rental Network Ads</h4>
                <p className="text-secondary small mb-4">
                  Promote large apartment buildings across Zillow, Trulia, and HotPads with 3D virtual tours.
                </p>
                <Button variant="primary" size="md">List Apartment Building</Button>
              </Card>
            </Col>

            <Col>
              <Card className="ad-package-card text-center">
                <Badge bg="warning" className="mb-3 px-3 py-2 text-uppercase">For Lenders</Badge>
                <h4 className="fw-bold text-dark mb-2">Custom Brand Ads</h4>
                <p className="text-secondary small mb-4">
                  High-impact display ads for mortgage lenders, title companies, and home service brands.
                </p>
                <Button variant="primary" size="md">Contact Media Sales</Button>
              </Card>
            </Col>
          </Row>

          {/* Testimonials Section */}
          <div className="mt-5 pt-4">
            <h3 className="fw-bold text-dark text-center mb-4">What Our Advertising Partners Say</h3>
            <Row xs={1} md={2} className="g-4">
              {TESTIMONIALS.map((t, idx) => (
                <Col key={idx}>
                  <Card className="p-4 rounded-4 border shadow-sm">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <img src={t.img} alt={t.name} className="rounded-circle object-fit-cover" style={{ width: '54px', height: '54px' }} />
                      <div>
                        <h5 className="fw-bold text-dark mb-0">{t.name}</h5>
                        <span className="text-primary small fw-semibold">{t.role}</span>
                      </div>
                    </div>
                    <p className="text-secondary italic mb-2">"{t.text}"</p>
                    <div className="text-warning small d-flex gap-1">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} size={16} fill="#ffc107" />
                      ))}
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        </Container>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-5 bg-light border-top">
        <Container style={{ maxWidth: '800px' }}>
          <h3 className="fw-bold text-dark text-center mb-4">Advertising FAQs</h3>
          <Accordion defaultActiveKey="0">
            <Accordion.Item eventKey="0">
              <Accordion.Header>How does Zillow Premier Agent work?</Accordion.Header>
              <Accordion.Body className="text-secondary">
                Premier Agent places your profile and contact info alongside active home listings in your chosen target ZIP codes, connecting you with buyers who are actively searching for representation.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="1">
              <Accordion.Header>How is advertising pricing calculated?</Accordion.Header>
              <Accordion.Body className="text-secondary">
                Pricing is based on market share in specific ZIP codes and local buyer demand. You can set flexible monthly budgets tailored to your business goals.
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Container>
      </section>

      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default Advertise;
