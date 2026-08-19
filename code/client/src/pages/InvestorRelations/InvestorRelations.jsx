import React, { useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { TrendingUp, FileText, PieChart, Download } from 'lucide-react';
import './InvestorRelations.css';

export const InvestorRelations = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="investors-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="investor-hero">
        <Container>
          <TrendingUp size={44} color="#006aff" className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">Investor Relations</h1>
          <p className="fs-5 opacity-75 max-w-700 mx-auto">
            Delivering long-term shareholder value by transforming the residential real estate experience.
          </p>
        </Container>
      </section>

      <section className="py-5 bg-light">
        <Container>
          <h2 className="fw-bold text-dark fs-2 mb-4">Financial Overview</h2>
          <Row xs={1} md={3} className="g-4">
            <Col>
              <Card className="financial-card">
                <Card.Body>
                  <h6 className="text-uppercase text-muted fw-bold small mb-2">Stock Ticker</h6>
                  <div className="fs-2 fw-bold text-dark mb-1">ZG / Z</div>
                  <p className="text-success small fw-semibold mb-0">NASDAQ Listed</p>
                </Card.Body>
              </Card>
            </Col>

            <Col>
              <Card className="financial-card">
                <Card.Body>
                  <h6 className="text-uppercase text-muted fw-bold small mb-2">Q2 Revenue</h6>
                  <div className="fs-2 fw-bold text-dark mb-1">$572M</div>
                  <p className="text-primary small fw-semibold mb-0">+13% Year-over-Year</p>
                </Card.Body>
              </Card>
            </Col>

            <Col>
              <Card className="financial-card">
                <Card.Body>
                  <h6 className="text-uppercase text-muted fw-bold small mb-2">Unique Monthly Visitors</h6>
                  <div className="fs-2 fw-bold text-dark mb-1">220M</div>
                  <p className="text-secondary small mb-0">Across Mobile Apps & Web</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <h2 className="fw-bold text-dark fs-2 mb-4">Investor Reports & SEC Filings</h2>
          <Row xs={1} md={2} className="g-4">
            <Col>
              <Card className="p-4 border-1 rounded-4 h-100">
                <div className="d-flex align-items-start gap-3">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-3 text-primary">
                    <FileText size={28} />
                  </div>
                  <div>
                    <h5 className="fw-bold text-dark mb-1">Q2 2026 Shareholder Letter</h5>
                    <p className="text-secondary small mb-3">Published August 6, 2026</p>
                    <a href="#download-pdf" className="btn btn-outline-primary btn-sm d-inline-flex align-items-center gap-2">
                      <Download size={14} /> Download PDF
                    </a>
                  </div>
                </div>
              </Card>
            </Col>

            <Col>
              <Card className="p-4 border-1 rounded-4 h-100">
                <div className="d-flex align-items-start gap-3">
                  <div className="bg-success bg-opacity-10 p-3 rounded-3 text-success">
                    <PieChart size={28} />
                  </div>
                  <div>
                    <h5 className="fw-bold text-dark mb-1">Form 10-Q Quarterly Report</h5>
                    <p className="text-secondary small mb-3">SEC Filing Date: August 7, 2026</p>
                    <a href="#download-pdf" className="btn btn-outline-primary btn-sm d-inline-flex align-items-center gap-2">
                      <Download size={14} /> Download SEC Filing
                    </a>
                  </div>
                </div>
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

export default InvestorRelations;
