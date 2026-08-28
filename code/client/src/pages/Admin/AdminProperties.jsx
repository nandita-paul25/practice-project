import React, { useState, useEffect } from 'react';
import {
  Building2,
  Search,
  Plus,
  Filter,
  Edit,
  Trash2,
  Eye,
  Star,
  Check,
  X,
  MapPin,
  DollarSign,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Tag,
  Home,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './AdminProperties.css';

const DEFAULT_PROPERTIES = [
  {
    id: 'MLS-98432',
    title: 'Modern Waterfront Villa',
    location: '742 Evergreen Terr, Malibu, CA 90265',
    price: '$4,850,000',
    numericPrice: 4850000,
    type: 'For Sale',
    category: 'Single Family',
    beds: 5,
    baths: 6,
    sqft: '4,500',
    status: 'Active',
    featured: true,
    views: 1240,
    agent: 'Sarah Connor',
    dateAdded: '2026-08-10',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'MLS-88210',
    title: 'Downtown Penthouse Suite',
    location: '100 Pine Street, Seattle, WA 98101',
    price: '$6,200 / mo',
    numericPrice: 6200,
    type: 'For Rent',
    category: 'Condo',
    beds: 3,
    baths: 3,
    sqft: '2,100',
    status: 'Active',
    featured: false,
    views: 890,
    agent: 'Michael Scott',
    dateAdded: '2026-08-15',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'MLS-77491',
    title: 'Suburban Family Residence',
    location: '450 Oak Ave, Austin, TX 78701',
    price: '$890,000',
    numericPrice: 890000,
    type: 'For Sale',
    category: 'Single Family',
    beds: 4,
    baths: 3,
    sqft: '2,800',
    status: 'Pending',
    featured: true,
    views: 2150,
    agent: 'Rachel Green',
    dateAdded: '2026-08-01',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'MLS-66320',
    title: 'Luxury Beachfront Condo',
    location: '220 Ocean Dr, Miami, FL 33139',
    price: '$1,450,000',
    numericPrice: 1450000,
    type: 'For Sale',
    category: 'Condo',
    beds: 2,
    baths: 2.5,
    sqft: '1,750',
    status: 'Active',
    featured: false,
    views: 3410,
    agent: 'Harvey Specter',
    dateAdded: '2026-07-28',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'MLS-55110',
    title: 'Modern Minimalist Loft',
    location: '55 Loft Way, Brooklyn, NY 11201',
    price: '$3,800 / mo',
    numericPrice: 3800,
    type: 'For Rent',
    category: 'Apartment',
    beds: 1,
    baths: 1.5,
    sqft: '1,100',
    status: 'Draft',
    featured: false,
    views: 140,
    agent: 'Sarah Connor',
    dateAdded: '2026-08-22',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'MLS-44820',
    title: 'Beverly Hills Architectural Estate',
    location: '90210 Sunset Blvd, Beverly Hills, CA 90210',
    price: '$9,750,000',
    numericPrice: 9750000,
    type: 'For Sale',
    category: 'Single Family',
    beds: 6,
    baths: 8,
    sqft: '7,200',
    status: 'Active',
    featured: true,
    views: 4120,
    agent: 'Harvey Specter',
    dateAdded: '2026-08-18',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'MLS-33104',
    title: 'Victorian Historic Townhouse',
    location: '1840 Fillmore St, San Francisco, CA 94115',
    price: '$2,950,000',
    numericPrice: 2950000,
    type: 'For Sale',
    category: 'Townhouse',
    beds: 4,
    baths: 3.5,
    sqft: '3,400',
    status: 'Active',
    featured: false,
    views: 1890,
    agent: 'Rachel Green',
    dateAdded: '2026-08-05',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'MLS-22910',
    title: 'Luxury Skyline High-Rise',
    location: '401 N Michigan Ave, Chicago, IL 60611',
    price: '$4,500 / mo',
    numericPrice: 4500,
    type: 'For Rent',
    category: 'Apartment',
    beds: 2,
    baths: 2,
    sqft: '1,450',
    status: 'Active',
    featured: false,
    views: 960,
    agent: 'Michael Scott',
    dateAdded: '2026-08-12',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'MLS-11840',
    title: 'Ranch Style Modern Oasis',
    location: '1200 Ranch Rd, Dallas, TX 75201',
    price: '$1,120,000',
    numericPrice: 1120000,
    type: 'For Sale',
    category: 'Single Family',
    beds: 4,
    baths: 4,
    sqft: '3,600',
    status: 'Pending',
    featured: false,
    views: 1430,
    agent: 'Sarah Connor',
    dateAdded: '2026-08-19',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'MLS-10492',
    title: 'Tribeca Designer Loft',
    location: '75 Hudson St, New York, NY 10013',
    price: '$8,900 / mo',
    numericPrice: 8900,
    type: 'For Rent',
    category: 'Condo',
    beds: 3,
    baths: 3.5,
    sqft: '2,900',
    status: 'Active',
    featured: true,
    views: 3100,
    agent: 'Harvey Specter',
    dateAdded: '2026-08-08',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=400&q=80',
  }
];

function AdminProperties({ isModalOpen, setIsModalOpen }) {
  const [properties, setProperties] = useState(DEFAULT_PROPERTIES);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [previewProperty, setPreviewProperty] = useState(null);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_ENDPOINTS.PROPERTIES.BASE);
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          const formatted = data.map((item, idx) => ({
            id: `MLS-${item._id.slice(-5).toUpperCase()}`,
            rawId: item._id,
            title: item.title,
            location: `${item.address}, ${item.city}, ${item.state} ${item.zipCode}`,
            price: item.listingStatus === 'For Rent' ? `$${Number(item.price).toLocaleString()} / mo` : `$${Number(item.price).toLocaleString()}`,
            numericPrice: item.price,
            type: item.listingStatus || 'For Sale',
            category: item.type || 'Single Family',
            beds: item.bedrooms || 3,
            baths: item.bathrooms || 2,
            sqft: item.sqft ? item.sqft.toLocaleString() : '2,000',
            status: item.listingStatus === 'Pending' ? 'Pending' : 'Active',
            featured: idx % 3 === 0,
            views: 1000 + idx * 350,
            agent: item.agent?.name || 'Elaine Spears',
            dateAdded: item.createdAt ? item.createdAt.split('T')[0] : '2026-08-20',
            image: item.images && item.images.length > 0 ? item.images[0] : 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80',
          }));
          setProperties(formatted);
          localStorage.setItem('zillow_properties_list', JSON.stringify(formatted));
        }
      }
    } catch (err) {
      console.error('Error fetching properties from MongoDB backend:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    type: 'For Sale',
    category: 'Single Family',
    beds: '3',
    baths: '2',
    sqft: '2000',
    status: 'Active',
    agent: 'Sarah Connor',
    latitude: '37.7749',
    longitude: '-122.4194',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80'
  });

  // Derived Dynamic Category Counts
  const countAll = properties.length;
  const countForSale = properties.filter((p) => p.type === 'For Sale').length;
  const countForRent = properties.filter((p) => p.type === 'For Rent').length;
  const countPending = properties.filter((p) => p.status === 'Pending').length;
  const countDraft = properties.filter((p) => p.status === 'Draft').length;
  const countFeatured = properties.filter((p) => p.featured).length;

  // Filter Logic
  const filteredProperties = properties.filter((prop) => {
    const matchesFilter =
      filterType === 'All' ||
      (filterType === 'For Sale' && prop.type === 'For Sale') ||
      (filterType === 'For Rent' && prop.type === 'For Rent') ||
      (filterType === 'Pending' && prop.status === 'Pending') ||
      (filterType === 'Draft' && prop.status === 'Draft') ||
      (filterType === 'Featured' && prop.featured);

    const term = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !term ||
      prop.title.toLowerCase().includes(term) ||
      prop.location.toLowerCase().includes(term) ||
      prop.id.toLowerCase().includes(term) ||
      prop.agent.toLowerCase().includes(term) ||
      prop.category.toLowerCase().includes(term);

    return matchesFilter && matchesSearch;
  });

  const handleToggleFeatured = (id) => {
    setProperties((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, featured: !item.featured } : item
      )
    );
  };

  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to delete listing ${id}?`)) {
      setProperties((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleOpenAddModal = () => {
    setFormData({
      title: '',
      location: '',
      price: '',
      type: 'For Sale',
      category: 'Single Family',
      beds: '3',
      baths: '2',
      sqft: '2000',
      status: 'Active',
      agent: 'Sarah Connor',
      latitude: '37.7749',
      longitude: '-122.4194',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80'
    });
    setSelectedProperty(null);
    setIsModalOpen(true);
  };

  const handleEditModal = (prop) => {
    setSelectedProperty(prop);
    setFormData({
      title: prop.title || '',
      location: prop.location || '',
      price: prop.price || '',
      type: prop.type || 'For Sale',
      category: prop.category || 'Single Family',
      beds: prop.beds || '3',
      baths: prop.baths || '2',
      sqft: prop.sqft || '2000',
      status: prop.status || 'Active',
      agent: prop.agent || 'Sarah Connor',
      latitude: prop.latitude || '37.7749',
      longitude: prop.longitude || '-122.4194',
      image: prop.image || ''
    });
    setIsModalOpen(true);
  };

  const handleSaveProperty = (e) => {
    e.preventDefault();
    if (selectedProperty) {
      // Update existing
      setProperties((prev) =>
        prev.map((item) =>
          item.id === selectedProperty.id ? { ...item, ...formData } : item
        )
      );
    } else {
      // Create new
      const newId = `MLS-${Math.floor(10000 + Math.random() * 90000)}`;
      const newProp = {
        id: newId,
        ...formData,
        featured: false,
        views: 1,
        dateAdded: new Date().toISOString().split('T')[0]
      };
      setProperties([newProp, ...properties]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="admin-properties-page">
      {/* Action & Header */}
      <div className="properties-header-bar">
        <div>
          <h2 className="page-title">Property Listings Management</h2>
          <p className="page-subtitle">Manage, edit, publish, and monitor real estate inventory across MLS feeds.</p>
        </div>
        <button className="btn-add-property" onClick={handleOpenAddModal}>
          <Plus size={18} />
          <span>Add New Property</span>
        </button>
      </div>

      {/* Dynamic Summary KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Total Portfolio Listings</span>
            <div className="kpi-icon icon-blue">
              <Building2 size={20} />
            </div>
          </div>
          <div className="kpi-value">{countAll}</div>
          <div className="kpi-footer text-muted">
            <span>Active MLS Portfolio</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Homes For Sale</span>
            <div className="kpi-icon icon-indigo">
              <Home size={20} />
            </div>
          </div>
          <div className="kpi-value">{countForSale}</div>
          <div className="kpi-footer text-success">
            <span>Sale Inventory</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Rental Properties</span>
            <div className="kpi-icon icon-green">
              <Tag size={20} />
            </div>
          </div>
          <div className="kpi-value">{countForRent}</div>
          <div className="kpi-footer text-muted">
            <span>Lease Inventory</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Featured Listings</span>
            <div className="kpi-icon icon-amber">
              <Sparkles size={20} />
            </div>
          </div>
          <div className="kpi-value">{countFeatured}</div>
          <div className="kpi-footer text-success">
            <span>Premier Promoted</span>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="table-controls-card">
        <div className="filter-pills">
          {[
            { type: 'All', count: countAll },
            { type: 'For Sale', count: countForSale },
            { type: 'For Rent', count: countForRent },
            { type: 'Pending', count: countPending },
            { type: 'Draft', count: countDraft },
            { type: 'Featured', count: countFeatured },
          ].map(({ type, count }) => (
            <button
              key={type}
              className={`filter-pill-btn ${filterType === type ? 'active' : ''}`}
              onClick={() => setFilterType(type)}
            >
              {type} <span className="pill-count">{count}</span>
            </button>
          ))}
        </div>

        <div className="controls-search">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Filter by title, address, agent, MLS ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search" onClick={() => setSearchQuery('')}>
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Data Table */}
      <div className="properties-table-card">
        <div className="table-responsive">
          <table className="admin-data-table">
            <thead>
              <tr>
                <th>MLS ID / Property</th>
                <th>Category</th>
                <th>Price</th>
                <th>Specs</th>
                <th>Listing Agent</th>
                <th>Views</th>
                <th>Status</th>
                <th>Featured</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProperties.length > 0 ? (
                filteredProperties.map((prop) => (
                  <tr key={prop.id}>
                    <td>
                      <div className="prop-cell">
                        <img src={prop.image} alt={prop.title} className="prop-thumb" />
                        <div>
                          <div className="prop-title-text">{prop.title}</div>
                          <div className="prop-address">
                            <MapPin size={12} /> {prop.location}
                          </div>
                          <span className="prop-mls-id">{prop.id}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="category-pill">{prop.category}</span>
                      <small className="d-block text-muted mt-1">{prop.type}</small>
                    </td>
                    <td className="fw-800 text-dark">{prop.price}</td>
                    <td>
                      <div className="prop-specs-cell">
                        <span>{prop.beds} bds</span> • <span>{prop.baths} ba</span> • <span>{prop.sqft} sqft</span>
                      </div>
                    </td>
                    <td className="fw-600">{prop.agent}</td>
                    <td>
                      <div className="views-count">
                        <Eye size={14} /> {prop.views}
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge status-${prop.status.toLowerCase()}`}>
                        {prop.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className={`star-toggle-btn ${prop.featured ? 'is-featured' : ''}`}
                        onClick={() => handleToggleFeatured(prop.id)}
                        title={prop.featured ? 'Remove Featured' : 'Mark as Featured'}
                      >
                        <Star size={16} fill={prop.featured ? '#f59e0b' : 'none'} />
                      </button>
                    </td>
                    <td>
                      <div className="action-buttons-group">
                        <button className="action-btn view" onClick={() => setPreviewProperty(prop)} title="Preview Property Details">
                          <Eye size={15} />
                        </button>
                        <button className="action-btn edit" onClick={() => handleEditModal(prop)} title="Edit Property">
                          <Edit size={15} />
                        </button>
                        <button className="action-btn delete" onClick={() => handleDelete(prop.id)} title="Delete Property">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="text-center py-5 text-muted">
                    <p className="mb-1 fw-semibold">No properties match your filter criteria.</p>
                    {searchQuery && (
                      <button className="btn btn-sm btn-outline-primary rounded-pill px-3 mt-1" onClick={() => setSearchQuery('')}>
                        Clear Search Filter
                      </button>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer Pagination */}
        <div className="table-footer-pagination">
          <span className="text-muted fs-13">Showing 1 to {filteredProperties.length} of {properties.length} listings</span>
          <div className="pagination-btns">
            <button className="page-btn" disabled><ChevronLeft size={16} /></button>
            <button className="page-btn active">1</button>
            <button className="page-btn"><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>

      {/* Add / Edit Property Modal */}
      {isModalOpen && (
        <div className="modal-backdrop-custom">
          <div className="modal-content-custom">
            <div className="modal-header-custom">
              <h3>{selectedProperty ? 'Edit Property Listing' : 'Add New Property Listing'}</h3>
              <button className="modal-close-btn" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProperty}>
              <div className="modal-body-custom">
                <div className="form-group-row">
                  <div className="form-field">
                    <label>Property Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Modern Waterfront Villa"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label>Price Display</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. $4,850,000 or $3,500 / mo"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label>Full Address / Location</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 742 Evergreen Terr, Malibu, CA 90265"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>

                <div className="form-group-row">
                  <div className="form-field">
                    <label>Map Latitude</label>
                    <input
                      type="number"
                      step="any"
                      placeholder="e.g. 37.7749"
                      value={formData.latitude}
                      onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label>Map Longitude</label>
                    <input
                      type="number"
                      step="any"
                      placeholder="e.g. -122.4194"
                      value={formData.longitude}
                      onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group-row">
                  <div className="form-field">
                    <label>Listing Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    >
                      <option value="For Sale">For Sale</option>
                      <option value="For Rent">For Rent</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      <option value="Single Family">Single Family</option>
                      <option value="Condo">Condo</option>
                      <option value="Townhouse">Townhouse</option>
                      <option value="Apartment">Apartment</option>
                      <option value="Multi-Family">Multi-Family</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    >
                      <option value="Active">Active</option>
                      <option value="Pending">Pending</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>
                </div>

                <div className="form-group-row">
                  <div className="form-field">
                    <label>Bedrooms</label>
                    <input
                      type="number"
                      value={formData.beds}
                      onChange={(e) => setFormData({ ...formData, beds: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label>Bathrooms</label>
                    <input
                      type="number"
                      step="0.5"
                      value={formData.baths}
                      onChange={(e) => setFormData({ ...formData, baths: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label>Square Feet</label>
                    <input
                      type="text"
                      value={formData.sqft}
                      onChange={(e) => setFormData({ ...formData, sqft: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group-row">
                  <div className="form-field">
                    <label>Listing Agent</label>
                    <input
                      type="text"
                      value={formData.agent}
                      onChange={(e) => setFormData({ ...formData, agent: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label>Image URL</label>
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer-custom">
                <button type="button" className="btn-cancel" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-save">
                  Save Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Property Preview Modal */}
      {previewProperty && (
        <div className="modal-backdrop-custom">
          <div className="modal-content-custom">
            <div className="modal-header-custom">
              <div className="d-flex align-items-center gap-2">
                <Building2 size={20} className="text-primary" />
                <h3 className="mb-0">Property Preview & Details</h3>
              </div>
              <button className="modal-close-btn" onClick={() => setPreviewProperty(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="modal-body-custom">
              {/* Banner Image */}
              <div className="preview-modal-banner mb-3">
                <img src={previewProperty.image} alt={previewProperty.title} />
                <span className="preview-type-badge">{previewProperty.type}</span>
              </div>

              {/* Title & Price */}
              <div className="d-flex justify-content-between align-items-start mb-2">
                <div>
                  <h4 className="fw-bold text-dark mb-1">{previewProperty.title}</h4>
                  <p className="text-muted small mb-0 d-flex align-items-center gap-1">
                    <MapPin size={14} className="text-primary" /> {previewProperty.location}
                  </p>
                </div>
                <div className="text-end">
                  <div className="fs-4 fw-extrabold text-primary">{previewProperty.price}</div>
                  <span className="prop-mls-id">{previewProperty.id}</span>
                </div>
              </div>

              {/* Specs Grid */}
              <div className="preview-specs-grid my-3">
                <div className="spec-box">
                  <span className="spec-value">{previewProperty.beds}</span>
                  <span className="spec-label">Bedrooms</span>
                </div>
                <div className="spec-box">
                  <span className="spec-value">{previewProperty.baths}</span>
                  <span className="spec-label">Bathrooms</span>
                </div>
                <div className="spec-box">
                  <span className="spec-value">{previewProperty.sqft}</span>
                  <span className="spec-label">Square Feet</span>
                </div>
                <div className="spec-box">
                  <span className="spec-value">{previewProperty.category}</span>
                  <span className="spec-label">Property Type</span>
                </div>
              </div>

              {/* Status & Agent Info */}
              <div className="row g-3 p-3 bg-light rounded-3 border">
                <div className="col-6">
                  <span className="text-muted small d-block mb-1">Listing Status</span>
                  <span className={`status-badge status-${previewProperty.status.toLowerCase()}`}>
                    {previewProperty.status}
                  </span>
                  {previewProperty.featured && (
                    <span className="badge bg-warning text-dark ms-2">⭐ Featured</span>
                  )}
                </div>
                <div className="col-6">
                  <span className="text-muted small d-block mb-1">Assigned Agent</span>
                  <span className="fw-bold text-dark fs-14">{previewProperty.agent}</span>
                </div>
                <div className="col-6">
                  <span className="text-muted small d-block mb-1">Total Page Views</span>
                  <span className="fw-semibold text-muted fs-14 d-flex align-items-center gap-1">
                    <Eye size={14} /> {previewProperty.views} Views
                  </span>
                </div>
                <div className="col-6">
                  <span className="text-muted small d-block mb-1">Date Added</span>
                  <span className="fw-semibold text-muted fs-14">{previewProperty.dateAdded}</span>
                </div>
              </div>
            </div>

            <div className="modal-footer-custom">
              <button
                type="button"
                className="btn-cancel"
                onClick={() => setPreviewProperty(null)}
              >
                Close Preview
              </button>
              <button
                type="button"
                className="btn-save"
                onClick={() => {
                  const p = previewProperty;
                  setPreviewProperty(null);
                  handleEditModal(p);
                }}
              >
                Edit Listing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProperties;
