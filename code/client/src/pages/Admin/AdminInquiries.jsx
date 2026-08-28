import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Search,
  Calendar,
  Phone,
  Mail,
  Building2,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Send,
  Trash2,
  X,
  RefreshCw
} from 'lucide-react';
import { API_ENDPOINTS } from '../../config/apiConfig';
import './AdminInquiries.css';

const DEFAULT_INQUIRIES = [
  {
    _id: '1',
    id: '1',
    leadName: 'Alexander Wright',
    email: 'alex.wright@techcorp.com',
    phone: '(555) 234-5678',
    type: 'In-Person Tour Request',
    property: 'Modern Waterfront Villa (MLS-98432)',
    preferredDate: 'Saturday, Aug 29 @ 2:00 PM',
    message: 'Hello, I would like to schedule an in-person tour for this property with my buyer agent.',
    status: 'New',
    assignedAgent: 'Sarah Connor',
    receivedTime: '10 mins ago'
  },
  {
    _id: '2',
    id: '2',
    leadName: 'Elena Rostova',
    email: 'elena.rostova@gmail.com',
    phone: '(555) 876-5432',
    type: 'Contact Agent Form',
    property: 'Downtown Penthouse Suite (MLS-88210)',
    preferredDate: 'Immediate',
    message: 'Are pets allowed in this penthouse unit? Also what is the minimum lease term?',
    status: 'In Contact',
    assignedAgent: 'Michael Scott',
    receivedTime: '2 hours ago'
  },
  {
    _id: '3',
    id: '3',
    leadName: 'David Miller',
    email: 'david.m@austinhomes.org',
    phone: '(555) 345-6789',
    type: 'Zestimate Valuation',
    property: '124 Oak Street, Austin, TX 78701',
    preferredDate: 'N/A',
    message: 'I am planning to sell my 4 bed house in Austin. Looking for an updated Zestimate & seller consultation.',
    status: 'Closed',
    assignedAgent: 'Rachel Green',
    receivedTime: '1 day ago'
  },
  {
    _id: '4',
    id: '4',
    leadName: 'Sophia Loren',
    email: 'sophia.loren@designstudio.io',
    phone: '(555) 998-1122',
    type: 'Mortgage Pre-Approval',
    property: 'General Inquiry',
    preferredDate: 'N/A',
    message: 'Looking to get connected with a loan officer for mortgage rates on a $1.2M home.',
    status: 'New',
    assignedAgent: 'Unassigned',
    receivedTime: '3 hours ago'
  }
];

function AdminInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [replyMessage, setReplyMessage] = useState('');

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_ENDPOINTS.INQUIRIES.BASE);
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setInquiries(data);
          localStorage.setItem('zillow_inquiries_list', JSON.stringify(data));
          setLoading(false);
          return;
        }
      }
    } catch (err) {
      console.warn('API fetch failed for inquiries, trying local storage:', err);
    }

    // Local Storage Fallback
    const stored = localStorage.getItem('zillow_inquiries_list');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setInquiries(parsed);
        setLoading(false);
        return;
      } catch (e) {}
    }

    setInquiries(DEFAULT_INQUIRIES);
    localStorage.setItem('zillow_inquiries_list', JSON.stringify(DEFAULT_INQUIRIES));
    setLoading(false);
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const filteredInquiries = inquiries.filter((inq) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Tours') return inq.type?.includes('Tour');
    if (activeFilter === 'Valuations') return inq.type?.includes('Valuation');
    if (activeFilter === 'New') return inq.status === 'New';
    return true;
  });

  const updateStatus = async (id, newStatus) => {
    try {
      const response = await fetch(API_ENDPOINTS.INQUIRIES.UPDATE_STATUS(id), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (response.ok) {
        fetchInquiries();
        if (selectedInquiry && (selectedInquiry._id === id || selectedInquiry.id === id)) {
          setSelectedInquiry((prev) => ({ ...prev, status: newStatus }));
        }
        return;
      }
    } catch (err) {
      console.error('API update status failed:', err);
    }

    // LocalStorage fallback update
    const updated = inquiries.map((item) =>
      (item._id === id || item.id === id) ? { ...item, status: newStatus } : item
    );
    setInquiries(updated);
    localStorage.setItem('zillow_inquiries_list', JSON.stringify(updated));

    if (selectedInquiry && (selectedInquiry._id === id || selectedInquiry.id === id)) {
      setSelectedInquiry((prev) => ({ ...prev, status: newStatus }));
    }
  };

  const handleDeleteInquiry = async (id) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;

    try {
      const response = await fetch(API_ENDPOINTS.INQUIRIES.UPDATE_STATUS(id), {
        method: 'DELETE'
      });
      if (response.ok) {
        setSelectedInquiry(null);
        fetchInquiries();
        return;
      }
    } catch (err) {
      console.error('API delete inquiry failed:', err);
    }

    // LocalStorage fallback delete
    const updated = inquiries.filter((item) => (item._id || item.id) !== id);
    setInquiries(updated);
    localStorage.setItem('zillow_inquiries_list', JSON.stringify(updated));
    setSelectedInquiry(null);
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyMessage.trim() || !selectedInquiry) return;
    const targetId = selectedInquiry._id || selectedInquiry.id;
    alert(`Reply email sent to ${selectedInquiry.email}!`);
    updateStatus(targetId, 'In Contact');
    setReplyMessage('');
  };

  return (
    <div className="admin-inquiries-page">
      {/* Header */}
      <div className="inquiries-header-bar">
        <div>
          <h2 className="page-title">Leads & Tour Inquiries CRM</h2>
          <p className="page-subtitle">Track incoming home tour requests, valuation inquiries, and agent message leads.</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="table-controls-card">
        <div className="filter-pills">
          {['All', 'New', 'Tours', 'Valuations'].map((tab) => (
            <button
              key={tab}
              className={`filter-pill-btn ${activeFilter === tab ? 'active' : ''}`}
              onClick={() => setActiveFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Layout: Lead List + Drawer Details */}
      <div className="inquiries-grid">
        {/* Left Column: Lead List */}
        <div className="inquiries-list-card">
          {filteredInquiries.map((inq) => (
            <div
              key={inq.id}
              className={`inquiry-item-card ${selectedInquiry?.id === inq.id ? 'active' : ''}`}
              onClick={() => setSelectedInquiry(inq)}
            >
              <div className="inq-header">
                <span className="inq-name">{inq.leadName}</span>
                <span className={`inq-status-badge status-${inq.status.toLowerCase().replace(' ', '-')}`}>
                  {inq.status}
                </span>
              </div>

              <div className="inq-type">{inq.type}</div>
              <div className="inq-property"><Building2 size={13} /> {inq.property}</div>

              <div className="inq-footer">
                <span><Clock size={12} /> {inq.receivedTime}</span>
                <span className="text-primary fw-600">Assigned: {inq.assignedAgent}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Lead Detail View / Reply */}
        <div className="inquiry-detail-card">
          {selectedInquiry ? (
            <div className="detail-view-container">
              <div className="detail-header">
                <div>
                  <span className="detail-id">{selectedInquiry.id}</span>
                  <h3 className="detail-title">{selectedInquiry.leadName}</h3>
                  <div className="detail-tags">
                    <span className="badge-tag">{selectedInquiry.type}</span>
                    <span className="badge-tag bg-light text-dark">{selectedInquiry.receivedTime}</span>
                  </div>
                </div>
                <div className="status-dropdown">
                  <select
                    value={selectedInquiry.status}
                    onChange={(e) => updateStatus(selectedInquiry.id, e.target.value)}
                  >
                    <option value="New">Mark New</option>
                    <option value="In Contact">Mark In Contact</option>
                    <option value="Closed">Mark Closed</option>
                  </select>
                </div>
              </div>

              <div className="detail-info-grid">
                <div className="info-box">
                  <span className="info-label"><Mail size={14} /> Email Address</span>
                  <span className="info-val">{selectedInquiry.email}</span>
                </div>
                <div className="info-box">
                  <span className="info-label"><Phone size={14} /> Phone Number</span>
                  <span className="info-val">{selectedInquiry.phone}</span>
                </div>
                <div className="info-box col-span-2">
                  <span className="info-label"><Building2 size={14} /> Target Listing / Property</span>
                  <span className="info-val fw-700">{selectedInquiry.property}</span>
                </div>
                <div className="info-box col-span-2">
                  <span className="info-label"><Calendar size={14} /> Preferred Date / Time</span>
                  <span className="info-val">{selectedInquiry.preferredDate}</span>
                </div>
              </div>

              <div className="message-box-card">
                <div className="message-label">Lead Message Content</div>
                <p className="message-text">"{selectedInquiry.message}"</p>
              </div>

              {/* Reply Form */}
              <form className="reply-box-form" onSubmit={handleSendReply}>
                <label className="fw-700 fs-13 mb-2 d-block">Quick Reply / Note to Lead</label>
                <textarea
                  rows="3"
                  placeholder="Type your response to send via email / SMS..."
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                ></textarea>
                <div className="d-flex justify-content-end mt-2">
                  <button type="submit" className="btn-send-reply">
                    <Send size={15} /> Send Reply
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="no-selection-placeholder">
              <MessageSquare size={48} className="text-muted mb-3" />
              <h4>Select an Inquiry from the list</h4>
              <p>Click on any lead on the left to view full message details, preferred tour date, and respond.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminInquiries;
