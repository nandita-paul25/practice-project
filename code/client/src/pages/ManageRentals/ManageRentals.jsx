import React, { useState, useEffect, useMemo } from 'react';
import { Container, Row, Col, Card, Table, Badge, Form, Modal, Button as BsButton, Spinner } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Button } from '../../components/ui/Button';
import { Building2, PlusCircle, Users, CreditCard, FileCheck, X, Edit3, Trash2, CheckCircle, Clock } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './ManageRentals.css';

const DEFAULT_RENTALS = [
  {
    id: '1',
    property: '742 Evergreen Terr, Malibu, CA 90265',
    tenant: 'Alexander Wright',
    rent: '$3,400/mo',
    numericPrice: 3400,
    status: 'ACTIVE LEASE',
    paymentStatus: 'PAID',
    leaseExpires: 'Oct 31, 2026',
    beds: 3,
    baths: 2,
    sqft: 1800
  },
  {
    id: '2',
    property: '100 Pine Street, Seattle, WA 98101',
    tenant: 'Sophia Martinez',
    rent: '$6,200/mo',
    numericPrice: 6200,
    status: 'ACTIVE LEASE',
    paymentStatus: 'PAID',
    leaseExpires: 'Dec 15, 2026',
    beds: 3,
    baths: 3,
    sqft: 2100
  },
  {
    id: '3',
    property: '55 Loft Way, Brooklyn, NY 11201',
    tenant: 'Applicant Pending',
    rent: '$3,800/mo',
    numericPrice: 3800,
    status: 'VACANT / LISTED',
    paymentStatus: 'PENDING',
    leaseExpires: 'N/A',
    beds: 1,
    baths: 1.5,
    sqft: 1100
  },
  {
    id: '4',
    property: '401 N Michigan Ave, Chicago, IL 60611',
    tenant: 'David Miller',
    rent: '$4,500/mo',
    numericPrice: 4500,
    status: 'ACTIVE LEASE',
    paymentStatus: 'PAID',
    leaseExpires: 'Jan 20, 2027',
    beds: 2,
    baths: 2,
    sqft: 1450
  },
  {
    id: '5',
    property: '75 Hudson St, New York, NY 10013',
    tenant: 'Emma Watson',
    rent: '$8,900/mo',
    numericPrice: 8900,
    status: 'ACTIVE LEASE',
    paymentStatus: 'PENDING',
    leaseExpires: 'Nov 10, 2026',
    beds: 3,
    baths: 3.5,
    sqft: 2900
  }
];

