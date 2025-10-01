import React, { useState, useEffect } from 'react';
import { statsService } from '../../services/statsService';
import LoadingSpinner from '../common/LoadingSpinner';

const StatsDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('week'); // week, month, year

  useEffect(() => {
    fetchStats();
  }, [timeRange]);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await statsService.getPatientDashboardStats('current-user');
      setStats(response.data);
    } catch (error) {
      console.error('통계 데이터 로딩 실패:', error);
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
      {/* 시간 범위 선택 */}
      <div className="flex justify-end">
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="input-field w-40"
        >
          <option value="week">최근 1주</option>
          <option value="month">최근 1개월</option>
          <option value="year">최근 1년</option>
        </select>
      </div>

      {/* 주요 통계 카드들 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="완료한 운동"
          value={stats?.completedExercises || 0}
          change={stats?.exerciseChange || 0}
          icon="💪"
          color="green"
        />
        <StatCard
          title="진행률"
          value={`${stats?.overallProgress || 0}%`}
          change={stats?.progressChange || 0}
          icon="📊"
          color="blue"
        />
        <StatCard
          title="연속 일수"
          value={`${stats?.streakDays || 0}일`}
          change={stats?.streakChange || 0}
          icon="🔥"
          color="orange"
        />
        <StatCard
          title="총 운동 시간"
          value={`${stats?.totalExerciseTime || 0}시간`}
          change={stats?.timeChange || 0}
          icon="⏱️"
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 운동 진행률 차트 */}
        <ExerciseProgressChart data={stats?.exerciseProgress} />
        
        {/* 주간 활동 달력 */}
        <WeeklyActivityCalendar data={stats?.weeklyActivity} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 프로그램별 진행률 */}
        <ProgramProgressList programs={stats?.programProgress || []} />
        
        {/* 운동 기록 */}
        <ExerciseHistory exercises={stats?.recentExercises || []} />
        
        {/* 목표 달성률 */}
        <GoalAchievement goals={stats?.goals || []} />
      </div>
    </div>
  );
};

// 통계 카드 컴포넌트
const StatCard = ({ title, value, change, icon, color }) => {
  const colorClasses = {
    green: 'bg-green-50 text-green-600',
    blue: 'bg-blue-50 text-blue-600',
    orange: 'bg-orange-50 text-orange-600',
    purple: 'bg-purple-50 text-purple-600'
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

// 운동 진행률 차트 컴포넌트
const ExerciseProgressChart = ({ data }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">운동 진행률</h3>
      <div className="h-64 flex items-center justify-center">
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

// 주간 활동 달력 컴포넌트
const WeeklyActivityCalendar = ({ data }) => {
  const days = ['월', '화', '수', '목', '금', '토', '일'];
  
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">주간 활동</h3>
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => {
          const activity = data?.[index] || 0;
          const intensity = activity > 0 ? Math.min(activity / 100, 1) : 0;
          
          return (
            <div key={day} className="text-center">
              <div className="text-xs text-gray-600 mb-2">{day}</div>
              <div
                className={`w-8 h-8 mx-auto rounded ${
                  intensity > 0.7 ? 'bg-green-500' :
                  intensity > 0.4 ? 'bg-yellow-500' :
                  intensity > 0 ? 'bg-gray-300' : 'bg-gray-100'
                }`}
                style={{ opacity: intensity > 0 ? 0.3 + intensity * 0.7 : 0.3 }}
              ></div>
              <div className="text-xs text-gray-500 mt-1">{activity}분</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 프로그램별 진행률 컴포넌트
const ProgramProgressList = ({ programs }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">프로그램별 진행률</h3>
      <div className="space-y-4">
        {programs.length > 0 ? (
          programs.map((program, index) => (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium truncate">{program.name}</span>
                <span className="text-sm text-gray-600">{program.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${program.progress}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between mt-1 text-xs text-gray-500">
                <span>{program.completedSessions}회 완료</span>
                <span>{program.totalSessions}회 총</span>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm">진행 중인 프로그램이 없습니다.</p>
        )}
      </div>
    </div>
  );
};

// 운동 기록 컴포넌트
const ExerciseHistory = ({ exercises }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">최근 운동 기록</h3>
      <div className="space-y-3">
        {exercises.length > 0 ? (
          exercises.map((exercise, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium">{exercise.name}</p>
                <p className="text-xs text-gray-500">{exercise.date}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">{exercise.duration}분</p>
                <p className="text-xs text-gray-500">{exercise.calories}칼로리</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm">최근 운동 기록이 없습니다.</p>
        )}
      </div>
    </div>
  );
};

// 목표 달성률 컴포넌트
const GoalAchievement = ({ goals }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">목표 달성률</h3>
      <div className="space-y-4">
        {goals.length > 0 ? (
          goals.map((goal, index) => (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{goal.name}</span>
                <span className="text-sm text-gray-600">{goal.achievement}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    goal.achievement >= 100 ? 'bg-green-500' :
                    goal.achievement >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${Math.min(goal.achievement, 100)}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between mt-1 text-xs text-gray-500">
                <span>{goal.current}/{goal.target}</span>
                <span>{goal.unit}</span>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm">설정된 목표가 없습니다.</p>
        )}
      </div>
    </div>
  );
};

export default StatsDashboard;
