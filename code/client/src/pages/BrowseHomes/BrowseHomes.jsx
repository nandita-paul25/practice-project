import React, { useState } from 'react';
import { Container, Row, Col, Form, InputGroup, Button as BsButton } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Search, SlidersHorizontal } from 'lucide-react';
import './BrowseHomes.css';

const BROWSE_HOMES_DATA = [
  {
    id: 201,
    price: 750000,
    beds: 4,
    baths: 3,
    sqft: 2600,
    address: '1420 Bellevue Way NE, Seattle, WA 98004',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    status: 'FOR SALE',
    broker: 'WINDERMERE REAL ESTATE'
  },
  {
    id: 202,
    price: 1100000,
    beds: 5,
    baths: 4,
    sqft: 3400,
    address: '880 Sunset Blvd, Los Angeles, CA 90069',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
    status: 'NEW',
    broker: 'SOTHEBY INTERNATIONAL'
  },
  {
    id: 203,
    price: 525000,
    beds: 3,
    baths: 2,
    sqft: 1950,
    address: '512 Congress Ave, Austin, TX 78701',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    status: 'PRICE CUT',
    broker: 'RE/MAX EXECUTIVE'
  },
  {
    id: 204,
    price: 940000,
    beds: 4,
    baths: 3.5,
    sqft: 3100,
    address: '302 Brickell Ave Apt 22, Miami, FL 33131',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    status: 'FOR SALE',
    broker: 'BERKSHIRE HATHAWAY'
  }
];

export const BrowseHomes = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="browse-homes-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="browse-hero">
        <Container>
          <h1 className="display-4 fw-bold mb-2">Browse Real Estate & Homes For Sale</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Explore active home listings, single family homes, condos, and townhomes across top markets.
          </p>
        </Container>
      </section>

      {/* Filter Bar */}
      <div className="filter-bar">
        <Container>
          <Row className="g-2 align-items-center">
            <Col md={5}>
              <InputGroup>
                <Form.Control placeholder="City, Neighborhood, or ZIP code" />
                <BsButton variant="primary" style={{ backgroundColor: '#006aff' }}>
                  <Search size={18} />
                </BsButton>
              </InputGroup>
            </Col>
            <Col xs={6} md={2}>
              <Form.Select>
                <Form.Select defaultVal="">Price Range</Form.Select>
                <option value="1">$200k - $500k</option>
                <option value="2">$500k - $1M</option>
                <option value="3">$1M+</option>
              </Form.Select>
            </Col>
            <Col xs={6} md={2}>
              <Form.Select>
                <option value="">Beds & Baths</option>
                <option value="1">2+ Beds</option>
                <option value="2">3+ Beds</option>
                <option value="3">4+ Beds</option>
              </Form.Select>
            </Col>
            <Col xs={12} md={3} className="text-md-end">
              <BsButton variant="outline-secondary" className="d-inline-flex align-items-center gap-2 fw-semibold">
                <SlidersHorizontal size={16} /> More Filters
              </BsButton>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Listings Grid */}
      <section className="py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold text-dark mb-0">Active Homes For Sale</h3>
            <span className="text-muted small">Showing 4 Featured Results</span>
          </div>

          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {BROWSE_HOMES_DATA.map((home) => (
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

export default BrowseHomes;
