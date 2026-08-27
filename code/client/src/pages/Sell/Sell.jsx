import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup, Card, Modal, Alert, Badge } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Button } from '../../components/ui/Button';
import { Home, DollarSign, UserCheck, Sparkles, Search, TrendingUp, CheckCircle2, ArrowRight, Building2 } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './Sell.css';

export const Sell = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [address, setAddress] = useState('');
  const [valuationData, setValuationData] = useState(null);
  const [matchedProperty, setMatchedProperty] = useState(null);
  const [compProperties, setCompProperties] = useState([]);
  const [loadingValuation, setLoadingValuation] = useState(false);
  const [showCashOfferModal, setShowCashOfferModal] = useState(false);
  const [cashOfferSubmitted, setCashOfferSubmitted] = useState(false);
  const navigate = useNavigate();

  // Load sample neighborhood comps from Admin properties
  useEffect(() => {
    const fetchComps = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            const formatted = data.slice(0, 3).map(item => ({
              id: item._id,
              price: item.price,
              beds: item.bedrooms || 3,
              baths: item.bathrooms || 2,
              sqft: item.sqft || 2000,
              address: `${item.address}, ${item.city}, ${item.state} ${item.zipCode}`,
              image: item.images && item.images.length > 0 ? item.images[0] : 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
              status: (item.listingStatus || 'RECENT COMP').toUpperCase(),
              broker: item.agent?.name ? item.agent.name.toUpperCase() : 'NEIGHBORHOOD SALE'
            }));
            setCompProperties(formatted);
          }
        }
      } catch (err) {
        console.error('Failed to fetch comps for sell page:', err);
      }
    };

    fetchComps();
  }, []);

  const handleEstimate = async (e) => {
    e.preventDefault();
    if (!address.trim()) return;

    setLoadingValuation(true);
    setValuationData(null);
    setMatchedProperty(null);

    // Search Admin properties for matching address/city
    try {
      const response = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data)) {
          const q = address.toLowerCase();
          const match = data.find(p => 
            (p.address && p.address.toLowerCase().includes(q)) || 
            (p.city && p.city.toLowerCase().includes(q))
          );

          if (match) {
            setMatchedProperty(match);
            const val = match.price || 685000;
            setValuationData({
              zestimate: val,
              lowRange: Math.round(val * 0.93),
              highRange: Math.round(val * 1.08),
              estimatedNet: Math.round(val * 0.94),
              sqft: match.sqft || 2100,
              beds: match.bedrooms || 3,
              baths: match.bathrooms || 2
            });
            setLoadingValuation(false);
            return;
          }
        }
      }
    } catch (err) {
      console.error('Valuation search error:', err);
    }

    // Dynamic valuation formula based on string hash
    let hash = 0;
    for (let i = 0; i < address.length; i++) {
      hash = address.charCodeAt(i) + ((hash << 5) - hash);
    }
    const basePrice = 450000 + (Math.abs(hash) % 550000);
    const zestimate = Math.round(basePrice / 5000) * 5000;

    setValuationData({
      zestimate: zestimate,
      lowRange: Math.round(zestimate * 0.94),
      highRange: Math.round(zestimate * 1.07),
      estimatedNet: Math.round(zestimate * 0.94),
      sqft: 2200,
      beds: 3,
      baths: 2.5
    });

    setLoadingValuation(false);
  };

  const handleCashOfferSubmit = (e) => {
    e.preventDefault();
    setCashOfferSubmitted(true);
    setTimeout(() => {
      setCashOfferSubmitted(false);
      setShowCashOfferModal(false);
    }, 4000);
  };

  return (
    <div className="sell-page bg-light">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      {/* Hero Section */}
      <section className="sell-hero py-5 text-center text-white position-relative">
        <Container className="py-4">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-white bg-opacity-25 mb-3">
            <Sparkles size={16} className="text-warning" />
            <span className="fw-bold fs-14">Zestimate® Home Valuation</span>
          </div>

          <h1 className="display-4 fw-extrabold mb-2 text-white">Sell Your Home with Confidence</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto mb-4 leading-relaxed">
            Get an instant home valuation estimate backed by live market comps, or compare selling options tailored to your timeline.
          </p>

          {/* Home Valuation Calculator Form */}
          <div className="bg-white p-4 rounded-4 shadow-lg mx-auto text-dark" style={{ maxWidth: '680px' }}>
            <Form onSubmit={handleEstimate}>
              <InputGroup size="lg">
                <Form.Control
                  type="text"
                  placeholder="Enter your home address or city (e.g. '200 Park Ave' or 'Seattle')"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="py-2 px-3 border-0 fs-6 shadow-none"
                  required
                />
                <Button type="submit" variant="primary" size="lg" disabled={loadingValuation}>
                  {loadingValuation ? 'Calculating...' : 'Get Valuation'}
                </Button>
              </InputGroup>
            </Form>

            {/* Dynamic Valuation Report Box */}
            {valuationData && (
              <div className="mt-4 p-4 bg-light rounded-4 text-start border shadow-sm">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <Badge bg="success" className="px-3 py-2 text-uppercase mb-1">Live Zestimate® Calculation</Badge>
                    <h5 className="fw-bold text-dark mb-0">{address}</h5>
                  </div>
                  <div className="text-end">
                    <span className="text-muted small">Estimated Market Value</span>
                    <div className="display-6 fw-extrabold text-success">${valuationData.zestimate.toLocaleString()}</div>
                  </div>
                </div>

                <Row className="g-3 text-center bg-white p-3 rounded-3 border mb-3">
                  <Col xs={4}>
                    <div className="text-muted micro-text">30-Day Value Range</div>
                    <div className="fw-bold text-dark small">
                      ${valuationData.lowRange.toLocaleString()} - ${valuationData.highRange.toLocaleString()}
                    </div>
                  </Col>
                  <Col xs={4}>
                    <div className="text-muted micro-text">Est. Net Proceeds</div>
                    <div className="fw-bold text-primary small">
                      ${valuationData.estimatedNet.toLocaleString()}
                    </div>
                  </Col>
                  <Col xs={4}>
                    <div className="text-muted micro-text">Property Specs</div>
                    <div className="fw-bold text-dark small">
                      {valuationData.beds} bds | {valuationData.baths} ba | {valuationData.sqft} sqft
                    </div>
                  </Col>
                </Row>

                {matchedProperty ? (
                  <div className="d-flex align-items-center justify-content-between bg-primary bg-opacity-10 p-3 rounded-3 border border-primary border-opacity-25">
                    <div>
                      <div className="fw-bold text-primary small">Matching Admin Property Found!</div>
                      <div className="text-muted micro-text">Click below to view full details and agent contact info</div>
                    </div>
                    <Link to={`/property/${matchedProperty._id || matchedProperty.id}`}>
                      <Button variant="primary" size="sm">
                        View Property Details <ArrowRight size={14} className="ms-1" />
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="d-flex justify-content-center">
                    <Button variant="primary" size="md" onClick={() => setShowCashOfferModal(true)}>
                      Request Cash Offer For This Address
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Selling Options Grid */}
      <section className="py-5">
        <Container>
          <div className="text-center max-w-700 mx-auto mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill fw-bold text-uppercase mb-2 fs-13">
              Flexible Selling Pathways
            </span>
            <h2 className="display-6 fw-bold text-dark mb-2">Compare Ways to Sell Your Home</h2>
            <p className="text-secondary fs-6">Choose the selling method that fits your timeline, budget, and convenience.</p>
          </div>

          <Row xs={1} md={3} className="g-4 mb-5">
            <Col>
              <Card className="sell-option-card text-center p-4 rounded-4 border-1 shadow-sm h-100">
                <div>
                  <div className="sell-icon-wrapper bg-primary bg-opacity-10 text-primary mx-auto mb-3">
                    <UserCheck size={30} />
                  </div>
                  <h4 className="fw-bold text-dark mb-2">Sell with a Partner Agent</h4>
                  <p className="text-secondary small mb-4">
                    Work with a top local agent who knows your neighborhood to get top dollar for your home.
                  </p>
                </div>
                <Button variant="outline" size="md" onClick={() => navigate('/agent-finder')}>
                  Find Local Agent
                </Button>
              </Card>
            </Col>

            <Col>
              <Card className="sell-option-card text-center p-4 rounded-4 border-1 shadow-sm h-100">
                <div>
                  <div className="sell-icon-wrapper bg-success bg-opacity-10 text-success mx-auto mb-3">
                    <DollarSign size={30} />
                  </div>
                  <h4 className="fw-bold text-dark mb-2">Get an All-Cash Offer</h4>
                  <p className="text-secondary small mb-4">
                    Skip prep work, open houses, and showings. Close on your timeline with zero hassle.
                  </p>
                </div>
                <Button variant="outline" size="md" onClick={() => setShowCashOfferModal(true)}>
                  Request Cash Offer
                </Button>
              </Card>
            </Col>

            <Col>
              <Card className="sell-option-card text-center p-4 rounded-4 border-1 shadow-sm h-100">
                <div>
                  <div className="sell-icon-wrapper bg-warning bg-opacity-10 text-warning mx-auto mb-3">
                    <Sparkles size={30} />
                  </div>
                  <h4 className="fw-bold text-dark mb-2">For Sale by Owner (FSBO)</h4>
                  <p className="text-secondary small mb-4">
                    List your home directly on Zillow and manage your own showings and buyer offers.
                  </p>
                </div>
                <Button variant="outline" size="md" onClick={() => navigate('/manage-rentals')}>
                  Post FSBO Listing
                </Button>
              </Card>
            </Col>
          </Row>

          {/* Recent Neighborhood Sales / Comps Grid */}
          {compProperties.length > 0 && (
            <div className="mt-5">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h3 className="fw-bold text-dark mb-1">Recent Neighborhood Comps</h3>
                  <p className="text-muted small mb-0">Explore active & sold homes from Admin database (Click cards to view Property Details)</p>
                </div>
                <Link to="/buy" className="text-primary fw-semibold text-decoration-none d-flex align-items-center gap-1">
                  View All Market Listings <ArrowRight size={16} />
                </Link>
              </div>

              <Row xs={1} sm={2} md={3} className="g-4">
                {compProperties.map((comp) => (
                  <Col key={comp.id}>
                    <PropertyCard property={comp} />
                  </Col>
                ))}
              </Row>
            </div>
          )}
        </Container>
      </section>

      {/* Cash Offer Request Modal */}
      <Modal show={showCashOfferModal} onHide={() => setShowCashOfferModal(false)} centered rounded-4>
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold text-dark d-flex align-items-center gap-2">
            <DollarSign className="text-success" size={24} /> Request All-Cash Offer
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-4">
          {cashOfferSubmitted ? (
            <Alert variant="success" className="rounded-3 text-center py-3 mb-0">
              <CheckCircle2 size={24} className="mb-2 text-success d-block mx-auto" />
              <h5 className="fw-bold mb-1">Offer Request Submitted!</h5>
              <p className="small mb-0 text-secondary">A cash buyer specialist will review your address and send an offer within 24 hours.</p>
            </Alert>
          ) : (
            <Form onSubmit={handleCashOfferSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-semibold text-dark">Property Address</Form.Label>
                <Form.Control 
                  type="text" 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)} 
                  placeholder="Enter property address"
                  required 
                />
              </Form.Group>
              <Row className="g-3 mb-3">
                <Col xs={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold text-dark">Bedrooms</Form.Label>
                    <Form.Select defaultValue="3">
                      <option value="2">2 Bedrooms</option>
                      <option value="3">3 Bedrooms</option>
                      <option value="4">4+ Bedrooms</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col xs={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold text-dark">Timeline</Form.Label>
                    <Form.Select defaultValue="asap">
                      <option value="asap">ASAP (within 7 days)</option>
                      <option value="30days">30 Days</option>
                      <option value="60days">60+ Days</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-4">
                <Form.Label className="small fw-semibold text-dark">Contact Phone</Form.Label>
                <Form.Control type="tel" placeholder="(555) 000-0000" required />
              </Form.Group>
              <Button type="submit" variant="primary" size="lg" className="w-100 shadow-sm">
                Submit Cash Offer Request
              </Button>
            </Form>
          )}
        </Modal.Body>
      </Modal>

      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default Sell;
