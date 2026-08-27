import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Building2 } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './ApartmentsForRent.css';

export const ApartmentsForRent = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [apartments, setApartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApartments = async () => {
      setLoading(true);
      try {
        const response = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            // Filter for apartments/rentals
            const aptItems = data.filter(
              item => item.listingStatus === 'For Rent' || item.type === 'Condo' || item.type === 'Multi-Family'
            );
            const targetData = aptItems.length > 0 ? aptItems : data;

            const formatted = targetData.map((item) => ({
              id: item._id,
              price: item.price,
              beds: item.bedrooms || 2,
              baths: item.bathrooms || 1.5,
              sqft: item.sqft || 1000,
              address: `${item.address}, ${item.city}, ${item.state} ${item.zipCode}`,
              image: item.images && item.images.length > 0 ? item.images[0] : 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
              status: 'APARTMENT FOR RENT',
              broker: item.agent?.name ? item.agent.name.toUpperCase() : 'ZILLOW RENTAL NETWORK'
            }));

            setApartments(formatted);
            return;
          }
        }
      } catch (err) {
        console.error('Failed to fetch apartments from API:', err);
      }

      // LocalStorage Fallback
      const stored = localStorage.getItem('zillow_properties_list');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const formattedLocal = parsed.map((item) => ({
              id: item.id || item.rawId,
              price: item.numericPrice || 2800,
              beds: Number(item.beds) || 2,
              baths: Number(item.baths) || 1.5,
              sqft: Number(item.sqft?.toString().replace(/,/g, '')) || 1000,
              address: item.location || item.title,
              image: item.image,
              status: 'APARTMENT FOR RENT',
              broker: (item.agent || 'ZILLOW RENTAL NETWORK').toUpperCase()
            }));
            setApartments(formattedLocal);
          }
        } catch (e) {
          console.error('Error parsing local properties:', e);
        }
      }
      setLoading(false);
    };

    fetchApartments();
  }, []);

  return (
    <div className="apartments-for-rent-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="apartments-hero">
        <Container>
          <Building2 size={40} className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">Apartments For Rent</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Find apartment listings with 3D virtual tours, verified reviews, and instant online applications.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3 className="fw-bold text-dark mb-1">Featured Apartments</h3>
              <p className="text-muted small mb-0">Verified apartment listings synced with Admin real estate inventory ({apartments.length} Listings)</p>
            </div>
            <Badge bg="success" className="px-3 py-2 fs-13">Instant Apply</Badge>
          </div>

          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {apartments.map((apt) => (
              <Col key={apt.id}>
                <PropertyCard property={apt} />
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

export default ApartmentsForRent;
