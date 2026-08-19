import React, { useState } from 'react';
import { Container, Row, Col, Card, Table, Badge } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Button } from '../../components/ui/Button';
import { Building2, PlusCircle, Users, CreditCard, FileCheck } from 'lucide-react';
import './ManageRentals.css';

const RENTAL_LISTINGS = [
  {
    id: 1,
    property: '200 Park Ave Apt 14B',
    tenant: 'Alexander Wright',
    rent: '$3,400/mo',
    status: 'ACTIVE LEASE',
    paymentStatus: 'PAID',
    leaseExpires: 'Oct 31, 2026'
  },
  {
    id: 2,
    property: '1200 Grand Ave Unit 402',
    tenant: 'Sophia Martinez',
    rent: '$2,450/mo',
    status: 'ACTIVE LEASE',
    paymentStatus: 'PAID',
    leaseExpires: 'Dec 15, 2026'
  },
  {
    id: 3,
    property: '450 Sutter St #801',
    tenant: 'Applicant Pending',
    rent: '$4,100/mo',
    status: 'VACANT / LISTED',
    paymentStatus: 'PENDING',
    leaseExpires: 'N/A'
  }
];

export const ManageRentals = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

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
                <div className="fs-1 fw-bold text-primary">3</div>
                <div className="text-muted small">Total Properties</div>
              </Card>
            </Col>
            <Col>
              <Card className="p-3 text-center border-0 shadow-sm rounded-4">
                <div className="fs-1 fw-bold text-success">$5,850</div>
                <div className="text-muted small">Monthly Revenue Collected</div>
              </Card>
            </Col>
            <Col>
              <Card className="p-3 text-center border-0 shadow-sm rounded-4">
                <div className="fs-1 fw-bold text-warning">1</div>
                <div className="text-muted small">Pending Application</div>
              </Card>
            </Col>
            <Col>
              <Card className="p-3 text-center border-0 shadow-sm rounded-4">
                <div className="fs-1 fw-bold text-info">98%</div>
                <div className="text-muted small">Occupancy Rate</div>
              </Card>
            </Col>
          </Row>

          {/* Properties Management Table */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold text-dark mb-0">Your Rental Properties</h3>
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
                {RENTAL_LISTINGS.map((item) => (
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
