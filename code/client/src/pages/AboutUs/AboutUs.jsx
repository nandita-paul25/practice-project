import React, { useState } from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Button } from '../../components/ui/Button';
import { 
  Users, 
  ShieldCheck, 
  Award, 
  Target, 
  Sparkles, 
  Building2, 
  Globe, 
  ArrowRight, 
  HeartHandshake,
  CheckCircle2
} from 'lucide-react';
import './AboutUs.css';

const LEADERSHIP_TEAM = [
  {
    name: 'Rich Barton',
    role: 'Co-Founder & CEO',
    bio: 'Pioneered online real estate transparency, founding Zillow to give consumers equal access to home data.',
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    tag: 'Co-Founder'
  },
  {
    name: 'Jeremy Wacksman',
    role: 'President & COO',
    bio: 'Drives product innovation, engineering excellence, and customer experience across Zillow Group brands.',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    tag: 'Leadership'
  },
  {
    name: 'Susan Daimler',
    role: 'President of Zillow',
    bio: 'Leads partner agent operations, premier agent growth, and marketplace strategy nationwide.',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    tag: 'Executive'
  }
];

const STATS_DATA = [
  { number: '200M+', label: 'Monthly Active Visitors', icon: Users, color: '#006aff' },
  { number: '135M+', label: 'Homes in Database', icon: Building2, color: '#10b981' },
  { number: '80K+', label: 'Premier Partner Agents', icon: HeartHandshake, color: '#f59e0b' },
  { number: '2006', label: 'Founded in Seattle, WA', icon: Globe, color: '#6366f1' },
];

