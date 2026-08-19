import React, { useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { HeroSearch } from '../../components/search/HeroSearch';
import { FeatureCards } from '../../components/property/FeatureCards';
import { PropertySection } from '../../components/property/PropertySection';
import { MapPreviewModal } from '../../components/map/MapPreviewModal';
import { AuthModal } from '../../components/auth/AuthModal';
import { Footer } from '../../components/footer/Footer';
import { BookOpen, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';
import './Home.css';

// Mock listings data
const SAMPLE_PROPERTIES = [
  {
    id: 1,
    price: 685000,
    beds: 4,
    baths: 3,
    sqft: 2450,
    address: '742 Evergreen Terrace, Springfield, OR 97477',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    status: 'FOR SALE',
    broker: 'REALTY ONE GROUP'
  },
  {
    id: 2,
    price: 1250000,
    beds: 5,
    baths: 4.5,
    sqft: 3800,
    address: '1042 Ocean Drive, Malibu, CA 90265',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
    status: 'NEW',
    broker: 'COMPASS REAL ESTATE'
  },
  {
    id: 3,
    price: 495000,
    beds: 3,
    baths: 2,
    sqft: 1820,
    address: '389 Pine Street, Austin, TX 78701',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    status: 'PRICE CUT',
    broker: 'KELLER WILLIAMS'
  },
  {
    id: 4,
    price: 890000,
    beds: 4,
    baths: 3.5,
    sqft: 2900,
    address: '210 Beacon Hill Ave, Boston, MA 02108',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    status: 'FOR SALE',
    broker: 'COLDWELL BANKER'
  }
];

const RENTAL_PROPERTIES = [
  {
    id: 101,
    price: 3200,
    beds: 2,
    baths: 2,
    sqft: 1100,
    address: '55 Wall Street Apt 14B, New York, NY 10005',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
    status: 'RENTAL',
    broker: 'ZILLOW RENTALS'
  },
  {
    id: 102,
    price: 2450,
    beds: 1,
    baths: 1,
    sqft: 850,
    address: '1200 Grand Ave Unit 402, Chicago, IL 60611',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
    status: 'RENTAL',
    broker: 'ZILLOW RENTALS'
  },
  {
    id: 103,
    price: 4100,
    beds: 3,
    baths: 2,
    sqft: 1500,
    address: '450 Sutter St #801, San Francisco, CA 94108',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80',
    status: 'RENTAL',
    broker: 'ZILLOW RENTALS'
  },
  {
    id: 104,
    price: 2900,
    beds: 2,
    baths: 2,
    sqft: 1250,
    address: '780 NW 1st Ave, Miami, FL 33136',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
    status: 'RENTAL',
    broker: 'ZILLOW RENTALS'
  }
];

const ARTICLES = [
  {
    id: 1,
    title: 'First-Time Homebuyer’s Complete Checklist',
    category: 'Buying Advice',
    readTime: '5 min read',
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    title: 'Should You Rent or Buy a Home in 2026?',
    category: 'Market Trends',
    readTime: '7 min read',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    title: '10 High-ROI Home Improvements Before Selling',
    category: 'Home Improvement',
    readTime: '4 min read',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80'
  }
];

export const Home = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="home-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />
      
      <HeroSearch />

      <FeatureCards />

      <PropertySection 
        title="Homes For You in Top Markets" 
        subtitle="Based on homes you've viewed and popular searches"
        properties={SAMPLE_PROPERTIES} 
      />

      <MapPreviewModal />

      <PropertySection 
        title="Trending Rental Homes" 
        subtitle="Explore verified apartment listings with virtual tours"
        properties={RENTAL_PROPERTIES} 
      />

      {/* Real Estate Advice & Articles Section */}
      <section className="py-5 bg-light border-top border-bottom">
        <Container>
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <h2 className="fw-bold text-dark mb-1">Real Estate Guides & Insights</h2>
              <p className="text-secondary mb-0">Expert tips to help you navigate buying, renting, and selling.</p>
            </div>
            <a href="/help" className="text-primary fw-semibold text-decoration-none d-flex align-items-center gap-1">
              Explore All Guides <ArrowRight size={16} />
            </a>
          </div>

          <Row xs={1} md={3} className="g-4">
            {ARTICLES.map((art) => (
              <Col key={art.id}>
                <Card className="h-100 border-1 shadow-sm rounded-4 overflow-hidden">
                  <Card.Img variant="top" src={art.img} style={{ height: '180px', objectFit: 'cover' }} />
                  <Card.Body className="d-flex flex-column justify-content-between p-4">
                    <div>
                      <div className="text-primary small fw-bold mb-2 text-uppercase">{art.category}</div>
                      <Card.Title className="fw-bold text-dark fs-5 mb-2">{art.title}</Card.Title>
                    </div>
                    <div className="text-muted small mt-3">{art.readTime}</div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Trust & Stats Banner */}
      <section className="py-5 text-center">
        <Container>
          <Row xs={1} md={3} className="g-4">
            <Col>
              <div className="p-4 bg-white border rounded-4 shadow-sm h-100">
                <BookOpen size={36} className="text-primary mb-3" />
                <h4 className="fw-bold text-dark mb-2">Unmatched Listings</h4>
                <p className="text-secondary small mb-0">Access over 135M+ property records, photos, and neighborhood insights.</p>
              </div>
            </Col>
            <Col>
              <div className="p-4 bg-white border rounded-4 shadow-sm h-100">
                <TrendingUp size={36} className="text-success mb-3" />
                <h4 className="fw-bold text-dark mb-2">Accurate Zestimates®</h4>
                <p className="text-secondary small mb-0">Track estimated home values using real-time market data and algorithms.</p>
              </div>
            </Col>
            <Col>
              <div className="p-4 bg-white border rounded-4 shadow-sm h-100">
                <ShieldCheck size={36} className="text-info mb-3" />
                <h4 className="fw-bold text-dark mb-2">Verified Agents</h4>
                <p className="text-secondary small mb-0">Connect with top local real estate professionals with client reviews.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <Footer />

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
      />
    </div>
  );
};

export default Home;
