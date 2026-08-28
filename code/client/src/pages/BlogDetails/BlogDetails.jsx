import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Badge, Card, Breadcrumb, Spinner } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { ArrowLeft, Clock, User, Calendar, Share2, BookOpen, CheckCircle2 } from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './BlogDetails.css';

const MOCK_ARTICLE = {
  _id: '1',
  title: 'First-Time Homebuyer’s Complete Checklist',
  category: 'Buying Advice',
  readTime: '5 min read',
  image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
  summary: 'Essential step-by-step guidance on credit scores, pre-approval, down payments, and closing costs.',
  content: `
    <h2>Navigating Your First Home Purchase</h2>
    <p>Buying your first home is one of the most exciting financial milestones of your life. However, it can also feel overwhelming without a structured roadmap. Here is everything you need to know before putting down an offer.</p>
    
    <h3>1. Assess Your Financial Health</h3>
    <p>Before touring properties, review your credit score (target 620+ for conventional loans), total debt-to-income ratio (DTI), and calculate your emergency savings fund. Remember that homeownership involves ongoing costs like property taxes, homeowner insurance, and maintenance.</p>

    <h3>2. Get Pre-Approved for a Mortgage</h3>
    <p>A mortgage pre-approval letter demonstrates to sellers that you are a qualified buyer. Work with certified lenders to compare fixed-rate interest options and determine how much house you can comfortably afford.</p>

    <h3>3. Partner with a Verified Local Agent</h3>
    <p>An experienced Premier Agent understands neighborhood micro-trends, hidden inventory, and negotiation strategies to help you secure your dream home under fair market value.</p>
  `,
  author: 'Sarah Jenkins, Real Estate Specialist',
  createdAt: new Date().toISOString()
};

export const BlogDetails = () => {
  const { id } = useParams();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.BLOGS.DETAILS(id));
        if (response.ok) {
          const data = await response.json();
          if (data) {
            setBlog(data);
            setLoading(false);
            return;
          }
        }
      } catch (err) {
        console.warn('API fetch failed, checking local storage:', err);
      }

      // Local storage fallback
      const stored = localStorage.getItem('zillow_blogs_list');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          const found = parsed.find((b) => (b._id || b.id || b.slug) == id);
          if (found) {
            setBlog(found);
            setLoading(false);
            return;
          }
        } catch (e) {
          console.error('Local storage parse error:', e);
        }
      }

      setBlog(MOCK_ARTICLE);
      setLoading(false);
    };

    fetchArticle();
  }, [id]);

  return (
    <div className="blog-details-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <Container className="py-4 flex-grow-1">
        <Breadcrumb className="mb-4">
          <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/' }}>Home</Breadcrumb.Item>
          <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/blogs' }}>Guides & Insights</Breadcrumb.Item>
          <Breadcrumb.Item active>{blog?.title || 'Article'}</Breadcrumb.Item>
        </Breadcrumb>

        <Link to="/blogs" className="text-primary text-decoration-none fw-semibold d-inline-flex align-items-center gap-1 mb-4">
          <ArrowLeft size={16} /> Back to All Guides
        </Link>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
            <p className="mt-2 text-muted">Loading article...</p>
          </div>
        ) : !blog ? (
          <div className="text-center py-5">
            <h3>Article not found</h3>
            <p className="text-muted">The guide you are looking for does not exist or has been removed.</p>
          </div>
        ) : (
          <Row className="justify-content-center">
            <Col lg={9}>
              {/* Category & Title */}
              <div className="mb-3">
                <Badge bg="primary" className="px-3 py-2 text-uppercase fw-bold mb-2" style={{ backgroundColor: '#006aff' }}>
                  {blog.category}
                </Badge>
                <h1 className="display-5 fw-bold text-dark mb-3">{blog.title}</h1>
                <p className="fs-5 text-secondary lead mb-4">{blog.summary}</p>
              </div>

              {/* Author & Meta Meta info */}
              <div className="d-flex align-items-center justify-content-between p-3 bg-light rounded-4 mb-4">
                <div className="d-flex align-items-center gap-3">
                  <div className="author-avatar-placeholder">
                    {blog.author ? blog.author.charAt(0) : 'Z'}
                  </div>
                  <div>
                    <div className="fw-bold text-dark">{blog.author || 'Zillow Editorial Team'}</div>
                    <div className="text-muted small d-flex align-items-center gap-3">
                      <span className="d-flex align-items-center gap-1"><Calendar size={14} /> {new Date(blog.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      <span className="d-flex align-items-center gap-1"><Clock size={14} /> {blog.readTime || '5 min read'}</span>
                    </div>
                  </div>
                </div>

                <button
                  className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-1 rounded-pill px-3"
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Article link copied to clipboard!');
                  }}
                >
                  <Share2 size={16} /> Share
                </button>
              </div>

              {/* Hero Image */}
              <img src={blog.image} alt={blog.title} className="blog-hero-cover mb-4 shadow-sm" />

              {/* Key Takeaways */}
              <div className="takeaways-box">
                <h5 className="fw-bold text-primary mb-2 d-flex align-items-center gap-2">
                  <CheckCircle2 size={20} /> Key Takeaways
                </h5>
                <ul className="mb-0 text-secondary ps-3">
                  <li>Get pre-approved before touring homes to lock in your buying power.</li>
                  <li>Factor in property taxes, insurance, and emergency repair funds.</li>
                  <li>Work with top-rated Premier Agents for competitive offer negotiation.</li>
                </ul>
              </div>

              {/* Article Content */}
              <div
                className="blog-article-content mb-5"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />

              {/* Author Card Footer */}
              <Card className="bg-light border-0 rounded-4 p-4 mb-5">
                <div className="d-flex align-items-center gap-3">
                  <div className="author-avatar-placeholder" style={{ width: '56px', height: '56px', fontSize: '1.5rem' }}>
                    {blog.author ? blog.author.charAt(0) : 'Z'}
                  </div>
                  <div>
                    <h5 className="fw-bold text-dark mb-1">Written by {blog.author || 'Zillow Editorial Team'}</h5>
                    <p className="text-secondary small mb-0">Providing trusted real estate analysis, mortgage guidance, and neighborhood insights for buyers, sellers, and renters nationwide.</p>
                  </div>
                </div>
              </Card>
            </Col>
          </Row>
        )}
      </Container>

      <Footer />

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default BlogDetails;
