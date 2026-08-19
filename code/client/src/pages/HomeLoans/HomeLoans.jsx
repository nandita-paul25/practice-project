import React, { useState } from 'react';
import { Container, Row, Col, Card, Form } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Button } from '../../components/ui/Button';
import { Landmark, Calculator, Percent, ShieldCheck } from 'lucide-react';
import './HomeLoans.css';

export const HomeLoans = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [homePrice, setHomePrice] = useState(500000);
  const [downPayment, setDownPayment] = useState(100000);
  const [interestRate, setInterestRate] = useState(6.5);

  // EMI Math Calculation: P * r * (1+r)^n / ((1+r)^n - 1)
  const principal = homePrice - downPayment;
  const monthlyRate = interestRate / 100 / 12;
  const totalPayments = 30 * 12; // 30 Years
  const emi = monthlyRate > 0 
    ? (principal * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1)
    : principal / totalPayments;

  return (
    <div className="home-loans-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="home-loans-hero">
        <Container>
          <Landmark size={44} className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">Zillow Home Loans & Financing</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Get pre-qualified, compare mortgage rates, and estimate monthly payments with ease.
          </p>
        </Container>
      </section>

      {/* Current Mortgage Rates Bar */}
      <section className="py-5 bg-light">
        <Container>
          <h3 className="fw-bold text-dark text-center mb-4">Today’s Mortgage Rate Benchmarks</h3>
          <Row xs={1} sm={3} className="g-4">
            <Col>
              <Card className="rate-card shadow-sm">
                <div className="text-muted small fw-bold uppercase">30-Year Fixed</div>
                <div className="fs-1 fw-bold text-primary my-1">6.45%</div>
                <div className="text-secondary small">APR: 6.52%</div>
              </Card>
            </Col>
            <Col>
              <Card className="rate-card shadow-sm">
                <div className="text-muted small fw-bold uppercase">15-Year Fixed</div>
                <div className="fs-1 fw-bold text-primary my-1">5.85%</div>
                <div className="text-secondary small">APR: 5.91%</div>
              </Card>
            </Col>
            <Col>
              <Card className="rate-card shadow-sm">
                <div className="text-muted small fw-bold uppercase">5/1 ARM</div>
                <div className="fs-1 fw-bold text-primary my-1">6.10%</div>
                <div className="text-secondary small">APR: 6.80%</div>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Interactive Mortgage Calculator */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <div className="p-4 bg-white border rounded-4 shadow-sm">
                <h4 className="fw-bold text-dark mb-4 d-flex align-items-center gap-2">
                  <Calculator size={22} className="text-primary" /> Mortgage Payment Calculator
                </h4>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold small">Home Price ($)</Form.Label>
                  <Form.Control 
                    type="number" 
                    value={homePrice} 
                    onChange={(e) => setHomePrice(Number(e.target.value))} 
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold small">Down Payment ($)</Form.Label>
                  <Form.Control 
                    type="number" 
                    value={downPayment} 
                    onChange={(e) => setDownPayment(Number(e.target.value))} 
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold small">Interest Rate (%)</Form.Label>
                  <Form.Control 
                    type="number" 
                    step="0.1" 
                    value={interestRate} 
                    onChange={(e) => setInterestRate(Number(e.target.value))} 
                  />
                </Form.Group>
              </div>
            </Col>

            <Col lg={6}>
              <div className="p-5 bg-primary bg-opacity-10 border border-primary border-opacity-25 rounded-4 text-center">
                <span className="text-muted fw-bold text-uppercase small">Estimated Monthly Mortgage (EMI)</span>
                <div className="display-3 fw-bold text-primary my-2">${Math.round(emi).toLocaleString()}/mo</div>
                <p className="text-secondary small mb-4">
                  Based on a 30-year fixed rate mortgage for ${principal.toLocaleString()} loan amount.
                </p>
                <Button variant="primary" size="lg" className="px-4">
                  Get Pre-Qualified Now
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default HomeLoans;
