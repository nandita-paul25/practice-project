import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup, Card, Badge, Alert } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Button } from '../../components/ui/Button';
import { Users, Search, Star, Phone, Mail, MapPin, ShieldCheck, Briefcase, UserPlus } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './AgentFinder.css';

export const AgentFinder = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [agentsList, setAgentsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const fetchRegisteredAgents = async () => {
      setLoading(true);
      
      // Get currently logged-in user from localStorage
      let loggedUser = null;
      const storedUserStr = localStorage.getItem('zillow_user');
      if (storedUserStr) {
        try {
          loggedUser = JSON.parse(storedUserStr);
          setCurrentUser(loggedUser);
        } catch (e) {
          console.error('Error parsing logged in user:', e);
        }
      }

      let fetchedAgents = [];

      try {
        const response = await fetch(API_ENDPOINTS.AUTH.GET_ALL_USERS);
        if (response.ok) {
          const allUsers = await response.json();
          if (Array.isArray(allUsers)) {
            // Filter strictly for users registered with role 'agent' or 'admin'
            fetchedAgents = allUsers.filter(u => u.role === 'agent' || u.role === 'admin');
          }
        }
      } catch (err) {
        console.error('Failed to fetch users from API:', err);
      }

      // Format & Normalize Agent Objects
      let formatted = fetchedAgents.map((u, idx) => ({
        id: u._id || u.id || `agent-${idx}`,
        name: u.name || u.email.split('@')[0],
        email: u.email,
        phone: u.phone || '(206) 555-0192',
        agency: u.agency || 'Zillow Premier Partner Network',
        location: u.location || 'Seattle, WA',
        licenseNumber: u.licenseNumber || `DRE# ${100000 + idx * 45}`,
        rating: (4.8 + (idx % 3) * 0.1).toFixed(1),
        reviews: 45 + idx * 12,
        sales: `${18 + idx * 7} Homes Sold in 2026`,
        img: u.avatar || `https://images.unsplash.com/photo-${1573496359142 + idx * 1000}?auto=format&fit=crop&w=400&q=80`,
        role: u.role,
        isCurrentLoggedIn: loggedUser && String(loggedUser.email).toLowerCase() === String(u.email).toLowerCase()
      }));

      // If logged in user is an agent and not in API response yet, prepend them
      if (loggedUser && loggedUser.role === 'agent') {
        const exists = formatted.some(a => String(a.email).toLowerCase() === String(loggedUser.email).toLowerCase());
        if (!exists) {
          formatted.unshift({
            id: loggedUser.id || loggedUser._id || 'current-agent',
            name: loggedUser.name || loggedUser.email.split('@')[0],
            email: loggedUser.email,
            phone: loggedUser.phone || '(555) 019-2834',
            agency: 'Premier Independent Realty',
            location: 'Local Neighborhood Agent',
            licenseNumber: loggedUser.licenseNumber || 'DRE# 09847261',
            rating: 5.0,
            reviews: 12,
            sales: 'New Active Agent 2026',
            img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
            role: 'agent',
            isCurrentLoggedIn: true
          });
        }
      }

      setAgentsList(formatted);
      setLoading(false);
    };

    fetchRegisteredAgents();
  }, []);

  // Filter agents by search query
  const filteredAgents = agentsList.filter(agent => {
    const q = searchQuery.toLowerCase();
    return (
      agent.name.toLowerCase().includes(q) ||
      agent.location.toLowerCase().includes(q) ||
      agent.agency.toLowerCase().includes(q) ||
      agent.licenseNumber.toLowerCase().includes(q)
    );
  });

  return (
    <div className="agent-finder-page bg-light">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      {/* Hero Section */}
      <section className="agent-hero py-5 text-center text-white position-relative">
        <Container className="py-4">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-white bg-opacity-25 mb-3">
            <ShieldCheck size={16} className="text-warning" />
            <span className="fw-bold fs-14">Verified Premier Agent Directory</span>
          </div>

          <h1 className="display-4 fw-extrabold text-white mb-2">Find a Top Real Estate Agent</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto mb-4 leading-relaxed">
            Connect with verified real estate agents registered on our platform who know your neighborhood inside and out.
          </p>

          <div className="bg-white p-3 rounded-4 shadow-lg mx-auto text-dark" style={{ maxWidth: '680px' }}>
            <InputGroup size="lg">
              <Form.Control
                type="text"
                placeholder="Search by Agent Name, City, or License DRE#"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="py-2 px-3 border-0 fs-6 shadow-none"
              />
              <Button variant="primary" size="lg">
                <Search size={18} className="me-1" /> Search
              </Button>
            </InputGroup>
          </div>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          {/* Header & Registration Bar */}
          <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
            <div>
              <h3 className="fw-bold text-dark mb-1">
                Registered Premier Agents ({filteredAgents.length})
              </h3>
              <p className="text-muted small mb-0">
                Only active registered real estate agents and landlords are displayed in this directory.
              </p>
            </div>

            <Button 
              variant="outline" 
              size="md" 
              onClick={() => setIsAuthOpen(true)}
              className="d-flex align-items-center gap-2"
            >
              <UserPlus size={18} /> Join as Premier Agent
            </Button>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading agents...</span>
              </div>
              <p className="mt-3 text-muted">Loading verified agents list...</p>
            </div>
          ) : filteredAgents.length > 0 ? (
            <Row xs={1} md={3} className="g-4">
              {filteredAgents.map((agent) => (
                <Col key={agent.id}>
                  <Card className="agent-card h-100 text-center p-4 rounded-4 border-1 shadow-sm position-relative">
                    {agent.isCurrentLoggedIn && (
                      <Badge bg="primary" className="position-absolute top-0 end-0 m-3 px-3 py-2">
                        Currently Logged In (You)
                      </Badge>
                    )}

                    <div className="position-relative d-inline-block mx-auto mb-3">
                      <img
                        src={agent.img}
                        alt={agent.name}
                        className="rounded-circle object-fit-cover shadow-sm border border-2 border-primary"
                        style={{ width: '110px', height: '110px' }}
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80';
                        }}
                      />
                      <Badge bg="success" className="position-absolute bottom-0 end-0 px-2 py-1 fs-11">
                        Verified Agent
                      </Badge>
                    </div>

                    <h4 className="fw-bold text-dark mb-1">{agent.name}</h4>
                    <div className="text-primary small fw-semibold mb-1">{agent.agency}</div>
                    <div className="text-muted micro-text mb-2 fw-semibold">{agent.licenseNumber}</div>

                    <div className="d-flex align-items-center justify-content-center gap-1 text-warning mb-2 small fw-bold">
                      <Star size={16} fill="#ffc107" />
                      <span className="text-dark">{agent.rating}</span>
                      <span className="text-muted font-normal">({agent.reviews} reviews)</span>
                    </div>

                    <div className="text-muted small mb-3 d-flex align-items-center justify-content-center gap-1">
                      <MapPin size={14} className="text-primary" /> {agent.location}
                    </div>

                    <Badge bg="light" className="text-dark border px-3 py-2 mb-4 d-inline-block">
                      {agent.sales}
                    </Badge>

                    <div className="d-flex gap-2">
                      <a href={`tel:${agent.phone}`} className="w-50 text-decoration-none">
                        <Button variant="outline" size="sm" className="w-100 d-flex align-items-center justify-content-center gap-1">
                          <Phone size={14} /> Call
                        </Button>
                      </a>
                      <a href={`mailto:${agent.email}`} className="w-50 text-decoration-none">
                        <Button variant="primary" size="sm" className="w-100 d-flex align-items-center justify-content-center gap-1">
                          <Mail size={14} /> Contact
                        </Button>
                      </a>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          ) : (
            <div className="text-center py-5 bg-white rounded-4 border p-5 shadow-sm">
              <Users size={48} className="text-primary mb-3" />
              <h4 className="fw-bold text-dark mb-2">No Registered Agents Found</h4>
              <p className="text-secondary max-w-500 mx-auto mb-4">
                No active real estate agents matched your search query. Register as an agent to list properties and appear in this directory!
              </p>
              <Button variant="primary" size="lg" onClick={() => setIsAuthOpen(true)}>
                Register / Sign In as Agent
              </Button>
            </div>
          )}
        </Container>
      </section>

      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default AgentFinder;
