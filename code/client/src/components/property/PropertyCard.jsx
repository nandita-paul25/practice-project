import React, { useState, useEffect } from 'react';
import { Card, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { isHomeSaved, toggleSavedHome, subscribeWishlist } from '../../utils/wishlistService';
import './Property.css';

export const PropertyCard = ({ property, onClick }) => {
  const navigate = useNavigate();
  const propId = property ? (property.id || property._id) : null;
  const [isSaved, setIsSaved] = useState(() => isHomeSaved(propId));

  useEffect(() => {
    setIsSaved(isHomeSaved(propId));
    const unsubscribe = subscribeWishlist(() => {
      setIsSaved(isHomeSaved(propId));
    });
    return () => unsubscribe();
  }, [propId]);

  const handleCardClick = () => {
    if (onClick) {
      onClick(property);
    } else if (propId) {
      navigate(`/property/${propId}`);
    }
  };

  const toggleSave = (e) => {
    e.stopPropagation();
    if (property) {
      const newStatus = toggleSavedHome(property);
      setIsSaved(newStatus);
    }
  };

  const getBadgeBg = (status) => {
    switch (status) {
      case 'NEW': return 'success';
      case 'PRICE CUT': return 'danger';
      default: return 'primary';
    }
  };

  return (
    <Card 
      className="h-100 shadow-sm border-1 rounded-3 overflow-hidden property-card" 
      onClick={handleCardClick}
    >
      <div className="position-relative overflow-hidden" style={{ height: '220px' }}>
        <Card.Img 
          variant="top" 
          src={property.image} 
          alt={property.address} 
          className="w-100 h-100 object-fit-cover property-img"
        />
        {property.status && (
          <Badge 
            bg={getBadgeBg(property.status)} 
            className="position-absolute top-0 start-0 m-3 px-2 py-1 text-uppercase fw-bold"
          >
            {property.status}
          </Badge>
        )}
        <button 
          className={`favorite-btn position-absolute top-0 end-0 m-3 ${isSaved ? 'active' : ''}`} 
          onClick={toggleSave}
          aria-label="Save home"
        >
          <Heart size={18} fill={isSaved ? '#e0245e' : 'none'} color={isSaved ? '#e0245e' : 'currentColor'} />
        </button>
      </div>

      <Card.Body className="p-3">
        <div className="fs-4 fw-bold text-dark mb-1">${property.price.toLocaleString()}</div>
        <div className="d-flex align-items-center gap-2 small fw-semibold text-dark mb-2">
          <span>{property.beds} <span className="text-muted fw-normal">bds</span></span>
          <span className="text-muted">|</span>
          <span>{property.baths} <span className="text-muted fw-normal">ba</span></span>
          <span className="text-muted">|</span>
          <span>{property.sqft.toLocaleString()} <span className="text-muted fw-normal">sqft</span></span>
        </div>
        <Card.Text className="text-secondary small text-truncate mb-2">
          {property.address}
        </Card.Text>
        {property.broker && (
          <div className="text-muted text-uppercase micro-text" style={{ fontSize: '11px', letterSpacing: '0.5px' }}>
            {property.broker}
          </div>
        )}
      </Card.Body>
    </Card>
  );
};
