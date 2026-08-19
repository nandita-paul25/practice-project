import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { PropertyCard } from './PropertyCard';
import { ChevronRight } from 'lucide-react';
import './Property.css';

export const PropertySection = ({ title, subtitle, properties, onSelectProperty }) => {
  return (
    <section className="py-5">
      <Container>
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h2 className="fw-bold text-dark mb-1">{title}</h2>
            {subtitle && <p className="text-muted mb-0 fs-6">{subtitle}</p>}
          </div>
          <a href="#see-all" className="text-decoration-none fw-semibold text-primary d-flex align-items-center gap-1">
            See all listings <ChevronRight size={18} />
          </a>
        </div>

        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {properties.map((property) => (
            <Col key={property.id}>
              <PropertyCard 
                property={property} 
                onClick={onSelectProperty} 
              />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};
