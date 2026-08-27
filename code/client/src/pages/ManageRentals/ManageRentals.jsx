import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Button } from '../../components/ui/Button';
import { Building2, PlusCircle, Users, CreditCard, FileCheck } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './ManageRentals.css';

export const ManageRentals = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRentalDashboard = async () => {
      setLoading(true);
      try {
        const response = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            // Filter for rentals or format properties
            const rentalItems = data.filter(item => item.listingStatus === 'For Rent' || item.type === 'Condo' || item.type === 'Multi-Family');
            const targetData = rentalItems.length > 0 ? rentalItems : data.slice(0, 5);

            const mockTenants = ['Alexander Wright', 'Sophia Martinez', 'Applicant Pending', 'David Miller', 'Emma Watson'];
            const mockDates = ['Oct 31, 2026', 'Dec 15, 2026', 'N/A', 'Jan 20, 2027', 'Nov 10, 2026'];

            const formatted = targetData.map((item, idx) => ({
              id: item._id,
              property: `${item.address}, ${item.city}`,
              tenant: mockTenants[idx % mockTenants.length],
              rent: `$${item.price.toLocaleString()}/mo`,
              numericPrice: item.price,
              status: idx % 3 === 2 ? 'VACANT / LISTED' : 'ACTIVE LEASE',
              paymentStatus: idx % 3 === 2 ? 'PENDING' : 'PAID',
              leaseExpires: mockDates[idx % mockDates.length]
            }));

            setRentals(formatted);
            setLoading(false);
            return;
          }
        }
      } catch (err) {
        console.error('Failed to fetch rental dashboard from API:', err);
      }

      // LocalStorage Fallback
      const stored = localStorage.getItem('zillow_properties_list');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const formattedLocal = parsed.slice(0, 4).map((item, idx) => ({
              id: item.id || item.rawId,
              property: item.location || item.title,
              tenant: idx % 2 === 0 ? 'Active Tenant' : 'Applicant Pending',
              rent: `$${(item.numericPrice || 2800).toLocaleString()}/mo`,
              numericPrice: item.numericPrice || 2800,
              status: idx % 2 === 0 ? 'ACTIVE LEASE' : 'VACANT / LISTED',
              paymentStatus: idx % 2 === 0 ? 'PAID' : 'PENDING',
              leaseExpires: 'Nov 30, 2026'
            }));
            setRentals(formattedLocal);
          }
        } catch (e) {
          console.error('Error parsing local properties:', e);
        }
      }
      setLoading(false);
    };

    fetchRentalDashboard();
  }, []);

  const totalRevenue = rentals
    .filter(r => r.paymentStatus === 'PAID')
    .reduce((sum, r) => sum + (r.numericPrice || 0), 0);

  const pendingApps = rentals.filter(r => r.paymentStatus === 'PENDING').length;

  return (
    <div className="manage-rentals-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <section className="manage-rentals-hero">
        <Container>
          <Building2 size={44} className="mb-3" />
          <h1 className="display-4 fw-bold mb-2">Zillow Rental Manager</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Manage listings, screen tenant applications, collect online rent payments, and handle leases in one place.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          {/* Quick Metrics */}
          <Row xs={1} sm={2} md={4} className="g-4 mb-5">
            <Col>
              <Card className="p-3 text-center border-0 shadow-sm rounded-4">
                <div className="fs-1 fw-bold text-primary">{rentals.length}</div>
                <div className="text-muted small">Total Managed Rentals</div>
              </Card>
            </Col>
            <Col>
              <Card className="p-3 text-center border-0 shadow-sm rounded-4">
                <div className="fs-1 fw-bold text-success">${totalRevenue.toLocaleString()}</div>
                <div className="text-muted small">Monthly Revenue Collected</div>
              </Card>
            </Col>
            <Col>
              <Card className="p-3 text-center border-0 shadow-sm rounded-4">
                <div className="fs-1 fw-bold text-warning">{pendingApps}</div>
                <div className="text-muted small">Pending Applications</div>
              </Card>
            </Col>
            <Col>
              <Card className="p-3 text-center border-0 shadow-sm rounded-4">
                <div className="fs-1 fw-bold text-info">
                  {rentals.length > 0 ? `${Math.round(((rentals.length - pendingApps) / rentals.length) * 100)}%` : '100%'}
                </div>
                <div className="text-muted small">Occupancy Rate</div>
              </Card>
            </Col>
          </Row>

          {/* Properties Management Table */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3 className="fw-bold text-dark mb-1">Your Rental Properties</h3>
              <p className="text-muted small mb-0">Synced with Admin real estate inventory ({rentals.length} Properties)</p>
            </div>
            <Button variant="primary" size="md" className="d-flex align-items-center gap-2">
              <PlusCircle size={18} /> Add New Rental
            </Button>
          </div>

          <div className="table-responsive bg-white rounded-4 border shadow-sm">
            <Table hover className="mb-0 align-middle">
              <thead className="bg-light">
                <tr>
                  <th className="py-3 px-4">Property</th>
                  <th className="py-3 px-4">Tenant / Status</th>
                  <th className="py-3 px-4">Rent Price</th>
                  <th className="py-3 px-4">Payment</th>
                  <th className="py-3 px-4">Lease End</th>
                  <th className="py-3 px-4 text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {rentals.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 px-4 fw-bold text-dark">{item.property}</td>
                    <td className="py-3 px-4">
                      <div className="fw-semibold text-dark">{item.tenant}</div>
                      <Badge bg={item.status.includes('ACTIVE') ? 'success' : 'warning'} className="mt-1">
                        {item.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 fw-bold text-primary">{item.rent}</td>
                    <td className="py-3 px-4">
                      <Badge bg={item.paymentStatus === 'PAID' ? 'success' : 'secondary'}>
                        {item.paymentStatus}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-muted small">{item.leaseExpires}</td>
                    <td className="py-3 px-4 text-end">
                      <Button variant="outline" size="sm">Manage</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Container>
      </section>

      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default ManageRentals;
