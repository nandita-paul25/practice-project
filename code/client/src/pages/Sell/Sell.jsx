import React, { useState } from 'react';
import { Container, Row, Col, Form, InputGroup, Card } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Button } from '../../components/ui/Button';
import { Home, DollarSign, UserCheck, Sparkles } from 'lucide-react';
import './Sell.css';

export const Sell = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [address, setAddress] = useState('');
  const [estimatedValue, setEstimatedValue] = useState(null);

  const handleEstimate = (e) => {
    e.preventDefault();
    setEstimatedValue(685000);
  };

  return (
    <div className="sell-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="sell-hero">
        <Container>
          <Home size={44} className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">Sell Your Home with Confidence</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto mb-4">
            Get an instant home valuation estimate or compare selling options tailored to your timeline.
          </p>

          {/* Home Valuation Calculator Form */}
          <div className="bg-white p-3 rounded-4 shadow-lg mx-auto" style={{ maxWidth: '640px' }}>
            <Form onSubmit={handleEstimate}>
              <InputGroup>
                <Form.Control
                  type="text"
                  placeholder="Enter your home address to get an instant Zestimate®"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="py-2 px-3 border-0 fs-6 shadow-none"
                  required
                />
                <Button type="submit" variant="primary" size="md">
                  Get Estimate
                </Button>
              </InputGroup>
            </Form>

            {estimatedValue && (
              <div className="mt-3 p-3 bg-light rounded-3 text-center border">
                <span className="text-muted small">Estimated Zestimate® Market Value:</span>
                <div className="fs-2 fw-bold text-success">${estimatedValue.toLocaleString()}</div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Selling Options Grid */}
      <section className="py-5">
        <Container>
          <h2 className="fw-bold text-dark fs-2 text-center mb-5">Compare Ways to Sell Your Home</h2>

          <Row xs={1} md={3} className="g-4">
            <Col>
              <Card className="sell-option-card text-center">
                <div>
                  <div className="sell-icon-wrapper bg-primary bg-opacity-10 text-primary">
                    <UserCheck size={30} />
                  </div>
                  <h4 className="fw-bold text-dark mb-2">Sell with a Partner Agent</h4>
                  <p className="text-secondary small mb-4">
                    Work with a top local agent who knows your neighborhood to get top dollar for your home.
                  </p>
                </div>
                <Button variant="outline" size="md">Find Local Agent</Button>
              </Card>
            </Col>

            <Col>
              <Card className="sell-option-card text-center">
                <div>
                  <div className="sell-icon-wrapper bg-success bg-opacity-10 text-success">
                    <DollarSign size={30} />
                  </div>
                  <h4 className="fw-bold text-dark mb-2">Get an All-Cash Offer</h4>
                  <p className="text-secondary small mb-4">
                    Skip prep work, open houses, and showings. Close on your timeline with zero hassle.
                  </p>
                </div>
                <Button variant="outline" size="md">Request Cash Offer</Button>
              </Card>
            </Col>

            <Col>
              <Card className="sell-option-card text-center">
                <div>
                  <div className="sell-icon-wrapper bg-warning bg-opacity-10 text-warning">
                    <Sparkles size={30} />
                  </div>
                  <h4 className="fw-bold text-dark mb-2">For Sale by Owner (FSBO)</h4>
                  <p className="text-secondary small mb-4">
                    List your home directly on Zillow and manage your own showings and buyer offers.
                  </p>
                </div>
                <Button variant="outline" size="md">Post FSBO Listing</Button>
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

export default Sell;
