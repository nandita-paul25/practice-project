import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/navbar/Navbar';
import { HeroSearch } from '../../components/search/HeroSearch';
import { FeatureCards } from '../../components/property/FeatureCards';
import { PropertySection } from '../../components/property/PropertySection';
import { MapPreviewModal } from '../../components/map/MapPreviewModal';
import { AuthModal } from '../../components/auth/AuthModal';
import { Footer } from '../../components/footer/Footer';
import { BookOpen, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './Home.css';

const DEFAULT_ARTICLES = [
  {
    _id: '1',
    id: '1',
    title: 'First-Time Homebuyer’s Complete Checklist',
    category: 'Buying Advice',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80'
  },
  {
    _id: '2',
    id: '2',
    title: 'Should You Rent or Buy a Home in 2026?',
    category: 'Market Trends',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80'
  },
  {
    _id: '3',
    id: '3',
    title: '10 High-ROI Home Improvements Before Selling',
    category: 'Home Improvement',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80'
  }
];

export const Home = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [homesForYou, setHomesForYou] = useState([]);
  const [rentalHomes, setRentalHomes] = useState([]);
  const [recentBlogs, setRecentBlogs] = useState(DEFAULT_ARTICLES);

  useEffect(() => {
    const fetchRecentBlogs = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.BLOGS.BASE);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            setRecentBlogs(data.slice(0, 3));
            return;
          }
        }
      } catch (err) {
        console.warn('API fetch for blogs failed, checking local storage:', err);
      }

      const stored = localStorage.getItem('zillow_blogs_list');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setRecentBlogs(parsed.slice(0, 3));
          }
        } catch (e) {}
      }
    };

    fetchRecentBlogs();

    const fetchAdminProperties = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            const formatted = data.map((item) => ({
              id: item._id,
              price: item.price,
              beds: item.bedrooms || 3,
              baths: item.bathrooms || 2,
              sqft: item.sqft || 2000,
              address: `${item.address}, ${item.city}, ${item.state} ${item.zipCode}`,
              image: item.images && item.images.length > 0 ? item.images[0] : 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
              status: (item.listingStatus || 'FOR SALE').toUpperCase(),
              broker: item.agent?.name ? item.agent.name.toUpperCase() : 'ZILLOW PREMIER AGENT',
              createdAt: item.createdAt || new Date().toISOString()
            }));

            // Sort newest created properties first (Recent items first)
            formatted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

            // Filter sale/active properties for "Homes For You"
            const saleProps = formatted.filter(p => p.status === 'FOR SALE' || p.status === 'PENDING' || p.status === 'ACTIVE');
            // Filter rental properties for "Trending Rental Homes"
            const rentProps = formatted.filter(p => p.status === 'FOR RENT' || p.type === 'FOR RENT');

            if (saleProps.length > 0) {
              setHomesForYou(saleProps.slice(0, 4));
            } else {
              setHomesForYou(formatted.slice(0, 4));
            }

            if (rentProps.length > 0) {
              setRentalHomes(rentProps.slice(0, 4));
            } else {
              setRentalHomes(formatted.slice(0, 4));
            }
            return;
          }
        }
      } catch (err) {
        console.error('API fetch failed, checking local storage for admin properties:', err);
      }

      // LocalStorage Fallback
      const stored = localStorage.getItem('zillow_properties_list');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const formattedLocal = parsed.map((item) => ({
              id: item.id || item.rawId,
              price: item.numericPrice || 500000,
              beds: Number(item.beds) || 3,
              baths: Number(item.baths) || 2,
              sqft: Number(item.sqft?.toString().replace(/,/g, '')) || 2000,
              address: item.location || item.title,
              image: item.image,
              status: (item.type || 'FOR SALE').toUpperCase(),
              broker: (item.agent || 'ZILLOW PREMIER AGENT').toUpperCase()
            }));

            const salePropsLocal = formattedLocal.filter(p => p.status === 'FOR SALE' || p.status === 'ACTIVE');
            const rentPropsLocal = formattedLocal.filter(p => p.status === 'FOR RENT');

            if (salePropsLocal.length > 0) setHomesForYou(salePropsLocal.slice(0, 4));
            else setHomesForYou(formattedLocal.slice(0, 4));

            if (rentPropsLocal.length > 0) {
              setRentalHomes(rentPropsLocal.slice(0, 4));
            } else {
              setRentalHomes(formattedLocal.slice(0, 4));
            }
          }
        } catch (e) {
          console.error('Error parsing local properties:', e);
        }
      }
    };

    fetchAdminProperties();
  }, []);

  return (
    <div className="home-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />
      
      <HeroSearch />

      <FeatureCards />

      <PropertySection 
        title="Homes For You in Top Markets" 
        subtitle="Based on homes you've viewed and popular searches"
        properties={homesForYou} 
      />

      <MapPreviewModal />

      <PropertySection 
        title="Trending Rental Homes" 
        subtitle="Explore verified apartment listings with virtual tours"
        properties={rentalHomes} 
      />

      {/* Real Estate Advice & Articles Section */}
      <section className="py-5 bg-light border-top border-bottom">
        <Container>
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <h2 className="fw-bold text-dark mb-1">Real Estate Guides & Insights</h2>
              <p className="text-secondary mb-0">Expert tips to help you navigate buying, renting, and selling.</p>
            </div>
            <Link to="/blogs" className="text-primary fw-semibold text-decoration-none d-flex align-items-center gap-1">
              Explore All Guides <ArrowRight size={16} />
            </Link>
          </div>

          <Row xs={1} md={3} className="g-4">
            {recentBlogs.map((art) => {
              const id = art._id || art.id;
              return (
                <Col key={id}>
                  <Link to={`/blog/${id}`} className="text-decoration-none">
                    <Card className="h-100 border-1 shadow-sm rounded-4 overflow-hidden article-card-hover">
                      <Card.Img variant="top" src={art.image || art.img} style={{ height: '180px', objectFit: 'cover' }} />
                      <Card.Body className="d-flex flex-column justify-content-between p-4">
                        <div>
                          <div className="text-primary small fw-bold mb-2 text-uppercase">{art.category}</div>
                          <Card.Title className="fw-bold text-dark fs-5 mb-2">{art.title}</Card.Title>
                        </div>
                        <div className="text-muted small mt-3">{art.readTime}</div>
                      </Card.Body>
                    </Card>
                  </Link>
                </Col>
              );
            })}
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
