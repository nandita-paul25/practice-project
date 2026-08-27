import React, { useState } from 'react';
import { Form, InputGroup, Nav, Button as BsButton } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import './HeroSearch.css';

export const HeroSearch = () => {
  const [activeTab, setActiveTab] = useState('buy');
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const route = activeTab === 'rent' ? '/rent' : activeTab === 'sell' ? '/sell' : '/buy';
    navigate(`${route}?search=${encodeURIComponent(query)}`);
  };

  const handleCityClick = (city) => {
    setQuery(city);
    const route = activeTab === 'rent' ? '/rent' : activeTab === 'sell' ? '/sell' : '/buy';
    navigate(`${route}?search=${encodeURIComponent(city)}`);
  };

  return (
    <div className="hero-container d-flex flex-column align-items-center justify-content-center text-center">
      <h1 className="hero-title display-4 fw-bold">Reimagine home</h1>
      <p className="hero-subtitle fs-5 mb-4">We’ll help you find a place you’ll love</p>

      <div className="search-box-wrapper shadow-lg rounded-3 bg-white w-100 overflow-hidden" style={{ maxWidth: '680px' }}>
        <Nav variant="tabs" defaultActiveKey="buy" className="search-tabs border-bottom bg-light">
          <Nav.Item className="flex-fill">
            <Nav.Link 
              active={activeTab === 'buy'} 
              onClick={() => setActiveTab('buy')}
              className="fw-bold py-3 text-center"
            >
              Buy
            </Nav.Link>
          </Nav.Item>
          <Nav.Item className="flex-fill">
            <Nav.Link 
              active={activeTab === 'rent'} 
              onClick={() => setActiveTab('rent')}
              className="fw-bold py-3 text-center"
            >
              Rent
            </Nav.Link>
          </Nav.Item>
          <Nav.Item className="flex-fill">
            <Nav.Link 
              active={activeTab === 'sell'} 
              onClick={() => setActiveTab('sell')}
              className="fw-bold py-3 text-center"
            >
              Sell
            </Nav.Link>
          </Nav.Item>
        </Nav>

        <Form onSubmit={handleSearch} className="p-2">
          <InputGroup>
            <Form.Control
              type="text"
              className="border-0 shadow-none py-3 px-3 fs-6"
              placeholder={
                activeTab === 'sell' 
                  ? 'Enter your home address to get an instant estimate'
                  : 'Enter an address, neighborhood, city, or ZIP code'
              }
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <BsButton 
              type="submit" 
              variant="primary" 
              className="px-4 rounded-3 d-flex align-items-center justify-content-center"
              style={{ backgroundColor: '#006aff', borderColor: '#006aff' }}
            >
              <Search size={22} />
            </BsButton>
          </InputGroup>
        </Form>
      </div>

      <div className="search-tags d-flex gap-2 justify-content-center mt-3 flex-wrap">
        {['New York', 'Los Angeles', 'Miami', 'Austin'].map((city) => (
          <span 
            key={city} 
            className="badge rounded-pill bg-white bg-opacity-25 text-white px-3 py-2 fw-normal cursor-pointer"
            style={{ cursor: 'pointer', backdropFilter: 'blur(4px)' }}
            onClick={() => handleCityClick(city)}
          >
            {city}
          </span>
        ))}
      </div>
    </div>
  );
};
