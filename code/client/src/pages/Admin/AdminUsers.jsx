import React, { useState } from 'react';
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
  UserPlus
} from 'lucide-react';
import './AdminUsers.css';

const mockUsers = [
  {
    id: 'USR-101',
    name: 'Sarah Connor',
    email: 'sarah.connor@zillowpremier.com',
    phone: '(310) 555-0192',
    role: 'Premier Agent',
    license: 'CA-RE-994821',
    status: 'Active',
    verified: true,
    listingsCount: 14,
    rating: 4.9,
    avatar: 'SC',
    joined: 'Jan 2024'
  },
  {
    id: 'USR-102',
    name: 'Michael Scott',
    email: 'm.scott@realtygroup.com',
    phone: '(206) 555-0144',
    role: 'Premier Agent',
    license: 'WA-RE-339210',
    status: 'Active',
    verified: true,
    listingsCount: 8,
    rating: 4.7,
    avatar: 'MS',
    joined: 'Mar 2024'
  },
  {
    id: 'USR-103',
    name: 'John Doe',
    email: 'john.doe@gmail.com',
    phone: '(512) 555-0812',
    role: 'Buyer',
    license: 'N/A',
    status: 'Active',
    verified: false,
    listingsCount: 0,
    rating: 5.0,
    avatar: 'JD',
    joined: 'May 2025'
  },
  {
    id: 'USR-104',
    name: 'Rachel Green',
    email: 'rachel.g@luxuryhomes.com',
    phone: '(512) 555-0999',
    role: 'Premier Agent',
    license: 'TX-RE-882109',
    status: 'Pending Verification',
    verified: false,
    listingsCount: 5,
    rating: 4.8,
    avatar: 'RG',
    joined: 'Jul 2026'
  },
  {
    id: 'USR-105',
    name: 'Harvey Specter',
    email: 'harvey@specterestates.com',
    phone: '(305) 555-7777',
    role: 'Premier Agent',
    license: 'FL-RE-100293',
    status: 'Active',
    verified: true,
    listingsCount: 22,
    rating: 5.0,
    avatar: 'HS',
    joined: 'Nov 2023'
  }
];

function AdminUsers() {
  const [usersList, setUsersList] = useState(mockUsers);
  const [roleFilter, setRoleFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUsers = usersList.filter((u) => {
    const matchesRole =
      roleFilter === 'All' ||
      (roleFilter === 'Agents' && u.role === 'Premier Agent') ||
      (roleFilter === 'Buyers' && u.role === 'Buyer') ||
      (roleFilter === 'Pending' && u.status === 'Pending Verification');

    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.phone.includes(searchQuery);

    return matchesRole && matchesSearch;
  });

  const toggleVerification = (id) => {
    setUsersList((prev) =>
      prev.map((user) =>
        user.id === id
          ? {
              ...user,
              verified: !user.verified,
              status: !user.verified ? 'Active' : 'Pending Verification'
            }
          : user
      )
    );
  };

  return (
    <div className="admin-users-page">
      {/* Header */}
      <div className="users-header-bar">
        <div>
          <h2 className="page-title">User & Agent Directory</h2>
          <p className="page-subtitle">Manage agent licensing verification, buyer accounts, and platform permissions.</p>
        </div>
        <button className="btn-add-user">
          <UserPlus size={18} />
          <span>Invite New Agent</span>
        </button>
      </div>

      {/* Filter Controls */}
      <div className="table-controls-card">
        <div className="filter-pills">
          {['All', 'Agents', 'Buyers', 'Pending'].map((role) => (
            <button
              key={role}
              className={`filter-pill-btn ${roleFilter === role ? 'active' : ''}`}
              onClick={() => setRoleFilter(role)}
            >
              {role}
            </button>
          ))}
        </div>

        <div className="controls-search">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, email, phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Users Data Table */}
      <div className="users-table-card">
        <div className="table-responsive">
          <table className="admin-data-table">
            <thead>
              <tr>
                <th>User / Agent Name</th>
                <th>Role</th>
                <th>License State</th>
                <th>Active Listings</th>
                <th>Rating</th>
                <th>Verification Badge</th>
                <th>Joined</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="user-cell">
                      <div className="user-avatar-circle">{u.avatar}</div>
                      <div>
                        <div className="user-name">{u.name}</div>
                        <div className="user-contact">
                          <Mail size={12} /> {u.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`role-pill ${u.role === 'Premier Agent' ? 'role-agent' : 'role-buyer'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td>
                    <span className="license-tag">{u.license}</span>
                  </td>
                  <td className="fw-700">{u.listingsCount} Listings</td>
                  <td>
                    <div className="rating-cell">
                      <Star size={14} fill="#f59e0b" color="#f59e0b" />
                      <span>{u.rating}</span>
                    </div>
                  </td>
                  <td>
                    <button
                      className={`verification-toggle-btn ${u.verified ? 'is-verified' : ''}`}
                      onClick={() => toggleVerification(u.id)}
                    >
                      {u.verified ? (
                        <>
                          <ShieldCheck size={14} /> Verified
                        </>
                      ) : (
                        'Unverified'
                      )}
                    </button>
                  </td>
                  <td className="text-muted fs-13">{u.joined}</td>
                  <td>
                    <div className="action-buttons-group">
                      <button className="action-btn" title="Contact User">
                        <Phone size={14} />
                      </button>
                      <button className="action-btn" title="More Options">
                        <MoreVertical size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminUsers;
