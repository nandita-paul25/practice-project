import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Calendar, Clock } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './OpenHouses.css';

export const OpenHouses = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [openHouses, setOpenHouses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOpenHouses = async () => {
      setLoading(true);
      try {
        const response = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            const formatted = data.map((item, index) => ({
              id: item._id,
              price: item.price,
              beds: item.bedrooms || 3,
              baths: item.bathrooms || 2,
              sqft: item.sqft || 2100,
              address: `${item.address}, ${item.city}, ${item.state} ${item.zipCode}`,
              image: item.images && item.images.length > 0 ? item.images[0] : 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
              status: index % 2 === 0 ? 'OPEN SAT 1-4PM' : 'OPEN SUN 2-5PM',
              broker: item.agent?.name ? item.agent.name.toUpperCase() : 'ZILLOW OPEN HOUSE'
            }));

            setOpenHouses(formatted);
            return;
          }
        }
      } catch (err) {
        console.error('Failed to fetch open houses from API:', err);
      }

      // LocalStorage Fallback
      const stored = localStorage.getItem('zillow_properties_list');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const formattedLocal = parsed.map((item, idx) => ({
              id: item.id || item.rawId,
              price: item.numericPrice || 750000,
              beds: Number(item.beds) || 3,
              baths: Number(item.baths) || 2,
              sqft: Number(item.sqft?.toString().replace(/,/g, '')) || 2100,
              address: item.location || item.title,
              image: item.image,
              status: idx % 2 === 0 ? 'OPEN SAT 1-4PM' : 'OPEN SUN 2-5PM',
              broker: (item.agent || 'ZILLOW OPEN HOUSE').toUpperCase()
            }));
            setOpenHouses(formattedLocal);
          }
        } catch (e) {
          console.error('Error parsing local properties:', e);
        }
      }
      setLoading(false);
    };

    fetchOpenHouses();
  }, []);

  return (
    <div className="open-houses-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="open-houses-hero">
        <Container>
          <div className="d-inline-flex align-items-center gap-1 bg-white bg-opacity-25 px-3 py-1 rounded-pill mb-3">
            <Calendar size={16} /> Weekend Schedule
          </div>
          <h1 className="display-4 fw-bold mb-2">Upcoming Open Houses Near You</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Tour homes in person this weekend. View dates, times, and RSVP to meet local agents.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3 className="fw-bold text-dark mb-1">Open Houses This Weekend</h3>
              <p className="text-muted small mb-0">Tour schedules synced with Admin real estate inventory ({openHouses.length} Properties)</p>
            </div>
            <Badge bg="success" className="px-3 py-2 fs-13">
              <Clock size={12} className="me-1" /> Live Schedules
            </Badge>
          </div>

          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {openHouses.map((home) => (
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

export default OpenHouses;
