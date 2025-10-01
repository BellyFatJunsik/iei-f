import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { memberService } from '../../services/memberService';
import LoadingSpinner from '../common/LoadingSpinner';

const MyPage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, reservationsRes] = await Promise.all([
          memberService.getProfile(),
          memberService.getReservations()
        ]);
        setProfile(profileRes.data);
        setReservations(reservationsRes.data || []);
      } catch (error) {
        console.error('데이터 로딩 실패:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const tabs = [
    { id: 'profile', name: '프로필 관리', icon: '👤' },
    { id: 'reservations', name: '예약 히스토리', icon: '📅' },
    { id: 'settings', name: '설정', icon: '⚙️' }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">마이페이지</h1>
        <p className="text-gray-600 mt-2">
          안녕하세요, {user?.name || user?.email}님
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* 사이드바 */}
        <div className="lg:w-64">
          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-100 text-primary-700 border border-primary-200'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="mr-3">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* 메인 콘텐츠 */}
        <div className="flex-1">
          {activeTab === 'profile' && <ProfileTab profile={profile} />}
          {activeTab === 'reservations' && <ReservationsTab reservations={reservations} />}
          {activeTab === 'settings' && <SettingsTab />}
        </div>
      </div>
    </div>
  );
};

// 프로필 탭 컴포넌트
const ProfileTab = ({ profile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: profile?.name || '',
    phone: profile?.phone || '',
    introduction: profile?.introduction || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      await memberService.updateProfile(formData);
      alert('프로필이 업데이트되었습니다.');
      setIsEditing(false);
    } catch (error) {
      alert('프로필 업데이트에 실패했습니다.');
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">프로필 관리</h2>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="btn-secondary"
        >
          {isEditing ? '취소' : '편집'}
        </button>
      </div>

      <div className="space-y-6">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-primary-600">
              {profile?.name?.charAt(0) || 'U'}
            </span>
          </div>
          <div>
            <h3 className="text-lg font-medium">{profile?.name}</h3>
            <p className="text-gray-600">{profile?.email}</p>
            <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full mt-1">
              {profile?.userType === 'therapist' ? '물리치료사' : '환자'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              이름
            </label>
            {isEditing ? (
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input-field"
              />
            ) : (
              <p className="text-gray-900">{profile?.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              전화번호
            </label>
            {isEditing ? (
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="input-field"
              />
            ) : (
              <p className="text-gray-900">{profile?.phone}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              자기소개
            </label>
            {isEditing ? (
              <textarea
                name="introduction"
                value={formData.introduction}
                onChange={handleChange}
                rows={4}
                className="input-field"
              />
            ) : (
              <p className="text-gray-900">{profile?.introduction || '자기소개가 없습니다.'}</p>
            )}
          </div>
        </div>

        {isEditing && (
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setIsEditing(false)}
              className="btn-secondary"
            >
              취소
            </button>
            <button
              onClick={handleSave}
              className="btn-primary"
            >
              저장
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// 예약 히스토리 탭 컴포넌트
const ReservationsTab = ({ reservations }) => {
  const [filter, setFilter] = useState('all');

  const filteredReservations = reservations.filter(reservation => {
    if (filter === 'all') return true;
    return reservation.status === filter;
  });

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">예약 히스토리</h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="input-field w-40"
        >
          <option value="all">전체</option>
          <option value="completed">완료</option>
          <option value="cancelled">취소</option>
          <option value="pending">대기</option>
        </select>
      </div>

      <div className="space-y-4">
        {filteredReservations.length > 0 ? (
          filteredReservations.map((reservation) => (
            <div key={reservation.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">{reservation.program?.title}</h3>
                  <p className="text-sm text-gray-600">
                    {new Date(reservation.date).toLocaleDateString()} {reservation.time}
                  </p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  reservation.status === 'completed' 
                    ? 'bg-green-100 text-green-800'
                    : reservation.status === 'cancelled'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {reservation.status === 'completed' ? '완료' : 
                   reservation.status === 'cancelled' ? '취소' : '대기'}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            예약 내역이 없습니다.
          </div>
        )}
      </div>
    </div>
  );
};

// 설정 탭 컴포넌트
const SettingsTab = () => {
  const handleDeleteAccount = async () => {
    if (window.confirm('정말로 계정을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
      try {
        await memberService.deleteAccount();
        alert('계정이 삭제되었습니다.');
        window.location.href = '/';
      } catch (error) {
        alert('계정 삭제에 실패했습니다.');
      }
    }
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-6">설정</h2>
      
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-medium mb-4">계정 관리</h3>
          <div className="space-y-4">
            <button className="btn-secondary">
              비밀번호 변경
            </button>
            <button className="btn-secondary">
              이메일 변경
            </button>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-medium mb-4 text-red-600">위험 구역</h3>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 text-sm mb-4">
              계정을 삭제하면 모든 데이터가 영구적으로 삭제됩니다.
            </p>
            <button
              onClick={handleDeleteAccount}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              계정 삭제
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyPage;