export const AboutUs = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="about-us-page bg-light">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      {/* Hero Section */}
      <section className="about-hero position-relative overflow-hidden py-5">
        <div className="hero-bg-glow"></div>
        <Container className="position-relative z-1 text-center text-white py-5">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill hero-badge mb-3">
            <Sparkles size={16} className="text-warning" />
            <span className="fw-semibold fs-14">About Zillow Group</span>
          </div>

          <h1 className="display-4 fw-extrabold mb-3 text-white">
            Reimagining <span className="hero-highlight">Real Estate</span> For Everyone
          </h1>
          <p className="fs-5 opacity-90 max-w-750 mx-auto mb-4 leading-relaxed">
            Zillow is transforming how people buy, sell, rent, and finance homes. We turn real estate data into actionable insights for millions of households every single day.
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Button variant="primary" size="lg" onClick={() => navigate('/buy')}>
              Explore Homes <ArrowRight size={18} className="ms-1" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/agent-finder')}>
              Find an Agent
            </Button>
          </div>
        </Container>
      </section>

      {/* Stats Counter Section */}
      <section className="py-5 bg-white border-bottom shadow-sm position-relative z-2">
        <Container>
          <Row className="g-4">
            {STATS_DATA.map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <Col key={idx} xs={6} md={3}>
                  <div className="about-stat-box text-center p-4 rounded-4 border bg-white h-100">
                    <div 
                      className="stat-icon-wrapper mb-3 mx-auto rounded-circle d-flex align-items-center justify-content-center"
                      style={{ backgroundColor: `${stat.color}15`, color: stat.color, width: '56px', height: '56px' }}
                    >
                      <IconComp size={28} />
                    </div>
                    <div className="stat-number fw-extrabold" style={{ color: stat.color }}>{stat.number}</div>
                    <div className="stat-label text-muted small fw-semibold text-uppercase mt-1">{stat.label}</div>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      {/* Our Mission Split Section */}
      <section className="py-5 my-3">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <div className="mission-image-wrapper position-relative rounded-4 overflow-hidden shadow-lg border">
                <img 
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" 
                  alt="Modern Zillow Home" 
                  className="w-100 h-100 object-fit-cover"
                  style={{ minHeight: '380px' }}
                />
                <div className="mission-floating-badge bg-white p-3 rounded-3 shadow border position-absolute bottom-0 start-0 m-4">
                  <div className="d-flex align-items-center gap-2">
                    <CheckCircle2 size={24} className="text-success" />
                    <div>
                      <div className="fw-bold text-dark fs-14">Verified Data Standards</div>
                      <div className="micro-text text-muted">MLS Direct Feed Synchronization</div>
                    </div>
                  </div>
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <div className="ps-lg-3">
                <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill fw-bold text-uppercase mb-3 fs-13">
                  Our Mission & Purpose
                </span>
                <h2 className="display-6 fw-bold text-dark mb-3">
                  Giving You the Power to Move Forward
                </h2>
                <p className="text-secondary fs-6 mb-4 leading-relaxed">
                  Whether you are buying your first condo, renting a city apartment, or selling a cherished family home, Zillow connects all the dots under one roof with transparent data and verified partners.
                </p>

                <div className="d-flex flex-column gap-3 mb-4">
                  <div className="d-flex align-items-start gap-3">
                    <div className="bg-primary text-white p-2 rounded-3 mt-1">
                      <Target size={20} />
                    </div>
                    <div>
                      <h5 className="fw-bold text-dark mb-1">Consumer-First Innovation</h5>
                      <p className="text-muted small mb-0">We pioneered Zestimates® and interactive 3D home tours so you make confident decisions.</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="bg-success text-white p-2 rounded-3 mt-1">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <h5 className="fw-bold text-dark mb-1">Empowering Local Communities</h5>
                      <p className="text-muted small mb-0">We partner with over 80,000 top local real estate professionals to deliver seamless guidance.</p>
                    </div>
                  </div>
                </div>

                <Button variant="primary" size="md" onClick={() => navigate('/help')}>
                  Learn About Our Services
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Core Values Section */}
      <section className="py-5 bg-white border-top border-bottom">
        <Container>
          <div className="text-center max-w-700 mx-auto mb-5">
            <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill fw-bold text-uppercase mb-2 fs-13">
              Guiding Principles
            </span>
            <h2 className="display-6 fw-bold text-dark mb-2">Our Core Values</h2>
            <p className="text-secondary fs-6">The beliefs that drive our culture, engineering, and partner relationships.</p>
          </div>

          <Row xs={1} md={3} className="g-4">
            <Col>
              <Card className="p-4 rounded-4 border-1 shadow-sm text-center h-100 value-card">
                <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle d-inline-flex mx-auto mb-3">
                  <Users size={32} />
                </div>
                <h4 className="fw-bold text-dark mb-2">Customers are Our Compass</h4>
                <p className="text-secondary small mb-0">We relentlessly advocate for the consumer and put user trust at the center of every product decision.</p>
              </Card>
            </Col>
            <Col>
              <Card className="p-4 rounded-4 border-1 shadow-sm text-center h-100 value-card">
                <div className="bg-success bg-opacity-10 text-success p-3 rounded-circle d-inline-flex mx-auto mb-3">
                  <ShieldCheck size={32} />
                </div>
                <h4 className="fw-bold text-dark mb-2">Transparency & Integrity</h4>
                <p className="text-secondary small mb-0">We unlock real estate data to give buyers, sellers, and renters equal access to accurate information.</p>
              </Card>
            </Col>
            <Col>
              <Card className="p-4 rounded-4 border-1 shadow-sm text-center h-100 value-card">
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
      <section className="py-5">
        <Container>
          <div className="text-center max-w-700 mx-auto mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill fw-bold text-uppercase mb-2 fs-13">
              Leadership
            </span>
            <h2 className="display-6 fw-bold text-dark mb-2">Executive Leadership</h2>
            <p className="text-secondary fs-6">Meet the visionary team guiding Zillow's mission to make home real for everyone.</p>
          </div>

          <Row xs={1} md={3} className="g-4">
            {LEADERSHIP_TEAM.map((member, idx) => (
              <Col key={idx}>
                <Card className="h-100 border-1 rounded-4 overflow-hidden text-center p-4 shadow-sm leader-card">
                  <div className="position-relative d-inline-block mx-auto mb-3">
                    <Card.Img
                      variant="top"
                      src={member.img}
                      className="rounded-circle object-fit-cover shadow-sm border border-3 border-white"
                      style={{ width: '130px', height: '130px' }}
                    />
                    <Badge bg="primary" className="position-absolute bottom-0 start-50 translate-middle-x px-2 py-1 fs-11">
                      {member.tag}
                    </Badge>
                  </div>
                  <Card.Body className="p-0">
                    <Card.Title className="fw-bold text-dark fs-5 mb-1">{member.name}</Card.Title>
                    <div className="text-primary small fw-semibold mb-3">{member.role}</div>
                    <Card.Text className="text-secondary small line-height-base">{member.bio}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Call To Action Banner */}
      <section className="py-5 bg-dark text-white text-center rounded-top-5 mt-4 position-relative overflow-hidden">
        <Container className="py-4 position-relative z-1">
          <h2 className="display-6 fw-extrabold mb-3 text-white">Ready to Find Your Next Home?</h2>
          <p className="fs-5 opacity-75 max-w-700 mx-auto mb-4">
            Browse millions of active listings, connect with top local agents, or estimate your home value in seconds.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Button variant="primary" size="lg" onClick={() => navigate('/buy')}>
              Start Searching Homes
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/sell')}>
              Get Home Estimate
            </Button>
          </div>
        </Container>
      </section>

      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default AboutUs;
