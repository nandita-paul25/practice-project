import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { PropertyCard } from '../../components/property/PropertyCard';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Building2 } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './RentalBuildings.css';

export const RentalBuildings = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [buildings, setBuildings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRentalBuildings = async () => {
      setLoading(true);
      try {
        const response = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            // Filter for rental/building type properties
            const rentalItems = data.filter(
              item => item.listingStatus === 'For Rent' || item.type === 'Condo' || item.type === 'Townhouse' || item.type === 'Multi-Family'
            );
            const targetData = rentalItems.length > 0 ? rentalItems : data;

            const formatted = targetData.map((item) => ({
              id: item._id,
              price: item.price,
              beds: item.bedrooms || 2,
              baths: item.bathrooms || 2,
              sqft: item.sqft || 1200,
              address: `${item.address}, ${item.city}, ${item.state} ${item.zipCode}`,
              image: item.images && item.images.length > 0 ? item.images[0] : 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
              status: 'MANAGED BUILDING',
              broker: item.agent?.name ? item.agent.name.toUpperCase() : 'ZILLOW RENTAL NETWORK'
            }));

            setBuildings(formatted);
            return;
          }
        }
      } catch (err) {
        console.error('Failed to fetch rental buildings from API:', err);
      }

      // LocalStorage Fallback
      const stored = localStorage.getItem('zillow_properties_list');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const formattedLocal = parsed.map((item) => ({
              id: item.id || item.rawId,
              price: item.numericPrice || 3000,
              beds: Number(item.beds) || 2,
              baths: Number(item.baths) || 2,
              sqft: Number(item.sqft?.toString().replace(/,/g, '')) || 1200,
              address: item.location || item.title,
              image: item.image,
              status: 'MANAGED BUILDING',
              broker: (item.agent || 'ZILLOW RENTAL NETWORK').toUpperCase()
            }));
            setBuildings(formattedLocal);
          }
        } catch (e) {
          console.error('Error parsing local properties:', e);
        }
      }
      setLoading(false);
    };

    fetchRentalBuildings();
  }, []);

  return (
    <div className="rental-buildings-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="rentals-hero">
        <Container>
          <Building2 size={40} className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">Top Luxury Rental Buildings</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Explore premier apartment communities with world-class amenities, concierge services, and online applications.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3 className="fw-bold text-dark mb-1">Verified Apartment Complexes</h3>
              <p className="text-muted small mb-0">Managed buildings synced with Admin real estate inventory ({buildings.length} Properties)</p>
            </div>
            <Badge bg="primary" className="px-3 py-2 fs-13">Verified Communities</Badge>
          </div>

          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {buildings.map((building) => (
              <Col key={building.id}>
                <PropertyCard property={building} />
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

export default RentalBuildings;
