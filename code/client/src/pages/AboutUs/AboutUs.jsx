import React, { useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Heart, Users, Target, Shield, Award } from 'lucide-react';
import './AboutUs.css';

const LEADERSHIP_TEAM = [
  {
    name: 'Rich Barton',
    role: 'Co-Founder & CEO',
    bio: 'Pioneered online real estate and founded Zillow to empower consumers with transparent home data.',
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Jeremy Wacksman',
    role: 'President & Chief Operating Officer',
    bio: 'Leads product strategy, marketing, and technology innovations across the Zillow Group portfolio.',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Susan Daimler',
    role: 'President of Zillow',
    bio: 'Oversees agent marketplace operations and premier partner growth nationwide.',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
  }
];

export const AboutUs = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="about-us-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      {/* Hero Section */}
      <section className="about-hero">
        <Container>
          <span className="badge bg-primary bg-opacity-25 text-primary px-3 py-2 text-uppercase mb-3 fw-bold">
            About Zillow Group
          </span>
          <h1 className="display-3 fw-bold mb-3 text-dark">Reimagining Real Estate</h1>
          <p className="fs-5 text-secondary max-w-800 mx-auto leading-relaxed">
            Zillow is transforming how people buy, sell, rent, and finance homes. We turn real estate data into actionable insights for millions of households every day.
          </p>
        </Container>
      </section>

      {/* Stats Counter Section */}
      <section className="py-5 bg-white border-top border-bottom">
        <Container>
          <Row className="text-center g-4">
            <Col xs={6} md={3}>
              <div className="display-4 fw-bold text-primary">200M+</div>
              <div className="text-muted small fw-semibold uppercase mt-1">Average Monthly Users</div>
            </Col>
            <Col xs={6} md={3}>
              <div className="display-4 fw-bold text-primary">135M+</div>
              <div className="text-muted small fw-semibold uppercase mt-1">Homes in Database</div>
            </Col>
            <Col xs={6} md={3}>
              <div className="display-4 fw-bold text-primary">80K+</div>
              <div className="text-muted small fw-semibold uppercase mt-1">Partner Real Estate Agents</div>
            </Col>
            <Col xs={6} md={3}>
              <div className="display-4 fw-bold text-primary">2006</div>
              <div className="text-muted small fw-semibold uppercase mt-1">Founded in Seattle</div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Core Values Section */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="fw-bold text-dark fs-2 text-center mb-5">Our Core Values</h2>

          <Row xs={1} md={3} className="g-4">
            <Col>
              <Card className="p-4 rounded-4 border-0 shadow-sm text-center h-100">
                <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle d-inline-flex mx-auto mb-3">
                  <Users size={32} />
                </div>
                <h4 className="fw-bold text-dark mb-2">Customers are our Compass</h4>
                <p className="text-secondary small mb-0">We relentlessly advocate for the consumer and put user trust at the center of every product decision.</p>
              </Card>
            </Col>
            <Col>
              <Card className="p-4 rounded-4 border-0 shadow-sm text-center h-100">
                <div className="bg-success bg-opacity-10 text-success p-3 rounded-circle d-inline-flex mx-auto mb-3">
                  <Shield size={32} />
                </div>
                <h4 className="fw-bold text-dark mb-2">Transparency & Integrity</h4>
                <p className="text-secondary small mb-0">We unlock real estate data to give buyers, sellers, and renters equal access to accurate information.</p>
              </Card>
            </Col>
            <Col>
              <Card className="p-4 rounded-4 border-0 shadow-sm text-center h-100">
                <div className="bg-warning bg-opacity-10 text-warning p-3 rounded-circle d-inline-flex mx-auto mb-3">
                  <Award size={32} />
                </div>
                <h4 className="fw-bold text-dark mb-2">Better Together</h4>
                <p className="text-secondary small mb-0">We build inclusive teams and partner with top agents and lenders to deliver seamless home journeys.</p>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Executive Leadership Team */}
      <section className="py-5 bg-white">
        <Container>
          <div className="text-center max-w-700 mx-auto mb-5">
            <h2 className="fw-bold text-dark fs-2 mb-2">Executive Leadership</h2>
            <p className="text-secondary fs-6">Meet the team guiding Zillow's mission to make home real for everyone.</p>
          </div>

          <Row xs={1} md={3} className="g-4">
            {LEADERSHIP_TEAM.map((member, idx) => (
              <Col key={idx}>
                <Card className="h-100 border-1 rounded-4 overflow-hidden text-center p-3 shadow-sm">
                  <Card.Img
                    variant="top"
                    src={member.img}
                    className="rounded-circle mx-auto mt-3 object-fit-cover shadow-sm"
                    style={{ width: '130px', height: '130px' }}
                  />
                  <Card.Body>
                    <Card.Title className="fw-bold text-dark fs-5 mb-1">{member.name}</Card.Title>
                    <div className="text-primary small fw-semibold mb-3">{member.role}</div>
                    <Card.Text className="text-secondary small">{member.bio}</Card.Text>
                  </Card.Body>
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

export default AboutUs;
