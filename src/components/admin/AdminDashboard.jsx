import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { statsService } from '../../services/statsService';
import LoadingSpinner from '../common/LoadingSpinner';

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [adminStats, systemStats] = await Promise.all([
        adminService.getDashboardStats(),
        statsService.getSystemMonitoring()
      ]);
      
      setDashboardData({
        ...adminStats.data,
        system: systemStats.data
      });
    } catch (error) {
      console.error('대시보드 데이터 로딩 실패:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 통계 카드들 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="총 회원 수"
          value={dashboardData?.totalMembers || 0}
          change={dashboardData?.memberChange || 0}
          icon="👥"
          color="blue"
        />
        <StatCard
          title="활성 예약"
          value={dashboardData?.activeReservations || 0}
          change={dashboardData?.reservationChange || 0}
          icon="📅"
          color="green"
        />
        <StatCard
          title="이번 달 수익"
          value={`₩${(dashboardData?.monthlyRevenue || 0).toLocaleString()}`}
          change={dashboardData?.revenueChange || 0}
          icon="💰"
          color="purple"
        />
        <StatCard
          title="완료된 프로그램"
          value={dashboardData?.completedPrograms || 0}
          change={dashboardData?.programChange || 0}
          icon="✅"
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 최근 활동 */}
        <RecentActivity activities={dashboardData?.recentActivities || []} />
        
        {/* 시스템 상태 */}
        <SystemStatus system={dashboardData?.system} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 회원 유형별 분포 */}
        <MemberDistribution data={dashboardData?.memberDistribution} />
        
        {/* 월별 수익 추이 */}
        <RevenueChart data={dashboardData?.revenueChart} />
        
        {/* 프로그램 인기도 */}
        <PopularPrograms programs={dashboardData?.popularPrograms || []} />
      </div>
    </div>
  );
};

// 통계 카드 컴포넌트
const StatCard = ({ title, value, change, icon, color }) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600'
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {change !== 0 && (
            <p className={`text-sm ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change > 0 ? '+' : ''}{change}%
            </p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

// 최근 활동 컴포넌트
const RecentActivity = ({ activities }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">최근 활동</h3>
      <div className="space-y-3">
        {activities.length > 0 ? (
          activities.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">{activity.description}</p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm">최근 활동이 없습니다.</p>
        )}
      </div>
    </div>
  );
};

// 시스템 상태 컴포넌트
const SystemStatus = ({ system }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'error': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">시스템 상태</h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">서버 상태</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(system?.serverStatus)}`}>
            {system?.serverStatus || 'Unknown'}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">데이터베이스</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(system?.databaseStatus)}`}>
            {system?.databaseStatus || 'Unknown'}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">API 응답시간</span>
          <span className="text-sm text-gray-900">{system?.apiResponseTime || 0}ms</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">CPU 사용률</span>
          <span className="text-sm text-gray-900">{system?.cpuUsage || 0}%</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">메모리 사용률</span>
          <span className="text-sm text-gray-900">{system?.memoryUsage || 0}%</span>
        </div>
      </div>
    </div>
  );
};

// 회원 유형별 분포 컴포넌트
const MemberDistribution = ({ data }) => {
  const total = data?.total || 1;
  
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">회원 유형별 분포</h3>
      <div className="space-y-3">
        {data?.types?.map((type, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-600">{type.name}</span>
              <span className="text-sm font-medium">{type.count}명</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(type.count / total) * 100}%` }}
              ></div>
            </div>
          </div>
        )) || (
          <p className="text-gray-500 text-sm">데이터가 없습니다.</p>
        )}
      </div>
    </div>
  );
};

// 수익 차트 컴포넌트
const RevenueChart = ({ data }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">월별 수익 추이</h3>
      <div className="h-48 flex items-center justify-center">
        <div className="text-center">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <p className="text-gray-500 text-sm">차트 데이터</p>
        </div>
      </div>
    </div>
  );
};

// 인기 프로그램 컴포넌트
const PopularPrograms = ({ programs }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">인기 프로그램</h3>
      <div className="space-y-3">
        {programs.length > 0 ? (
          programs.map((program, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{program.title}</p>
                <p className="text-xs text-gray-500">{program.category}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">{program.views}</p>
                <p className="text-xs text-gray-500">조회수</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm">데이터가 없습니다.</p>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
