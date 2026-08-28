import React, { useState } from 'react';
import AdminLayout from './AdminLayout';
import AdminDashboard from './AdminDashboard';
import AdminProperties from './AdminProperties';
import AdminUsers from './AdminUsers';
import AdminInquiries from './AdminInquiries';
import AdminProfile from './AdminProfile';
import AdminSettings from './AdminSettings';
import AdminBlogs from './AdminBlogs';

function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isPropertyModalOpen, setIsPropertyModalOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  // Retrieve user role from session
  const storedUser = localStorage.getItem('zillow_user');
  const currentUser = storedUser ? JSON.parse(storedUser) : null;
  const userRole = currentUser?.role || 'agent';

  // Enforce access control: 'users' tab is strictly for Admin role
  const effectiveTab = (activeTab === 'users' && userRole !== 'admin') ? 'dashboard' : activeTab;

  const handleOpenAddProperty = () => {
    setActiveTab('properties');
    setIsPropertyModalOpen(true);
  };

  const renderActiveView = () => {
    switch (effectiveTab) {
      case 'dashboard':
        return (
          <AdminDashboard
            onNavigate={(tab) => setActiveTab(tab)}
            onOpenAddProperty={handleOpenAddProperty}
          />
        );
      case 'properties':
        return (
          <AdminProperties
            isModalOpen={isPropertyModalOpen}
            setIsModalOpen={setIsPropertyModalOpen}
          />
        );
      case 'blogs':
        return <AdminBlogs />;
      case 'users':
        return userRole === 'admin' ? (
          <AdminUsers globalSearch={globalSearch} setGlobalSearch={setGlobalSearch} />
        ) : (
          <AdminDashboard onNavigate={(tab) => setActiveTab(tab)} onOpenAddProperty={handleOpenAddProperty} />
        );
      case 'inquiries':
        return <AdminInquiries />;
      case 'profile':
        return <AdminProfile />;
      case 'settings':
        return <AdminSettings />;
      default:
        return (
          <AdminDashboard
            onNavigate={(tab) => setActiveTab(tab)}
            onOpenAddProperty={handleOpenAddProperty}
          />
        );
    }
  };

  return (
    <AdminLayout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      onOpenAddProperty={handleOpenAddProperty}
      globalSearch={globalSearch}
      setGlobalSearch={setGlobalSearch}
    >
      {renderActiveView()}
    </AdminLayout>
  );
}

export default Admin;
