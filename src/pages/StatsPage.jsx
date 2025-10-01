import React from 'react';
import StatsDashboard from '../components/stats/StatsDashboard';

const StatsPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">통계 및 분석</h1>
      <StatsDashboard />
    </div>
  );
};

export default StatsPage;