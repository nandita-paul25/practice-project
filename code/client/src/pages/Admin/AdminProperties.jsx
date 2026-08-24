import React, { useState } from 'react';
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
  Sparkles
} from 'lucide-react';
import './AdminProperties.css';

const initialProperties = [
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
];

function AdminProperties({ isModalOpen, setIsModalOpen }) {
  const [properties, setProperties] = useState(initialProperties);
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProperty, setSelectedProperty] = useState(null);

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
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80'
  });

  // Filter Logic
  const filteredProperties = properties.filter((prop) => {
    const matchesFilter =
      filterType === 'All' ||
      (filterType === 'For Sale' && prop.type === 'For Sale') ||
      (filterType === 'For Rent' && prop.type === 'For Rent') ||
      (filterType === 'Pending' && prop.status === 'Pending') ||
      (filterType === 'Draft' && prop.status === 'Draft') ||
      (filterType === 'Featured' && prop.featured);

    const matchesSearch =
      prop.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prop.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prop.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prop.agent.toLowerCase().includes(searchQuery.toLowerCase());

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
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80'
    });
    setSelectedProperty(null);
    setIsModalOpen(true);
  };

  const handleEditModal = (prop) => {
    setSelectedProperty(prop);
    setFormData({
      title: prop.title,
      location: prop.location,
      price: prop.price,
      type: prop.type,
      category: prop.category,
      beds: prop.beds,
      baths: prop.baths,
      sqft: prop.sqft,
      status: prop.status,
      agent: prop.agent,
      image: prop.image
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
      {/* Action & Filter Header */}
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

      {/* Filter Bar */}
      <div className="table-controls-card">
        <div className="filter-pills">
          {['All', 'For Sale', 'For Rent', 'Pending', 'Draft', 'Featured'].map((type) => (
            <button
              key={type}
              className={`filter-pill-btn ${filterType === type ? 'active' : ''}`}
              onClick={() => setFilterType(type)}
            >
              {type}
              {type === 'All' && <span className="pill-count">{properties.length}</span>}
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
                    No properties match your filter criteria.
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
    </div>
  );
}

export default AdminProperties;
