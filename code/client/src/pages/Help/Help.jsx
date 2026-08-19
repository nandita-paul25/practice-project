import React, { useState } from 'react';
import { Container, Row, Col, Form, InputGroup, Card, Accordion } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Button } from '../../components/ui/Button';
import { HelpCircle, Search, Home, Key, DollarSign, MessageSquare, PhoneCall, Mail } from 'lucide-react';
import './Help.css';

export const Help = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="help-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="help-hero">
        <Container>
          <HelpCircle size={44} className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">How can we help you?</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto mb-4">
            Search our knowledge base or browse support topics below.
          </p>

          <div className="bg-white p-3 rounded-4 shadow-lg mx-auto" style={{ maxWidth: '640px' }}>
            <InputGroup>
              <Form.Control
                type="text"
                placeholder="Search help articles, e.g. 'How to claim my home'"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="py-2 px-3 border-0 fs-6 shadow-none"
              />
              <button className="btn btn-primary px-4 rounded-3 d-flex align-items-center" style={{ backgroundColor: '#006aff' }}>
                <Search size={18} />
              </button>
            </InputGroup>
          </div>
        </Container>
      </section>

      {/* Help Topics */}
      <section className="py-5">
        <Container>
          <h3 className="fw-bold text-dark mb-4">Browse Support Categories</h3>

          <Row xs={1} md={3} className="g-4 mb-5">
            <Col>
              <Card className="help-topic-card">
                <Home size={28} className="text-primary mb-3" />
                <h5 className="fw-bold text-dark mb-2">Buying a Home</h5>
                <p className="text-secondary small mb-0">
                  How to search listings, schedule tours, contact agents, and understand Zestimate® calculations.
                </p>
              </Card>
            </Col>

            <Col>
              <Card className="help-topic-card">
                <Key size={28} className="text-success mb-3" />
                <h5 className="fw-bold text-dark mb-2">Renting & Applications</h5>
                <p className="text-secondary small mb-0">
                  Submitting rental applications, credit checks, online rent payments, and landlord messaging.
                </p>
              </Card>
            </Col>

            <Col>
              <Card className="help-topic-card">
                <DollarSign size={28} className="text-warning mb-3" />
                <h5 className="fw-bold text-dark mb-2">Selling & Claiming</h5>
                <p className="text-secondary small mb-0">
                  Claiming home ownership, editing home details, listing FSBO, and managing buyer inquiries.
                </p>
              </Card>
            </Col>
          </Row>

          {/* Popular Help Articles Accordion */}
          <div className="max-w-800 mx-auto mt-4">
            <h3 className="fw-bold text-dark text-center mb-4">Popular Help Articles</h3>
            <Accordion defaultActiveKey="0">
              <Accordion.Item eventKey="0">
                <Accordion.Header>How do I claim my home on Zillow?</Accordion.Header>
                <Accordion.Body className="text-secondary">
                  Search for your property address, click on your home's detail page, select "Unlock Home" or "Claim This Home", and verify your ownership through public record or document upload.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="1">
                <Accordion.Header>How is a Zestimate® home value calculated?</Accordion.Header>
                <Accordion.Body className="text-secondary">
                  The Zestimate is calculated using proprietary algorithms that process millions of public real estate records, recent sales comps, tax assessments, and user-submitted home details.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="2">
                <Accordion.Header>How do I report a fraudulent or scam listing?</Accordion.Header>
                <Accordion.Body className="text-secondary">
                  If you notice a suspicious listing or landlord requesting wire transfers, click the "Report Listing" link on the property details page or contact our Customer Support Team immediately.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>
        </Container>
      </section>

      {/* Still Need Help Contact Widget */}
      <section className="py-5 bg-light border-top text-center">
        <Container>
          <h3 className="fw-bold text-dark mb-2">Still Need Help?</h3>
          <p className="text-secondary mb-4">Our Customer Care team is available 7 days a week.</p>

          <Row xs={1} md={3} className="g-4 max-w-900 mx-auto">
            <Col>
              <Card className="p-4 rounded-4 border-0 shadow-sm h-100">
                <MessageSquare size={32} className="text-primary mx-auto mb-2" />
                <h5 className="fw-bold text-dark mb-1">Live Chat Support</h5>
                <p className="text-muted small mb-3">Chat with our online support specialists.</p>
                <Button variant="outline" size="sm">Start Chat</Button>
              </Card>
            </Col>
            <Col>
              <Card className="p-4 rounded-4 border-0 shadow-sm h-100">
                <Mail size={32} className="text-success mx-auto mb-2" />
                <h5 className="fw-bold text-dark mb-1">Submit a Ticket</h5>
                <p className="text-muted small mb-3">Send us a detailed message with screenshots.</p>
                <Button variant="outline" size="sm">Submit Ticket</Button>
              </Card>
            </Col>
            <Col>
              <Card className="p-4 rounded-4 border-0 shadow-sm h-100">
                <PhoneCall size={32} className="text-warning mx-auto mb-2" />
                <h5 className="fw-bold text-dark mb-1">Agent Helpline</h5>
                <p className="text-muted small mb-3">Dedicated support line for Premier Agents.</p>
                <Button variant="outline" size="sm">Call Agent Line</Button>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default Help;
