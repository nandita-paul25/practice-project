import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';
import './FeatureCards.css';

export const FeatureCards = () => {
  const navigate = useNavigate();

  const features = [
    {
      id: 'buy',
      title: 'Buy a home',
      desc: 'Find your place with an immersive photo experience and the most listings, including things you won’t find anywhere else.',
      img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=400&q=80',
      btnText: 'Browse homes',
      route: '/buy',
    },
    {
      id: 'sell',
      title: 'Sell a home',
      desc: 'No matter what path you take to sell your home, we can help you navigate a successful sale.',
      img: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=400&q=80',
      btnText: 'See your options',
      route: '/sell',
    },
    {
      id: 'rent',
      title: 'Rent a home',
      desc: 'We’re creating a seamless online experience – from shopping on the largest rental network, to applying, to paying rent.',
      img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80',
      btnText: 'Find rentals',
      route: '/rent',
    },
  ];

  return (
    <section className="py-5 bg-light">
      <Container>
        <Row xs={1} md={3} className="g-4">
          {features.map((feature) => (
            <Col key={feature.id}>
              <Card className="h-100 border-1 shadow-sm rounded-4 p-4 text-center d-flex flex-column align-items-center justify-content-between feature-card">
                <div>
                  <Card.Img 
                    variant="top" 
                    src={feature.img} 
                    alt={feature.title} 
                    className="mb-3 object-fit-contain" 
                    style={{ height: '140px', width: '160px' }} 
                  />
                  <Card.Title className="fw-bold fs-4 text-dark mb-2">{feature.title}</Card.Title>
                  <Card.Text className="text-secondary small mb-4 line-height-base">
                    {feature.desc}
                  </Card.Text>
                </div>
                <Button 
                  variant="outline" 
                  size="md" 
                  onClick={() => navigate(feature.route)}
                >
                  {feature.btnText}
                </Button>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};
