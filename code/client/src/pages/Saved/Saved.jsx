import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Nav, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Button } from '../../components/ui/Button';
import { Heart, Search, Home, ArrowRight } from 'lucide-react';
import { getSavedHomes, subscribeWishlist } from '../../utils/wishlistService';
import './Saved.css';

export const Saved = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('homes');
  const [savedHomes, setSavedHomes] = useState(() => getSavedHomes());

  useEffect(() => {
    setSavedHomes(getSavedHomes());
    const unsubscribe = subscribeWishlist((updatedList) => {
      setSavedHomes(updatedList);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="saved-page bg-light">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="saved-hero">
        <Container>
          <Heart size={44} fill="#ffffff" className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">Your Saved Homes & Wishlist</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Keep track of your favorite properties and get instant updates when prices drop.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <Nav variant="tabs" defaultActiveKey="homes" className="mb-4">
            <Nav.Item>
              <Nav.Link 
                active={activeTab === 'homes'} 
                onClick={() => setActiveTab('homes')}
                className="fw-bold px-4 py-2"
              >
                Saved Homes ({savedHomes.length})
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link 
                active={activeTab === 'searches'} 
                onClick={() => setActiveTab('searches')}
                className="fw-bold px-4 py-2"
              >
                Saved Searches (1)
              </Nav.Link>
            </Nav.Item>
          </Nav>

          {activeTab === 'homes' ? (
            savedHomes.length > 0 ? (
              <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                {savedHomes.map((home) => (
                  <Col key={home.id || home._id}>
                    <PropertyCard property={home} />
                  </Col>
                ))}
              </Row>
            ) : (
              <div className="text-center py-5 bg-white rounded-4 border p-5 shadow-sm my-3">
                <div className="bg-primary bg-opacity-10 text-primary p-4 rounded-circle d-inline-flex mb-3">
                  <Heart size={48} />
                </div>
                <h3 className="fw-bold text-dark mb-2">No Saved Homes Yet</h3>
                <p className="text-secondary max-w-500 mx-auto mb-4">
                  As you search for properties, click the heart icon on any home listing to save it to your wishlist here.
                </p>
                <Link to="/buy">
                  <Button variant="primary" size="lg">
                    Explore Homes For Sale <ArrowRight size={18} className="ms-1" />
                  </Button>
                </Link>
              </div>
            )
          ) : (
            <div className="p-4 bg-white rounded-4 border shadow-sm">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <Search size={18} className="text-primary" />
                    <h5 className="fw-bold text-dark mb-0">Seattle, WA 3+ Beds Under $800K</h5>
                  </div>
                  <div className="text-muted small">Instant Email Alerts Enabled</div>
                </div>
                <Badge bg="primary" className="px-3 py-2">Active Alert</Badge>
              </div>
            </div>
          )}
        </Container>
      </section>

      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default Saved;
