import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, InputGroup, Nav, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Search, BookOpen, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './Blogs.css';

const DEFAULT_ARTICLES = [
  {
    _id: '1',
    id: '1',
    title: 'First-Time Homebuyer’s Complete Checklist',
    category: 'Buying Advice',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    summary: 'Essential step-by-step guidance on credit scores, pre-approval, down payments, and closing costs.',
    author: 'Sarah Jenkins, Real Estate Specialist'
  },
  {
    _id: '2',
    id: '2',
    title: 'Should You Rent or Buy a Home in 2026?',
    category: 'Market Trends',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    summary: 'Comparing interest rates, home value appreciation, and monthly costs to decide.',
    author: 'David Miller, Market Analyst'
  },
  {
    _id: '3',
    id: '3',
    title: '10 High-ROI Home Improvements Before Selling',
    category: 'Home Improvement',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    summary: 'Boost your home’s resale market value with these cost-effective renovation projects.',
    author: 'Elena Rostova, Staging Expert'
  },
  {
    _id: '4',
    id: '4',
    title: 'Understanding Zestimate® & Property Valuations',
    category: 'Selling Tips',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80',
    summary: 'How algorithmic estimates, comparable neighborhood sales, and tax records power housing price models.',
    author: 'Zillow Data Analytics Team'
  }
];

export const Blogs = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.BLOGS.BASE);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            setBlogs(data);
            setLoading(false);
            return;
          }
        }
      } catch (err) {
        console.warn('API fetch failed, checking local storage:', err);
      }

      const stored = localStorage.getItem('zillow_blogs_list');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setBlogs(parsed);
        } catch (e) {
          setBlogs(DEFAULT_ARTICLES);
        }
      } else {
        setBlogs(DEFAULT_ARTICLES);
      }
      setLoading(false);
    };

    loadBlogs();
  }, []);

  const categories = ['All', 'Buying Advice', 'Market Trends', 'Home Improvement', 'Selling Tips', 'Mortgages & Loans'];

  const filteredBlogs = blogs.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="blogs-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      {/* Hero Header */}
      <section className="blogs-hero">
        <Container>
          <div className="d-inline-flex align-items-center gap-2 bg-primary bg-opacity-25 px-3 py-1 rounded-pill mb-3 text-info small fw-bold">
            <Sparkles size={16} /> Real Estate Knowledge Hub
          </div>
          <h1 className="display-4 fw-bold mb-3">Real Estate Guides & Market Insights</h1>
          <p className="fs-5 opacity-90 max-w-700 mx-auto mb-4">
            Expert advice, local market trends, and step-by-step guides to master your real estate journey.
          </p>

          <div className="blogs-search-bar">
            <InputGroup className="bg-white p-2 rounded-4 shadow-lg">
              <Form.Control
                type="text"
                placeholder="Search articles e.g. 'Homebuyer Checklist', 'Rent vs Buy'..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-0 shadow-none py-2 px-3 text-dark fs-6"
              />
              <button className="btn btn-primary px-4 rounded-3 d-flex align-items-center gap-2" style={{ backgroundColor: '#006aff' }}>
                <Search size={18} /> Search
              </button>
            </InputGroup>
          </div>
        </Container>
      </section>

      {/* Category Filter Bar */}
      <section className="py-3 bg-white border-bottom shadow-sm">
        <Container>
          <Nav className="justify-content-center flex-nowrap overflow-auto gap-2 py-1">
            {categories.map((cat) => (
              <Nav.Item key={cat}>
                <button
                  onClick={() => setActiveCategory(cat)}
                  className={`btn btn-sm rounded-pill px-3 py-2 text-nowrap fw-semibold ${
                    activeCategory === cat ? 'btn-primary' : 'btn-outline-secondary'
                  }`}
                  style={activeCategory === cat ? { backgroundColor: '#006aff', border: 'none' } : {}}
                >
                  {cat}
                </button>
              </Nav.Item>
            ))}
          </Nav>
        </Container>
      </section>

      {/* Articles Grid */}
      <section className="py-5 flex-grow-1">
        <Container>
          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" variant="primary" />
              <p className="mt-3 text-muted">Loading real estate guides...</p>
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="text-center py-5">
              <BookOpen size={48} className="text-muted mb-3" />
              <h4>No matching guides found</h4>
              <p className="text-secondary">Try searching for a different keyword or select another category.</p>
            </div>
          ) : (
            <Row xs={1} md={2} lg={3} className="g-4">
              {filteredBlogs.map((art) => {
                const id = art._id || art.id;
                return (
                  <Col key={id}>
                    <Link to={`/blog/${id}`} className="text-decoration-none">
                      <Card className="h-100 border-0 shadow-sm rounded-4 overflow-hidden blog-card-item">
                        <Card.Img
                          variant="top"
                          src={art.image}
                          style={{ height: '200px', objectFit: 'cover' }}
                        />
                        <Card.Body className="d-flex flex-column justify-content-between p-4">
                          <div>
                            <div className="blog-card-badge mb-2">{art.category}</div>
                            <Card.Title className="blog-card-title fs-5 mb-2">{art.title}</Card.Title>
                            <Card.Text className="blog-card-summary mb-3">{art.summary}</Card.Text>
                          </div>

                          <div className="d-flex justify-content-between align-items-center pt-3 border-top text-muted small">
                            <span className="d-flex align-items-center gap-1">
                              <Clock size={14} /> {art.readTime || '5 min read'}
                            </span>
                            <span className="text-primary fw-semibold d-flex align-items-center gap-1">
                              Read Article <ArrowRight size={14} />
                            </span>
                          </div>
                        </Card.Body>
                      </Card>
                    </Link>
                  </Col>
                );
              })}
            </Row>
          )}
        </Container>
      </section>

      <Footer />

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default Blogs;
