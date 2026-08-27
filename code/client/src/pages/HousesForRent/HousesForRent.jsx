import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Home } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './HousesForRent.css';

export const HousesForRent = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [houses, setHouses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHouses = async () => {
      setLoading(true);
      try {
        const response = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            // Filter for single family / houses
            const houseItems = data.filter(
              item => item.type === 'Single Family' || item.type === 'Townhouse' || item.listingStatus === 'For Rent'
            );
            const targetData = houseItems.length > 0 ? houseItems : data;

            const formatted = targetData.map((item) => ({
              id: item._id,
              price: item.price,
              beds: item.bedrooms || 3,
              baths: item.bathrooms || 2,
              sqft: item.sqft || 2200,
              address: `${item.address}, ${item.city}, ${item.state} ${item.zipCode}`,
              image: item.images && item.images.length > 0 ? item.images[0] : 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
              status: 'HOUSE FOR RENT',
              broker: item.agent?.name ? item.agent.name.toUpperCase() : 'ZILLOW HOME RENTALS'
            }));

            setHouses(formatted);
            return;
          }
        }
      } catch (err) {
        console.error('Failed to fetch houses for rent from API:', err);
      }

      // LocalStorage Fallback
      const stored = localStorage.getItem('zillow_properties_list');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const formattedLocal = parsed.map((item) => ({
              id: item.id || item.rawId,
              price: item.numericPrice || 3500,
              beds: Number(item.beds) || 3,
              baths: Number(item.baths) || 2,
              sqft: Number(item.sqft?.toString().replace(/,/g, '')) || 2200,
              address: item.location || item.title,
              image: item.image,
              status: 'HOUSE FOR RENT',
              broker: (item.agent || 'ZILLOW HOME RENTALS').toUpperCase()
            }));
            setHouses(formattedLocal);
          }
        } catch (e) {
          console.error('Error parsing local properties:', e);
        }
      }
      setLoading(false);
    };

    fetchHouses();
  }, []);

  return (
    <div className="houses-for-rent-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="houses-rent-hero">
        <Container>
          <Home size={40} className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">Single Family Houses For Rent</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Rent spacious single-family homes with yards, garages, and pet-friendly policies.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3 className="fw-bold text-dark mb-1">Houses For Rent</h3>
              <p className="text-muted small mb-0">Single-family rental homes synced with Admin real estate inventory ({houses.length} Listings)</p>
            </div>
            <Badge bg="success" className="px-3 py-2 fs-13">Private Yards & Garages</Badge>
          </div>

          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {houses.map((house) => (
              <Col key={house.id}>
                <PropertyCard property={house} />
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

export default HousesForRent;
