import React, { useState, useEffect } from 'react';
import { Modal, Form } from 'react-bootstrap';
import {
  Users,
  ShieldCheck,
  Search,
  CheckCircle,
  XCircle,
  Star,
  Mail,
  Phone,
  Building2,
  MoreVertical,
  UserPlus,
  Loader2,
  RefreshCw,
  Edit2,
  Trash2,
  Briefcase,
  Lock,
  User,
  Plus
} from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './AdminUsers.css';

function AdminUsers({ globalSearch = '', setGlobalSearch }) {
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState(globalSearch || '');

  // Synchronize with global search from top header
  useEffect(() => {
    if (globalSearch !== undefined) {
      setSearchQuery(globalSearch);
    }
  }, [globalSearch]);

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    if (setGlobalSearch) {
      setGlobalSearch(val);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    if (setGlobalSearch) {
      setGlobalSearch('');
    }
  };

  // Modal State for Add/Edit
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null); // null = add, object = edit
  const [formLoading, setFormLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'buyer',
    phone: '',
    licenseNumber: ''
  });

  // Modal State for Delete Confirmation
  const [deletingUser, setDeletingUser] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(API_ENDPOINTS.AUTH.GET_ALL_USERS);
      if (!response.ok) {
        throw new Error('Failed to fetch users directory from database');
      }
      const data = await response.json();
      setUsersList(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleOpenAddModal = () => {
    setEditingUser(null);
    setFormData({
      name: '',
      email: '',
      password: '',
      role: 'buyer',
      phone: '',
      licenseNumber: ''
    });
    setError('');
    setSuccessMsg('');
    setShowModal(true);
  };

  const handleOpenEditModal = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name || '',
      email: user.email || '',
      password: '', // Leave blank unless updating
      role: user.role || 'buyer',
      phone: user.phone || '',
      licenseNumber: user.licenseNumber || ''
    });
    setError('');
    setSuccessMsg('');
    setShowModal(true);
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setError('');
    setSuccessMsg('');

    try {
      const isEdit = !!editingUser;
      const endpoint = isEdit
        ? API_ENDPOINTS.AUTH.UPDATE_USER(editingUser._id)
        : API_ENDPOINTS.AUTH.CREATE_USER;
      const method = isEdit ? 'PUT' : 'POST';

      const response = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error saving user details.');
      }

      setSuccessMsg(isEdit ? 'User details updated successfully!' : 'New user created successfully!');
      setShowModal(false);
      fetchUsers();
    } catch (err) {
      setError(err.message);
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!deletingUser) return;
    setFormLoading(true);
    try {
      const response = await fetch(API_ENDPOINTS.AUTH.DELETE_USER(deletingUser._id), {
        method: 'DELETE'
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to delete user.');
      }

      setSuccessMsg(`User ${deletingUser.name || deletingUser.email} deleted successfully.`);
      setDeletingUser(null);
      fetchUsers();
    } catch (err) {
      setError(err.message);
    } finally {
      setFormLoading(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Recent';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const agentsCount = usersList.filter((u) => u.role === 'agent').length;
  const buyersCount = usersList.filter((u) => u.role === 'buyer').length;
  const adminsCount = usersList.filter((u) => u.role === 'admin').length;

  const filteredUsers = usersList.filter((u) => {
    const matchesRole =
      roleFilter === 'All' ||
      (roleFilter === 'Agents' && u.role === 'agent') ||
      (roleFilter === 'Buyers' && u.role === 'buyer') ||
      (roleFilter === 'Admins' && u.role === 'admin');

    if (!matchesRole) return false;
    if (!searchQuery || !searchQuery.trim()) return true;

    const term = searchQuery.trim().toLowerCase();
    const cleanTerm = term.replace(/[^a-z0-9]/gi, '');

    const name = (u.name || '').toLowerCase();
    const email = (u.email || '').toLowerCase();
    const phone = u.phone || '';
    const cleanPhone = phone.replace(/\D/g, '');
    const license = (u.licenseNumber || '').toLowerCase();
    const cleanLicense = license.replace(/[^a-z0-9]/gi, '');
    const role = (u.role || '').toLowerCase();
    const id = (u._id || '').toLowerCase();

    return (
      name.includes(term) ||
      email.includes(term) ||
      phone.toLowerCase().includes(term) ||
      (cleanTerm.length > 0 && cleanPhone.includes(cleanTerm)) ||
      license.includes(term) ||
      (cleanTerm.length > 0 && cleanLicense.includes(cleanTerm)) ||
      role.includes(term) ||
      (term === 'agent' && role === 'agent') ||
      (term === 'buyer' && role === 'buyer') ||
      (term === 'admin' && role === 'admin') ||
      id.includes(term)
    );
  });

  return (
    <div className="admin-users-page">
      {/* Header */}
      <div className="users-header-bar">
        <div>
          <h2 className="page-title">User & Agent Directory</h2>
          <p className="page-subtitle">
            Manage real registered users, agents, and platform administrator accounts in database.
          </p>
        </div>
        <div className="d-flex gap-2">
          <button className="btn-add-user" onClick={handleOpenAddModal}>
            <Plus size={18} />
            <span>Add New User</span>
          </button>
          <button className="btn-secondary-custom btn-sm py-2 px-3" onClick={fetchUsers} title="Refresh Table">
            <RefreshCw size={16} className={loading ? 'spin' : ''} />
          </button>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="kpi-grid mb-3">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Total Registered Accounts</span>
            <div className="kpi-icon icon-blue">
              <Users size={20} />
            </div>
          </div>
          <div className="kpi-value">{loading ? '...' : usersList.length}</div>
          <div className="kpi-footer text-muted">
            <span>Live database count</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Premier Agents</span>
            <div className="kpi-icon icon-indigo">
              <ShieldCheck size={20} />
            </div>
          </div>
          <div className="kpi-value">{loading ? '...' : agentsCount}</div>
          <div className="kpi-footer text-success">
            <span>Verified Agents</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Buyers & Renters</span>
            <div className="kpi-icon icon-green">
              <User size={20} />
            </div>
          </div>
          <div className="kpi-value">{loading ? '...' : buyersCount}</div>
          <div className="kpi-footer text-muted">
            <span>Active Platform Users</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">System Administrators</span>
            <div className="kpi-icon icon-amber">
              <Lock size={20} />
            </div>
          </div>
          <div className="kpi-value">{loading ? '...' : adminsCount}</div>
          <div className="kpi-footer text-muted">
            <span>Full Control Access</span>
          </div>
        </div>
      </div>

      {/* Success / Error Alerts */}
      {error && (
        <div className="alert alert-danger py-2 px-3 small rounded-3 mb-3">
          {error}
        </div>
      )}
      {successMsg && (
        <div className="alert alert-success py-2 px-3 small rounded-3 mb-3">
          {successMsg}
        </div>
      )}

      {/* Filter Controls */}
      <div className="table-controls-card">
        <div className="filter-pills">
          {[
            { label: 'All', count: usersList.length },
            { label: 'Agents', count: agentsCount },
            { label: 'Buyers', count: buyersCount },
            { label: 'Admins', count: adminsCount },
          ].map(({ label, count }) => (
            <button
              key={label}
              className={`filter-pill-btn ${roleFilter === label ? 'active' : ''}`}
              onClick={() => setRoleFilter(label)}
            >
              {label} <span className="badge bg-secondary ms-1">{loading ? '...' : count}</span>
            </button>
          ))}
        </div>

        <div className="controls-search">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, email, phone, license, role..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={handleClearSearch}
              title="Clear search"
            >
              <XCircle size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Users Data Table */}
      <div className="users-table-card">
        {loading ? (
          <div className="text-center py-5">
            <Loader2 size={32} className="spin text-primary mb-2" />
            <p className="text-muted small mb-0">Loading registered users from MongoDB...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <p className="mb-2 fw-semibold">
              {searchQuery
                ? `No registered users found matching "${searchQuery}".`
                : roleFilter !== 'All'
                ? `No accounts found in "${roleFilter}" role.`
                : 'No registered users found in database.'}
            </p>
            {searchQuery && (
              <button className="btn btn-sm btn-outline-primary rounded-pill px-3 mt-1" onClick={handleClearSearch}>
                Clear Search Filter
              </button>
            )}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="admin-data-table">
              <thead>
                <tr>
                  <th>User / Agent Name</th>
                  <th>Role</th>
                  <th>License Number</th>
                  <th>Phone Number</th>
                  <th>Verification Status</th>
                  <th>Date Registered</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u._id}>
                    <td>
                      <div className="user-cell">
                        <div className="user-avatar-circle">{getInitials(u.name || u.email)}</div>
                        <div>
                          <div className="user-name">{u.name || 'Registered User'}</div>
                          <div className="user-contact">
                            <Mail size={12} /> {u.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span
                        className={`role-pill ${
                          u.role === 'agent'
                            ? 'role-agent'
                            : u.role === 'admin'
                            ? 'role-admin'
                            : 'role-buyer'
                        }`}
                      >
                        {u.role === 'agent'
                          ? 'Premier Agent'
                          : u.role === 'admin'
                          ? 'System Admin'
                          : 'Buyer'}
                      </span>
                    </td>
                    <td>
                      <span className="license-tag">{u.licenseNumber || 'N/A'}</span>
                    </td>
                    <td className="fw-600 text-muted fs-13">{u.phone || 'N/A'}</td>
                    <td>
                      <span className="verification-badge is-verified">
                        <ShieldCheck size={14} /> {u.role === 'admin' ? 'Superverified Admin' : u.licenseNumber ? 'Verified Agent' : 'Verified Account'}
                      </span>
                    </td>
                    <td className="text-muted fs-13">{formatDate(u.createdAt)}</td>
                    <td>
                      <div className="action-buttons-group">
                        <button
                          className="action-btn edit"
                          title="Edit User Info"
                          onClick={() => handleOpenEditModal(u)}
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          className="action-btn delete"
                          title="Delete User"
                          onClick={() => setDeletingUser(u)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ADD / EDIT USER MODAL */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold fs-5">
            {editingUser ? 'Edit User Details' : 'Add New Account'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleFormSubmit}>
          <Modal.Body className="p-4">
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold small">Full Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleFormChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold small">Email Address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                placeholder="user@example.com"
                value={formData.email}
                onChange={handleFormChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold small">
                {editingUser ? 'New Password (leave blank to keep unchanged)' : 'Password'}
              </Form.Label>
              <Form.Control
                type="password"
                name="password"
                placeholder={editingUser ? '••••••••••••' : 'Enter password'}
                value={formData.password}
                onChange={handleFormChange}
                required={!editingUser}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold small">Account Role</Form.Label>
              <Form.Select name="role" value={formData.role} onChange={handleFormChange}>
                <option value="buyer">Buyer / Renter</option>
                <option value="agent">Real Estate Agent</option>
                <option value="admin">System Admin</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold small">Phone Number</Form.Label>
              <Form.Control
                type="tel"
                name="phone"
                placeholder="(555) 000-0000"
                value={formData.phone}
                onChange={handleFormChange}
              />
            </Form.Group>

            {formData.role === 'agent' && (
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold small">License / BRE Number</Form.Label>
                <Form.Control
                  type="text"
                  name="licenseNumber"
                  placeholder="Auto-generated if left empty"
                  value={formData.licenseNumber}
                  onChange={handleFormChange}
                />
              </Form.Group>
            )}
          </Modal.Body>
          <Modal.Footer className="border-top-0 pt-0">
            <button
              type="button"
              className="btn btn-light rounded-3 px-3 fw-semibold small"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary rounded-3 px-4 fw-bold small"
              disabled={formLoading}
            >
              {formLoading ? 'Saving...' : editingUser ? 'Save Changes' : 'Create User'}
            </button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* DELETE CONFIRMATION MODAL */}
      <Modal show={!!deletingUser} onHide={() => setDeletingUser(null)} centered size="sm">
        <Modal.Body className="text-center p-4">
          <Trash2 size={40} className="text-danger mb-3" />
          <h5 className="fw-bold mb-2">Delete User Account?</h5>
          <p className="small text-muted mb-4">
            Are you sure you want to delete <strong>{deletingUser?.name || deletingUser?.email}</strong>? This action cannot be undone.
          </p>
          <div className="d-flex justify-content-center gap-2">
            <button
              type="button"
              className="btn btn-light rounded-3 px-3 fw-semibold small"
              onClick={() => setDeletingUser(null)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-danger rounded-3 px-3 fw-bold small"
              onClick={handleDeleteUser}
              disabled={formLoading}
            >
              {formLoading ? 'Deleting...' : 'Confirm Delete'}
            </button>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default AdminUsers;
