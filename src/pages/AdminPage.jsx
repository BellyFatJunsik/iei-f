import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AdminDashboard from '../components/admin/AdminDashboard';

const AdminPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Routes>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="*" element={<AdminDashboard />} />
      </Routes>
    </div>
  );
};

export default AdminPage;
