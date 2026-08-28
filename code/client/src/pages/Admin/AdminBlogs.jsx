import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Badge, Alert, Card, Spinner } from 'react-bootstrap';
import { Plus, Edit2, Trash2, BookOpen, ExternalLink, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './AdminBlogs.css';

const DEFAULT_BLOGS = [
  {
    _id: '1',
    id: '1',
    title: 'First-Time Homebuyer’s Complete Checklist',
    category: 'Buying Advice',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80',
    summary: 'Essential step-by-step guidance on credit scores, pre-approval, down payments, and closing costs.',
    content: 'Buying your first home is one of the most exciting financial milestones of your life...',
    author: 'Sarah Jenkins, Real Estate Specialist',
    createdAt: new Date().toISOString()
  },
  {
    _id: '2',
    id: '2',
    title: 'Should You Rent or Buy a Home in 2026?',
    category: 'Market Trends',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    summary: 'Comparing interest rates, home value appreciation, and monthly costs to decide.',
    content: 'Deciding between renting and buying depends on your personal financial goals...',
    author: 'David Miller, Market Analyst',
    createdAt: new Date().toISOString()
  },
  {
    _id: '3',
    id: '3',
    title: '10 High-ROI Home Improvements Before Selling',
    category: 'Home Improvement',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    summary: 'Boost your home’s resale market value with these cost-effective renovation projects.',
    content: 'Not all renovation dollars are created equal. Prioritize high-impact upgrades...',
    author: 'Elena Rostova, Staging Expert',
    createdAt: new Date().toISOString()
  }
];

export const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Buying Advice',
    readTime: '5 min read',
    image: '',
    summary: '',
    content: '',
    author: 'Zillow Editorial Team',
    tags: ''
  });

  const fetchBlogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_ENDPOINTS.BLOGS.BASE);
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setBlogs(data);
          localStorage.setItem('zillow_blogs_list', JSON.stringify(data));
          setLoading(false);
          return;
        }
      }
    } catch (err) {
      console.warn('API fetch failed for blogs, falling back to local storage:', err);
    }

    // Local Storage Fallback
    const stored = localStorage.getItem('zillow_blogs_list');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setBlogs(parsed);
      } catch (e) {
        setBlogs(DEFAULT_BLOGS);
      }
    } else {
      setBlogs(DEFAULT_BLOGS);
      localStorage.setItem('zillow_blogs_list', JSON.stringify(DEFAULT_BLOGS));
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleOpenAdd = () => {
    setEditingBlog(null);
    setFormData({
      title: '',
      category: 'Buying Advice',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80',
      summary: '',
      content: '',
      author: 'Zillow Editorial Team',
      tags: 'Real Estate, Housing'
    });
    setShowModal(true);
  };

  const handleOpenEdit = (blog) => {
    setEditingBlog(blog);
    setFormData({
      title: blog.title || '',
      category: blog.category || 'Buying Advice',
      readTime: blog.readTime || '5 min read',
      image: blog.image || '',
      summary: blog.summary || '',
      content: blog.content || '',
      author: blog.author || 'Zillow Editorial Team',
      tags: Array.isArray(blog.tags) ? blog.tags.join(', ') : blog.tags || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;

    try {
      const response = await fetch(API_ENDPOINTS.BLOGS.DETAILS(id), {
        method: 'DELETE'
      });
      if (response.ok) {
        fetchBlogs();
        return;
      }
    } catch (err) {
      console.error('API delete error:', err);
    }

    // Local Storage fallback delete
    const updated = blogs.filter((b) => (b._id || b.id) !== id);
    setBlogs(updated);
    localStorage.setItem('zillow_blogs_list', JSON.stringify(updated));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.image || !formData.summary) {
      alert('Please fill in title, image URL, and summary');
      return;
    }

    const payload = {
      ...formData,
      tags: formData.tags.split(',').map((t) => t.trim())
    };

    if (editingBlog) {
      // Edit mode
      const blogId = editingBlog._id || editingBlog.id;
      try {
        const response = await fetch(API_ENDPOINTS.BLOGS.DETAILS(blogId), {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (response.ok) {
          setShowModal(false);
          fetchBlogs();
          return;
        }
      } catch (err) {
        console.error('API update failed:', err);
      }

      // LocalStorage update
      const updated = blogs.map((b) => {
        if ((b._id || b.id) === blogId) {
          return { ...b, ...payload };
        }
        return b;
      });
      setBlogs(updated);
      localStorage.setItem('zillow_blogs_list', JSON.stringify(updated));
    } else {
      // Create mode
      try {
        const response = await fetch(API_ENDPOINTS.BLOGS.BASE, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (response.ok) {
          setShowModal(false);
          fetchBlogs();
          return;
        }
      } catch (err) {
        console.error('API create failed:', err);
      }

      // LocalStorage create
      const newObj = {
        _id: 'local_' + Date.now(),
        id: 'local_' + Date.now(),
        ...payload,
        createdAt: new Date().toISOString()
      };
      const updated = [newObj, ...blogs];
      setBlogs(updated);
      localStorage.setItem('zillow_blogs_list', JSON.stringify(updated));
    }

    setShowModal(false);
  };

  return (
    <div className="admin-blogs-container">
      <div className="blogs-header">
        <div>
          <h2>Real Estate Guides & Blogs</h2>
          <p className="text-muted small mb-0">Manage published articles, guides, and real estate market insights.</p>
        </div>
        <div className="d-flex gap-2">
          <Button variant="outline-secondary" size="sm" onClick={fetchBlogs} className="d-flex align-items-center gap-1">
            <RefreshCw size={16} /> Refresh
          </Button>
          <Button variant="primary" size="sm" onClick={handleOpenAdd} className="d-flex align-items-center gap-1" style={{ backgroundColor: '#006aff' }}>
            <Plus size={18} /> Add New Article
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
          <p className="mt-2 text-muted">Loading blog posts...</p>
        </div>
      ) : blogs.length === 0 ? (
        <Card className="text-center p-5 border-dashed">
          <BookOpen size={48} className="text-muted mx-auto mb-3" />
          <h5>No blog articles found</h5>
          <p className="text-muted small">Click "Add New Article" to publish your first guide.</p>
        </Card>
      ) : (
        <Card className="border-0 shadow-sm rounded-3 overflow-hidden">
          <Table hover responsive className="align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th style={{ width: '80px' }}>Cover</th>
                <th>Title & Author</th>
                <th>Category</th>
                <th>Read Time</th>
                <th>Date</th>
                <th style={{ width: '120px' }} className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {blogs.map((b) => {
                const id = b._id || b.id;
                return (
                  <tr key={id}>
                    <td>
                      <img src={b.image} alt={b.title} className="blog-thumb" />
                    </td>
                    <td>
                      <div className="table-blog-title">{b.title}</div>
                      <div className="text-muted small">{b.author || 'Zillow Editorial Team'}</div>
                    </td>
                    <td>
                      <span className="badge-category">{b.category}</span>
                    </td>
                    <td><small className="text-muted">{b.readTime}</small></td>
                    <td><small className="text-muted">{new Date(b.createdAt || Date.now()).toLocaleDateString()}</small></td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-1">
                        <Link to={`/blog/${id}`} target="_blank" className="blog-action-btn edit text-secondary" title="View Public Post">
                          <ExternalLink size={16} />
                        </Link>
                        <button className="blog-action-btn edit text-primary" onClick={() => handleOpenEdit(b)} title="Edit Article">
                          <Edit2 size={16} />
                        </button>
                        <button className="blog-action-btn delete text-danger" onClick={() => handleDelete(id)} title="Delete Article">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </Card>
      )}

      {/* Add / Edit Blog Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        <Form onSubmit={handleSubmit}>
          <Modal.Header closeButton>
            <Modal.Title>{editingBlog ? 'Edit Blog Article' : 'Add New Blog Article'}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Article Title</Form.Label>
              <Form.Control
                type="text"
                required
                placeholder="e.g. First-Time Homebuyer’s Complete Checklist"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </Form.Group>

            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <Form.Label className="fw-semibold">Category</Form.Label>
                <Form.Select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="Buying Advice">Buying Advice</option>
                  <option value="Market Trends">Market Trends</option>
                  <option value="Home Improvement">Home Improvement</option>
                  <option value="Selling Tips">Selling Tips</option>
                  <option value="Mortgages & Loans">Mortgages & Loans</option>
                </Form.Select>
              </div>
              <div className="col-md-6">
                <Form.Label className="fw-semibold">Read Time</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="e.g. 5 min read"
                  value={formData.readTime}
                  onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                />
              </div>
            </div>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Cover Image URL</Form.Label>
              <Form.Control
                type="url"
                required
                placeholder="https://images.unsplash.com/..."
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Short Summary / Excerpt</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                required
                placeholder="Brief excerpt displayed on home page cards..."
                value={formData.summary}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Full Article Content (HTML / Text)</Form.Label>
              <Form.Control
                as="textarea"
                rows={6}
                required
                placeholder="Detailed article body content..."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              />
            </Form.Group>

            <div className="row g-3">
              <div className="col-md-6">
                <Form.Label className="fw-semibold">Author</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Zillow Editorial Team"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <Form.Label className="fw-semibold">Tags (comma separated)</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Real Estate, Buying, Finance"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                />
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button variant="primary" type="submit" style={{ backgroundColor: '#006aff' }}>
              {editingBlog ? 'Save Changes' : 'Publish Article'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminBlogs;
