import React, { useState } from 'react';
import AdminLayout from './AdminLayout';
import AdminDashboard from './AdminDashboard';
import AdminProperties from './AdminProperties';
import AdminUsers from './AdminUsers';
import AdminInquiries from './AdminInquiries';
import AdminSettings from './AdminSettings';

function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isPropertyModalOpen, setIsPropertyModalOpen] = useState(false);

  const handleOpenAddProperty = () => {
    setActiveTab('properties');
    setIsPropertyModalOpen(true);
  };

  const renderActiveView = () => {
    switch (activeTab) {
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
      case 'users':
        return <AdminUsers />;
      case 'inquiries':
        return <AdminInquiries />;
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
    >
      {renderActiveView()}
    </AdminLayout>
  );
}

export default Admin;
