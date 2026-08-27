import React from 'react';
import { Container, Card, Row, Col, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { MapPin, Navigation } from 'lucide-react';
import { Button } from '../ui/Button';
import './MapPreviewModal.css';

export const MapPreviewModal = () => {
  const navigate = useNavigate();

  return (
    <section className="py-4">
      <Container>
        <Card 
          className="border-0 rounded-4 overflow-hidden shadow-lg p-4 text-white"
          style={{ background: 'linear-gradient(135deg, #092c4c 0%, #006aff 100%)' }}
        >
          <Row className="align-items-center g-4 p-2">
            <Col lg={7}>
              <h2 className="fw-bold display-6 mb-3">Search listings on an interactive map</h2>
              <p className="fs-6 opacity-75 mb-4 leading-relaxed">
                Explore homes by neighborhood boundaries, school districts, commute times, and price drops in real-time.
              </p>
              <Button 
                variant="secondary" 
                size="lg"
                onClick={() => navigate('/buy')}
              >
                <Navigation size={18} className="me-2" />
                Open Map View
              </Button>
            </Col>

            <Col lg={5}>
              <div 
                className="map-banner-preview position-relative rounded-3 overflow-hidden shadow border border-2 border-white border-opacity-25" 
                style={{ height: '240px', cursor: 'pointer' }}
                onClick={() => navigate('/buy')}
              >
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80" 
                  alt="Interactive Map Preview" 
                  className="w-100 h-100 object-fit-cover"
                />
                <Badge bg="white" className="text-primary position-absolute shadow px-2 py-1 fw-bold rounded-pill" style={{ top: '35%', left: '30%' }}>
                  <MapPin size={12} fill="#006aff" className="me-1" /> $450K
                </Badge>
                <Badge bg="white" className="text-primary position-absolute shadow px-2 py-1 fw-bold rounded-pill" style={{ top: '60%', left: '70%' }}>
                  <MapPin size={12} fill="#006aff" className="me-1" /> $820K
                </Badge>
                <Badge bg="white" className="text-primary position-absolute shadow px-2 py-1 fw-bold rounded-pill" style={{ top: '45%', left: '55%' }}>
                  <MapPin size={12} fill="#006aff" className="me-1" /> $1.2M
                </Badge>
              </div>
            </Col>
          </Row>
        </Card>
      </Container>
    </section>
  );
};
