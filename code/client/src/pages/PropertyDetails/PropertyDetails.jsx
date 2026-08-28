import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Badge, Form, Alert, Modal } from 'react-bootstrap';
import { Navbar } from '../../components/navbar/Navbar';
import { Footer } from '../../components/footer/Footer';
import { AuthModal } from '../../components/auth/AuthModal';
import { Button } from '../../components/ui/Button';
import { 
  Heart, 
  Share2, 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Calendar, 
  Eye, 
  CheckCircle2, 
  Phone, 
  Mail, 
  UserCheck, 
  ShieldCheck, 
  DollarSign, 
  ArrowLeft,
  Building,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  Images
} from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import { isHomeSaved, toggleSavedHome, subscribeWishlist } from '../../utils/wishlistService';
import './PropertyDetails.css';

export const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSaved, setIsSaved] = useState(false);

  // Lightbox Modal State
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Contact / Tour Form state
  const [tourType, setTourType] = useState('in-person');
  const [tourDate, setTourDate] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [message, setMessage] = useState('I am interested in scheduling a tour or receiving more information about this property.');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    const fetchPropertyDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_ENDPOINTS.PROPERTIES.BASE}/${id}`);
        if (response.ok) {
          const data = await response.json();
          setProperty(data);
          setIsSaved(isHomeSaved(data._id || data.id));
          setLoading(false);
          return;
        }
      } catch (err) {
        console.error('API fetch failed for property details:', err);
      }

      // LocalStorage or Mock Fallback by ID
      const stored = localStorage.getItem('zillow_properties_list');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          const found = parsed.find(p => String(p.id || p.rawId || p._id) === String(id));
          if (found) {
            const formatted = {
              _id: found.id || found.rawId || found._id,
              title: found.title || found.location,
              address: found.address || found.location || found.title,
              city: found.city || 'Seattle',
              state: found.state || 'WA',
              zipCode: found.zipCode || '98101',
              price: found.price || found.numericPrice || 750000,
              bedrooms: found.beds || found.bedrooms || 3,
              bathrooms: found.baths || found.bathrooms || 2,
              sqft: found.sqft || 2000,
              listingStatus: found.status || found.listingStatus || 'For Sale',
              type: found.type || 'Single Family',
              images: found.images || [
                found.image || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
              ],
              description: found.description || 'Luxurious residence with open layout, hardwood floors, chef kitchen, and private backyard retreat.',
              viewsCount: (found.viewsCount || 120) + 1,
              agent: found.agent || { name: 'Sarah Jenkins', phone: '(206) 555-0192', email: 'sarah.j@zillowpartner.com' }
            };
            setProperty(formatted);
            setIsSaved(isHomeSaved(formatted._id));
            setLoading(false);
            return;
          }
        } catch (e) {
          console.error('Error parsing stored properties:', e);
        }
      }

      // Default generated property fallback
      const defaultProperty = {
        _id: id || 'prop-default',
        title: '742 Evergreen Terrace Luxury Residence',
        address: '742 Evergreen Terrace, Seattle, WA 98101',
        city: 'Seattle',
        state: 'WA',
        zipCode: '98101',
        price: 785000,
        bedrooms: 4,
        bathrooms: 3,
        sqft: 2650,
        listingStatus: 'For Sale',
        type: 'Single Family',
        images: [
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80'
        ],
        description: 'Exquisite home featuring high ceilings, energy-efficient appliances, spacious master suite with walk-in closet, and a private landscaped backyard.',
        viewsCount: 245,
        agent: { name: 'Sarah Jenkins', phone: '(206) 555-0192', email: 'sarah.j@zillowpartner.com' }
      };

      setProperty(defaultProperty);
      setIsSaved(isHomeSaved(defaultProperty._id));
      setLoading(false);
    };

    fetchPropertyDetail();

    const unsubscribe = subscribeWishlist(() => {
      if (property) setIsSaved(isHomeSaved(property._id || property.id));
    });
    return () => unsubscribe();
  }, [id]);

  const propImages = property && property.images && property.images.length > 0
    ? property.images
    : ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'];

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setShowLightbox(true);
  };

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % propImages.length);
  };

  const prevImage = () => {
    setLightboxIndex((prev) => (prev - 1 + propImages.length) % propImages.length);
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!showLightbox) return;
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') setShowLightbox(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showLightbox, propImages.length]);

  const handleToggleWishlist = () => {
    if (property) {
      const newStatus = toggleSavedHome(property);
      setIsSaved(newStatus);
    }
  };

  const handleTourSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      leadName: senderName || 'Anonymous Lead',
      email: senderEmail || 'buyer@gmail.com',
      phone: senderPhone || '(555) 123-4567',
      type: tourType === 'in-person' ? 'In-Person Tour Request' : 'Contact Agent Form',
      property: `${property.address}, ${property.city} (${property.title || 'Property'})`,
      preferredDate: tourDate ? `Date: ${tourDate}` : 'Immediate',
      message: message || 'Hello, I am interested in scheduling a property tour.',
      status: 'New',
      assignedAgent: agentObj?.name || 'Sarah Connor',
      receivedTime: 'Just now'
    };

    try {
      await fetch(API_ENDPOINTS.INQUIRIES.BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.warn('API submission failed, persisting inquiry locally:', err);
    }

    // LocalStorage fallback sync
    const stored = localStorage.getItem('zillow_inquiries_list');
    const existing = stored ? JSON.parse(stored) : [];
    const newInquiry = {
      _id: 'inq_' + Date.now(),
      id: 'inq_' + Date.now(),
      ...payload
    };
    localStorage.setItem('zillow_inquiries_list', JSON.stringify([newInquiry, ...existing]));

    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
    }, 5000);
  };

  if (loading) {
    return (
      <div className="bg-light min-vh-100">
        <Navbar onOpenAuth={() => setIsAuthOpen(true)} />
        <Container className="py-5 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading property...</span>
          </div>
          <p className="mt-3 text-muted fw-semibold">Loading property details...</p>
        </Container>
      </div>
    );
  }

  const agentObj = property.agent && typeof property.agent === 'object' ? property.agent : { name: property.agent || 'Sarah Jenkins', phone: '(206) 555-0192', email: 'sarah@zillowpartner.com' };

  return (
    <div className="property-details-page">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      {/* Top Navigation Back Bar */}
      <div className="bg-white border-bottom py-2 shadow-sm">
        <Container>
          <div className="d-flex justify-content-between align-items-center">
            <button 
              onClick={() => navigate(-1)} 
              className="btn btn-link text-decoration-none text-dark fw-semibold p-0 d-flex align-items-center gap-2"
            >
              <ArrowLeft size={18} className="text-primary" /> Back to Search Results
            </button>
            <div className="d-flex align-items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleToggleWishlist}
                className="d-flex align-items-center gap-2"
              >
                <Heart size={16} fill={isSaved ? '#e0245e' : 'none'} color={isSaved ? '#e0245e' : 'currentColor'} />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </Button>
              <Button variant="outline" size="sm" className="d-flex align-items-center gap-2">
                <Share2 size={16} /> Share
              </Button>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-4">
        {/* Interactive Photo Gallery Grid */}
        <div className="gallery-container mb-4">
          <div className="gallery-grid">
            <div className="gallery-item-wrapper" onClick={() => openLightbox(0)}>
              <img src={propImages[0]} alt={property.address} className="main-gallery-img" />
            </div>
            <div className="sub-gallery-column">
              <div className="gallery-item-wrapper" onClick={() => openLightbox(1 % propImages.length)}>
                <img src={propImages[1] || propImages[0]} alt="Property Interior" className="sub-gallery-img" />
              </div>
              <div className="gallery-item-wrapper" onClick={() => openLightbox(2 % propImages.length)}>
                <img src={propImages[2] || propImages[0]} alt="Property View" className="sub-gallery-img" />
              </div>
            </div>
          </div>

          <button className="gallery-overlay-badge" onClick={() => openLightbox(0)}>
            <Images size={16} /> View All {propImages.length} Photos
          </button>
        </div>

        <Row className="g-4">
          {/* LEFT COLUMN: Main Details */}
          <Col lg={8}>
            {/* Header Title & Badges */}
            <div className="bg-white p-4 rounded-4 border shadow-sm mb-4">
              <div className="d-flex align-items-center gap-2 mb-2">
                <Badge bg={property.listingStatus === 'For Rent' ? 'success' : 'primary'} className="px-3 py-2 text-uppercase fs-13">
                  {property.listingStatus || 'FOR SALE'}
                </Badge>
                <Badge bg="info" className="px-3 py-2 text-uppercase fs-13">
                  {property.type || 'Single Family'}
                </Badge>
                <span className="ms-auto text-muted small d-flex align-items-center gap-1">
                  <Eye size={14} className="text-primary" /> {property.viewsCount || 215} Page Views
                </span>
              </div>

              <h1 className="display-5 fw-extrabold text-dark mb-2">${property.price.toLocaleString()}</h1>
              <h4 className="fw-semibold text-secondary mb-3 d-flex align-items-center gap-2">
                <MapPin size={20} className="text-primary" /> {property.address}
              </h4>

              {/* Specs Highlight Grid */}
              <Row className="g-3 text-center border-top border-bottom py-3 my-3">
                <Col xs={4}>
                  <div className="spec-item-wrapper d-flex align-items-center justify-content-center gap-2">
                    <div className="spec-item-icon"><Bed size={24} /></div>
                    <div className="text-start">
                      <div className="fs-4 fw-bold text-dark">{property.bedrooms || property.beds}</div>
                      <div className="text-muted small">Bedrooms</div>
                    </div>
                  </div>
                </Col>
                <Col xs={4}>
                  <div className="spec-item-wrapper d-flex align-items-center justify-content-center gap-2">
                    <div className="spec-item-icon"><Bath size={24} /></div>
                    <div className="text-start">
                      <div className="fs-4 fw-bold text-dark">{property.bathrooms || property.baths}</div>
                      <div className="text-muted small">Bathrooms</div>
                    </div>
                  </div>
                </Col>
                <Col xs={4}>
                  <div className="spec-item-wrapper d-flex align-items-center justify-content-center gap-2">
                    <div className="spec-item-icon"><Square size={24} /></div>
                    <div className="text-start">
                      <div className="fs-4 fw-bold text-dark">{(property.sqft || 2000).toLocaleString()}</div>
                      <div className="text-muted small">Square Feet</div>
                    </div>
                  </div>
                </Col>
              </Row>

              {/* Zestimate Box */}
              <div className="p-3 bg-light rounded-3 d-flex align-items-center justify-content-between border">
                <div>
                  <div className="fw-bold text-dark d-flex align-items-center gap-1">
                    <Sparkles size={16} className="text-warning" /> Zestimate® Home Valuation
                  </div>
                  <div className="text-muted micro-text">Estimated market value based on real-time neighborhood comps</div>
                </div>
                <div className="fs-3 fw-extrabold text-success">
                  ${property.price.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Description Section */}
            <div className="bg-white p-4 rounded-4 border shadow-sm mb-4">
              <h4 className="fw-bold text-dark mb-3">About This Home</h4>
              <p className="text-secondary leading-relaxed fs-6 mb-0">
                {property.description || 'Welcome to this beautiful home! Featuring an open floor plan, gourmet kitchen with quartz countertops, energy-efficient appliances, and a spacious backyard perfect for outdoor gatherings.'}
              </p>
            </div>

            {/* Property Highlights Grid */}
            <div className="bg-white p-4 rounded-4 border shadow-sm mb-4">
              <h4 className="fw-bold text-dark mb-3">Property Features & Details</h4>
              <Row xs={1} md={2} className="g-3">
                <Col>
                  <div className="d-flex align-items-center gap-2 text-dark fs-14 fw-semibold">
                    <CheckCircle2 size={18} className="text-success" /> Central Heating & Air Conditioning
                  </div>
                </Col>
                <Col>
                  <div className="d-flex align-items-center gap-2 text-dark fs-14 fw-semibold">
                    <CheckCircle2 size={18} className="text-success" /> Attached 2-Car Garage & Driveway
                  </div>
                </Col>
                <Col>
                  <div className="d-flex align-items-center gap-2 text-dark fs-14 fw-semibold">
                    <CheckCircle2 size={18} className="text-success" /> Hardwood Flooring Throughout
                  </div>
                </Col>
                <Col>
                  <div className="d-flex align-items-center gap-2 text-dark fs-14 fw-semibold">
                    <CheckCircle2 size={18} className="text-success" /> MLS Verified Property Record
                  </div>
                </Col>
              </Row>
            </div>
          </Col>

          {/* RIGHT COLUMN: Sticky Contact & Schedule Tour Widget */}
          <Col lg={4}>
            <div className="sticky-agent-widget bg-white p-4 rounded-4 border shadow-lg">
              <h4 className="fw-bold text-dark mb-3">Schedule a Tour</h4>

              {submitSuccess && (
                <Alert variant="success" className="rounded-3 small py-2 mb-3">
                  <CheckCircle2 size={16} className="me-1" /> Tour request submitted! An agent will contact you shortly.
                </Alert>
              )}

              {/* Tour Type Selector */}
              <div className="d-flex gap-2 mb-3">
                <button 
                  type="button"
                  className={`tour-type-btn flex-fill text-center ${tourType === 'in-person' ? 'active' : ''}`}
                  onClick={() => setTourType('in-person')}
                >
                  In-Person Tour
                </button>
                <button 
                  type="button"
                  className={`tour-type-btn flex-fill text-center ${tourType === 'video' ? 'active' : ''}`}
                  onClick={() => setTourType('video')}
                >
                  Video Chat
                </button>
              </div>

              <Form onSubmit={handleTourSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-semibold text-dark">Preferred Date</Form.Label>
                  <Form.Control 
                    type="date" 
                    value={tourDate} 
                    onChange={(e) => setTourDate(e.target.value)} 
                    required 
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Control 
                    type="text" 
                    placeholder="Your Full Name" 
                    value={senderName} 
                    onChange={(e) => setSenderName(e.target.value)} 
                    required 
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Control 
                    type="email" 
                    placeholder="Email Address" 
                    value={senderEmail} 
                    onChange={(e) => setSenderEmail(e.target.value)} 
                    required 
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Control 
                    type="tel" 
                    placeholder="Phone Number" 
                    value={senderPhone} 
                    onChange={(e) => setSenderPhone(e.target.value)} 
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Control 
                    as="textarea" 
                    rows={2} 
                    value={message} 
                    onChange={(e) => setMessage(e.target.value)} 
                  />
                </Form.Group>

                <Button type="submit" variant="primary" size="lg" className="w-100 shadow-sm mb-3">
                  Request This Tour
                </Button>
              </Form>

              {/* Listing Agent Contact Card */}
              <div className="p-3 bg-light rounded-3 border">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-primary text-white p-2 rounded-circle">
                    <UserCheck size={24} />
                  </div>
                  <div>
                    <div className="fw-bold text-dark">{agentObj.name || 'Sarah Jenkins'}</div>
                    <div className="text-muted micro-text">Zillow Premier Partner Agent</div>
                    <div className="text-primary small fw-bold mt-1">{agentObj.phone || '(206) 555-0192'}</div>
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* FULLSCREEN IMAGE LIGHTBOX MODAL */}
      <Modal 
        show={showLightbox} 
        onHide={() => setShowLightbox(false)} 
        centered 
        size="xl" 
        dialogClassName="lightbox-modal"
      >
        <Modal.Body className="p-3 position-relative">
          {/* Header Controls */}
          <div className="d-flex justify-content-between align-items-center text-white mb-2 px-2">
            <span className="fw-bold small">
              Photo {lightboxIndex + 1} of {propImages.length}
            </span>
            <button 
              type="button" 
              className="btn btn-link text-white p-0 text-decoration-none"
              onClick={() => setShowLightbox(false)}
            >
              <X size={28} />
            </button>
          </div>

          {/* Main Image Lightbox Display */}
          <div className="lightbox-main-wrapper">
            <button className="lightbox-nav-btn prev" onClick={prevImage} aria-label="Previous photo">
              <ChevronLeft size={28} />
            </button>
            <img 
              src={propImages[lightboxIndex]} 
              alt={`Property photo ${lightboxIndex + 1}`} 
              className="lightbox-img" 
            />
            <button className="lightbox-nav-btn next" onClick={nextImage} aria-label="Next photo">
              <ChevronRight size={28} />
            </button>
          </div>

          {/* Thumbnail Strip */}
          <div className="lightbox-thumbnails">
            {propImages.map((imgUrl, idx) => (
              <img 
                key={idx} 
                src={imgUrl} 
                alt={`Thumbnail ${idx + 1}`} 
                className={`lightbox-thumb-img ${idx === lightboxIndex ? 'active' : ''}`}
                onClick={() => setLightboxIndex(idx)}
              />
            ))}
          </div>
        </Modal.Body>
      </Modal>

      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default PropertyDetails;