export const ManageRentals = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');

  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [showManageModal, setShowManageModal] = useState(false);
  const [selectedRental, setSelectedRental] = useState(null);

  // New Rental Form State
  const [newRentalData, setNewRentalData] = useState({
    title: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    price: '',
    bedrooms: '2',
    bathrooms: '2',
    sqft: '1200',
    tenant: 'Applicant Pending',
    leaseExpires: 'Nov 30, 2026',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80'
  });

  // Manage Lease Edit Form State
  const [manageData, setManageData] = useState({
    tenant: '',
    paymentStatus: 'PAID',
    status: 'ACTIVE LEASE',
    leaseExpires: ''
  });

  const fetchRentalDashboard = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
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
            leaseExpires: mockDates[idx % mockDates.length],
            beds: item.bedrooms || 2,
            baths: item.bathrooms || 2,
            sqft: item.sqft || 1200
          }));

          setRentals(formatted);
          localStorage.setItem('zillow_managed_rentals', JSON.stringify(formatted));
          setLoading(false);
          return;
        }
      }
    } catch (err) {
      console.warn('Failed to fetch rental dashboard from API:', err);
    }

    // LocalStorage Fallback
    const stored = localStorage.getItem('zillow_managed_rentals');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setRentals(parsed);
          setLoading(false);
          return;
        }
      } catch (e) {}
    }

    setRentals(DEFAULT_RENTALS);
    localStorage.setItem('zillow_managed_rentals', JSON.stringify(DEFAULT_RENTALS));
    setLoading(false);
  };

  useEffect(() => {
    fetchRentalDashboard();
  }, []);

  // Filtered rentals based on active tab
  const filteredRentals = useMemo(() => {
    if (activeTab === 'Active Leases') return rentals.filter(r => r.status.includes('ACTIVE'));
    if (activeTab === 'Vacant / Listed') return rentals.filter(r => r.status.includes('VACANT'));
    if (activeTab === 'Paid') return rentals.filter(r => r.paymentStatus === 'PAID');
    if (activeTab === 'Pending') return rentals.filter(r => r.paymentStatus === 'PENDING');
    return rentals;
  }, [rentals, activeTab]);

  // Real-time KPI calculations
  const totalRevenue = useMemo(() => {
    return rentals
      .filter(r => r.paymentStatus === 'PAID')
      .reduce((sum, r) => sum + (r.numericPrice || 0), 0);
  }, [rentals]);

  const pendingApps = useMemo(() => {
    return rentals.filter(r => r.paymentStatus === 'PENDING').length;
  }, [rentals]);

  const occupancyRate = useMemo(() => {
    if (rentals.length === 0) return '100%';
    const activeCount = rentals.filter(r => r.status.includes('ACTIVE')).length;
    return `${Math.round((activeCount / rentals.length) * 100)}%`;
  }, [rentals]);

  // Handle Create New Rental Listing
  const handleAddRental = async (e) => {
    e.preventDefault();
    if (!newRentalData.address || !newRentalData.price) {
      alert('Please fill in Address and Monthly Rent Price');
      return;
    }

    const priceNum = Number(newRentalData.price) || 2500;

    const payload = {
      title: newRentalData.title || `Rental Property - ${newRentalData.address}`,
      address: newRentalData.address,
      city: newRentalData.city || 'San Francisco',
      state: newRentalData.state || 'CA',
      zipCode: newRentalData.zipCode || '94105',
      price: priceNum,
      bedrooms: Number(newRentalData.bedrooms),
      bathrooms: Number(newRentalData.bathrooms),
      sqft: Number(newRentalData.sqft),
      type: 'Condo',
      listingStatus: 'For Rent',
      images: [newRentalData.image]
    };

    // Try posting to API
    try {
      await fetch(API_ENDPOINTS.PROPERTIES.BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.warn('API save failed, persisting locally:', err);
    }

    const newObj = {
      id: 'rental_' + Date.now(),
      property: `${newRentalData.address}, ${newRentalData.city || 'San Francisco'}`,
      tenant: newRentalData.tenant || 'Applicant Pending',
      rent: `$${priceNum.toLocaleString()}/mo`,
      numericPrice: priceNum,
      status: newRentalData.tenant === 'Applicant Pending' ? 'VACANT / LISTED' : 'ACTIVE LEASE',
      paymentStatus: newRentalData.tenant === 'Applicant Pending' ? 'PENDING' : 'PAID',
      leaseExpires: newRentalData.leaseExpires || 'Nov 30, 2026',
      beds: Number(newRentalData.bedrooms),
      baths: Number(newRentalData.bathrooms),
      sqft: Number(newRentalData.sqft)
    };

    const updated = [newObj, ...rentals];
    setRentals(updated);
    localStorage.setItem('zillow_managed_rentals', JSON.stringify(updated));
    setShowAddModal(false);
  };

  // Handle Open Manage Modal
  const handleOpenManage = (rental) => {
    setSelectedRental(rental);
    setManageData({
      tenant: rental.tenant || '',
      paymentStatus: rental.paymentStatus || 'PAID',
      status: rental.status || 'ACTIVE LEASE',
      leaseExpires: rental.leaseExpires || 'Nov 30, 2026'
    });
    setShowManageModal(true);
  };

  // Handle Save Managed Lease
  const handleSaveManage = (e) => {
    e.preventDefault();
    if (!selectedRental) return;

    const updated = rentals.map((r) => {
      if (r.id === selectedRental.id) {
        return {
          ...r,
          tenant: manageData.tenant,
          paymentStatus: manageData.paymentStatus,
          status: manageData.status,
          leaseExpires: manageData.leaseExpires
        };
      }
      return r;
    });

    setRentals(updated);
    localStorage.setItem('zillow_managed_rentals', JSON.stringify(updated));
    setShowManageModal(false);
  };

  // Handle Delete Rental
  const handleDeleteRental = (id) => {
    if (!window.confirm('Are you sure you want to remove this property from your rental dashboard?')) return;
    const updated = rentals.filter(r => r.id !== id);
    setRentals(updated);
    localStorage.setItem('zillow_managed_rentals', JSON.stringify(updated));
    setShowManageModal(false);
  };

  return (
    <div className="manage-rentals-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      {/* Hero Banner */}
      <section className="manage-rentals-hero">
        <Container>
          <Building2 size={48} className="mb-3 text-primary" />
          <h1 className="display-4 fw-bold mb-2">Zillow Rental Manager</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto">
            Manage listings, screen tenant applications, collect online rent payments, and handle leases in one dashboard.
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
                <div className="text-muted small fw-semibold">Total Managed Rentals</div>
              </Card>
            </Col>
            <Col>
              <Card className="p-3 text-center border-0 shadow-sm rounded-4">
                <div className="fs-1 fw-bold text-success">${totalRevenue.toLocaleString()}</div>
                <div className="text-muted small fw-semibold">Monthly Revenue Collected</div>
              </Card>
            </Col>
            <Col>
              <Card className="p-3 text-center border-0 shadow-sm rounded-4">
                <div className="fs-1 fw-bold text-warning">{pendingApps}</div>
                <div className="text-muted small fw-semibold">Pending Applications</div>
              </Card>
            </Col>
            <Col>
              <Card className="p-3 text-center border-0 shadow-sm rounded-4">
                <div className="fs-1 fw-bold text-info">{occupancyRate}</div>
                <div className="text-muted small fw-semibold">Occupancy Rate</div>
              </Card>
            </Col>
          </Row>

          {/* Filter Bar & Header */}
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
            <div>
              <h3 className="fw-bold text-dark mb-1">Your Rental Properties</h3>
              <p className="text-muted small mb-0">Live landlord lease & rent tracking dashboard</p>
            </div>
            <BsButton
              variant="primary"
              onClick={() => setShowAddModal(true)}
              className="d-flex align-items-center gap-2 px-3 py-2 rounded-3"
              style={{ backgroundColor: '#006aff' }}
            >
              <PlusCircle size={18} /> Add New Rental
            </BsButton>
          </div>

          {/* Filter Tabs */}
          <div className="bg-white rounded-3 p-2 mb-4 border shadow-sm d-flex gap-2 overflow-auto">
            {['All', 'Active Leases', 'Vacant / Listed', 'Paid', 'Pending'].map((tab) => (
              <button
                key={tab}
                className={`rental-tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Properties Table */}
          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" variant="primary" />
              <p className="mt-2 text-muted">Loading rental portfolio...</p>
            </div>
          ) : filteredRentals.length === 0 ? (
            <Card className="text-center p-5 border-dashed">
              <Building2 size={48} className="text-muted mx-auto mb-3" />
              <h5>No rentals found in "{activeTab}"</h5>
              <p className="text-muted small">Select another tab or add a new rental listing.</p>
            </Card>
          ) : (
            <div className="table-responsive bg-white rounded-4 border shadow-sm">
              <Table hover className="mb-0 align-middle">
                <thead className="bg-light">
                  <tr>
                    <th className="py-3 px-4">Property Address</th>
                    <th className="py-3 px-4">Tenant / Status</th>
                    <th className="py-3 px-4">Monthly Rent</th>
                    <th className="py-3 px-4">Payment</th>
                    <th className="py-3 px-4">Lease Expires</th>
                    <th className="py-3 px-4 text-end">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRentals.map((item) => (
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
                        <BsButton
                          variant="outline-primary"
                          size="sm"
                          onClick={() => handleOpenManage(item)}
                          className="d-inline-flex align-items-center gap-1 rounded-2"
                        >
                          <Edit3 size={14} /> Manage
                        </BsButton>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </Container>
      </section>

      {/* Add New Rental Modal */}
      {showAddModal && (
        <div className="modal-backdrop-rentals">
          <div className="modal-card-rentals">
            <div className="modal-header-rentals">
              <h4>Add New Rental Property</h4>
              <button className="btn-close" onClick={() => setShowAddModal(false)} />
            </div>
            <form onSubmit={handleAddRental}>
              <div className="modal-body-rentals">
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Street Address</Form.Label>
                  <Form.Control
                    type="text"
                    required
                    placeholder="e.g. 500 Market Street"
                    value={newRentalData.address}
                    onChange={(e) => setNewRentalData({ ...newRentalData, address: e.target.value })}
                  />
                </Form.Group>

                <Row className="g-3 mb-3">
                  <Col md={6}>
                    <Form.Label className="fw-semibold">City</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="San Francisco"
                      value={newRentalData.city}
                      onChange={(e) => setNewRentalData({ ...newRentalData, city: e.target.value })}
                    />
                  </Col>
                  <Col md={6}>
                    <Form.Label className="fw-semibold">Monthly Rent ($)</Form.Label>
                    <Form.Control
                      type="number"
                      required
                      placeholder="e.g. 3500"
                      value={newRentalData.price}
                      onChange={(e) => setNewRentalData({ ...newRentalData, price: e.target.value })}
                    />
                  </Col>
                </Row>

                <Row className="g-3 mb-3">
                  <Col md={4}>
                    <Form.Label className="fw-semibold">Bedrooms</Form.Label>
                    <Form.Control
                      type="number"
                      value={newRentalData.bedrooms}
                      onChange={(e) => setNewRentalData({ ...newRentalData, bedrooms: e.target.value })}
                    />
                  </Col>
                  <Col md={4}>
                    <Form.Label className="fw-semibold">Bathrooms</Form.Label>
                    <Form.Control
                      type="number"
                      value={newRentalData.bathrooms}
                      onChange={(e) => setNewRentalData({ ...newRentalData, bathrooms: e.target.value })}
                    />
                  </Col>
                  <Col md={4}>
                    <Form.Label className="fw-semibold">Sqft</Form.Label>
                    <Form.Control
                      type="number"
                      value={newRentalData.sqft}
                      onChange={(e) => setNewRentalData({ ...newRentalData, sqft: e.target.value })}
                    />
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Tenant Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Applicant Pending or Tenant Name"
                    value={newRentalData.tenant}
                    onChange={(e) => setNewRentalData({ ...newRentalData, tenant: e.target.value })}
                  />
                </Form.Group>
              </div>
              <div className="modal-footer-rentals">
                <BsButton variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</BsButton>
                <BsButton variant="primary" type="submit" style={{ backgroundColor: '#006aff' }}>
                  List Rental Property
                </BsButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manage Lease & Tenant Modal */}
      {showManageModal && selectedRental && (
        <div className="modal-backdrop-rentals">
          <div className="modal-card-rentals">
            <div className="modal-header-rentals">
              <h4>Manage Rental: {selectedRental.property}</h4>
              <button className="btn-close" onClick={() => setShowManageModal(false)} />
            </div>
            <form onSubmit={handleSaveManage}>
              <div className="modal-body-rentals">
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Tenant Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={manageData.tenant}
                    onChange={(e) => setManageData({ ...manageData, tenant: e.target.value })}
                  />
                </Form.Group>

                <Row className="g-3 mb-3">
                  <Col md={6}>
                    <Form.Label className="fw-semibold">Rent Payment Status</Form.Label>
                    <Form.Select
                      value={manageData.paymentStatus}
                      onChange={(e) => setManageData({ ...manageData, paymentStatus: e.target.value })}
                    >
                      <option value="PAID">PAID</option>
                      <option value="PENDING">PENDING</option>
                    </Form.Select>
                  </Col>
                  <Col md={6}>
                    <Form.Label className="fw-semibold">Occupancy Status</Form.Label>
                    <Form.Select
                      value={manageData.status}
                      onChange={(e) => setManageData({ ...manageData, status: e.target.value })}
                    >
                      <option value="ACTIVE LEASE">ACTIVE LEASE</option>
                      <option value="VACANT / LISTED">VACANT / LISTED</option>
                    </Form.Select>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Lease Expiration Date</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g. Dec 31, 2026"
                    value={manageData.leaseExpires}
                    onChange={(e) => setManageData({ ...manageData, leaseExpires: e.target.value })}
                  />
                </Form.Group>
              </div>
              <div className="modal-footer-rentals">
                <BsButton
                  variant="outline-danger"
                  className="me-auto"
                  onClick={() => handleDeleteRental(selectedRental.id)}
                >
                  <Trash2 size={16} /> Delete Property
                </BsButton>
                <BsButton variant="secondary" onClick={() => setShowManageModal(false)}>Cancel</BsButton>
                <BsButton variant="primary" type="submit" style={{ backgroundColor: '#006aff' }}>
                  Save Changes
                </BsButton>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default ManageRentals;
