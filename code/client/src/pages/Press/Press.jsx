import React, { useState } from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Newspaper, Calendar, ExternalLink } from 'lucide-react';
import './Press.css';

const PRESS_RELEASES = [
  {
    id: 1,
    title: 'Zillow Releases 2026 Housing Market Predictions & Trends',
    date: 'August 14, 2026',
    category: 'Market Report',
    summary: 'Housing inventory increases as mortgage rates stabilize, giving buyers more options in major metropolitan areas.',
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    title: 'Zillow Launches Enhanced Interactive Map Search Features',
    date: 'July 28, 2026',
    category: 'Product News',
    summary: 'New AI-powered neighborhood insights allow homebuyers to explore local commute times, school ratings, and price drop alerts.',
    img: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    title: 'Zillow Named to Fortune Best Places to Work List',
    date: 'June 10, 2026',
    category: 'Corporate',
    summary: 'Recognized for commitment to flexible work, inclusive culture, and employee wellness programs.',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
  },
];

export const Press = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="press-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="press-hero">
        <Container>
          <Newspaper size={40} className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">Newsroom & Press Releases</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            The latest news, research, housing data, and corporate announcements from Zillow.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <h2 className="fw-bold text-dark fs-2 mb-4">Latest Press Releases</h2>
          <Row xs={1} md={3} className="g-4">
            {PRESS_RELEASES.map((article) => (
              <Col key={article.id}>
                <Card className="h-100 press-article-card">
                  <Card.Img variant="top" src={article.img} style={{ height: '180px', objectFit: 'cover' }} />
                  <Card.Body className="d-flex flex-column justify-content-between p-4">
                    <div>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <Badge bg="primary">{article.category}</Badge>
                        <span className="text-muted small d-flex align-items-center gap-1">
                          <Calendar size={12} /> {article.date}
                        </span>
                      </div>
                      <Card.Title className="fw-bold text-dark fs-5 mb-2">{article.title}</Card.Title>
                      <Card.Text className="text-secondary small mb-4">{article.summary}</Card.Text>
                    </div>
                    <a href="#read-more" className="text-primary fw-semibold small text-decoration-none d-flex align-items-center gap-1">
                      Read Full Article <ExternalLink size={14} />
                    </a>
                  </Card.Body>
                </Card>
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

export default Press;
