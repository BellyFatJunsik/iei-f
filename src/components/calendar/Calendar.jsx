import React, { useState, useEffect, useCallback } from 'react';
import { calendarService } from '../../services/calendarService';
import LoadingSpinner from '../common/LoadingSpinner';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);
  const [viewMode, setViewMode] = useState('month'); // month, week, day

  const getWeekStart = useCallback((date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day;
    return new Date(d.setDate(diff));
  }, []);

  const getWeekEnd = useCallback((date) => {
    const start = getWeekStart(date);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    return end;
  }, [getWeekStart]);

  const getScheduleTypeColor = (type) => {
    switch (type) {
      case 'remote': return 'bg-blue-100 text-blue-800';
      case 'visit': return 'bg-green-100 text-green-800';
      case 'meeting': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const fetchSchedules = useCallback(async () => {
    try {
      setLoading(true);
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth() + 1;
      
      let response;
      if (viewMode === 'month') {
        response = await calendarService.getMonthlySchedules(year, month);
      } else if (viewMode === 'week') {
        const startDate = getWeekStart(currentDate);
        const endDate = getWeekEnd(currentDate);
        response = await calendarService.getWeeklySchedules(startDate, endDate);
      }
      
      setSchedules(response.data || []);
    } catch (error) {
      console.error('일정 로딩 실패:', error);
    } finally {
      setLoading(false);
    }
  }, [currentDate, viewMode, getWeekStart, getWeekEnd]);

  useEffect(() => {
    fetchSchedules();
  }, [fetchSchedules]);

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };

  const navigateWeek = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setDate(prev.getDate() + (direction * 7));
      return newDate;
    });
  };

  const getSchedulesForDate = (date) => {
    return schedules.filter(schedule => {
      const scheduleDate = new Date(schedule.date);
      return scheduleDate.toDateString() === date.toDateString();
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="card">
      {/* 캘린더 헤더 */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold">
            {currentDate.toLocaleDateString('ko-KR', { 
              year: 'numeric', 
              month: 'long' 
            })}
          </h2>
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode('month')}
              className={`px-3 py-1 rounded text-sm ${
                viewMode === 'month' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'
              }`}
            >
              월
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1 rounded text-sm ${
                viewMode === 'week' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'
              }`}
            >
              주
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => viewMode === 'month' ? navigateMonth(-1) : navigateWeek(-1)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setCurrentDate(new Date())}
            className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg"
          >
            오늘
          </button>
          <button
            onClick={() => viewMode === 'month' ? navigateMonth(1) : navigateWeek(1)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* 캘린더 그리드 */}
      {viewMode === 'month' ? (
        <MonthView
          currentDate={currentDate}
          schedules={schedules}
          onDateClick={setSelectedDate}
          getSchedulesForDate={getSchedulesForDate}
          getScheduleTypeColor={getScheduleTypeColor}
        />
      ) : (
        <WeekView
          currentDate={currentDate}
          schedules={schedules}
          onDateClick={setSelectedDate}
          getSchedulesForDate={getSchedulesForDate}
          getScheduleTypeColor={getScheduleTypeColor}
        />
      )}

      {/* 선택된 날짜의 일정 모달 */}
      {selectedDate && (
        <ScheduleModal
          date={selectedDate}
          schedules={getSchedulesForDate(selectedDate)}
          onClose={() => setSelectedDate(null)}
        />
      )}
    </div>
  );
};

// 월별 뷰 컴포넌트
const MonthView = ({ currentDate, onDateClick, getSchedulesForDate, getScheduleTypeColor }) => {
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // 이전 달의 마지막 날들
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const day = new Date(year, month, -i);
      days.push({ date: day, isCurrentMonth: false });
    }
    
    // 현재 달의 날들
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      days.push({ date, isCurrentMonth: true });
    }
    
    // 다음 달의 첫 날들
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      const date = new Date(year, month + 1, day);
      days.push({ date, isCurrentMonth: false });
    }
    
    return days;
  };

  const days = getDaysInMonth(currentDate);
  const weekDays = ['일', '월', '화', '수', '목', '금', '토'];

  return (
    <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
      {/* 요일 헤더 */}
      {weekDays.map(day => (
        <div key={day} className="bg-gray-50 p-3 text-center font-medium text-gray-700">
          {day}
        </div>
      ))}
      
      {/* 날짜 셀들 */}
      {days.map((day, index) => {
        const daySchedules = getSchedulesForDate(day.date);
        const isToday = day.date.toDateString() === new Date().toDateString();
        
        return (
          <div
            key={index}
            onClick={() => onDateClick(day.date)}
            className={`bg-white p-2 min-h-[120px] cursor-pointer hover:bg-gray-50 ${
              !day.isCurrentMonth ? 'text-gray-400' : ''
            } ${isToday ? 'bg-blue-50' : ''}`}
          >
            <div className={`text-sm font-medium mb-1 ${isToday ? 'text-blue-600' : ''}`}>
              {day.date.getDate()}
            </div>
            <div className="space-y-1">
              {daySchedules.slice(0, 3).map((schedule, idx) => (
                <div
                  key={idx}
                  className={`text-xs px-2 py-1 rounded truncate ${getScheduleTypeColor(schedule.type)}`}
                >
                  {schedule.title}
                </div>
              ))}
              {daySchedules.length > 3 && (
                <div className="text-xs text-gray-500">
                  +{daySchedules.length - 3}개 더
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// 주별 뷰 컴포넌트
const WeekView = ({ currentDate, onDateClick, getSchedulesForDate, getScheduleTypeColor }) => {
  const getWeekStart = (date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day;
    return new Date(d.setDate(diff));
  };

  const weekStart = getWeekStart(currentDate);
  const weekDays = [];
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + i);
    weekDays.push(date);
  }

  return (
    <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
      {weekDays.map((day, index) => {
        const daySchedules = getSchedulesForDate(day);
        const isToday = day.toDateString() === new Date().toDateString();
        
        return (
          <div
            key={index}
            onClick={() => onDateClick(day)}
            className={`bg-white p-3 min-h-[200px] cursor-pointer hover:bg-gray-50 ${
              isToday ? 'bg-blue-50' : ''
            }`}
          >
            <div className={`text-sm font-medium mb-2 ${isToday ? 'text-blue-600' : ''}`}>
              {day.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })}
            </div>
            <div className="space-y-1">
              {daySchedules.map((schedule, idx) => (
                <div
                  key={idx}
                  className={`text-xs px-2 py-1 rounded truncate ${getScheduleTypeColor(schedule.type)}`}
                >
                  {schedule.title}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// 일정 모달 컴포넌트
const ScheduleModal = ({ date, schedules, onClose }) => {
  const getScheduleTypeColor = (type) => {
    switch (type) {
      case 'remote': return 'bg-blue-100 text-blue-800';
      case 'visit': return 'bg-green-100 text-green-800';
      case 'meeting': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">
            {date.toLocaleDateString('ko-KR', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-3">
          {schedules.length > 0 ? (
            schedules.map((schedule, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-3">
                <h4 className="font-medium">{schedule.title}</h4>
                <p className="text-sm text-gray-600">{schedule.description}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-500">{schedule.time}</span>
                  <span className={`px-2 py-1 text-xs rounded ${getScheduleTypeColor(schedule.type)}`}>
                    {schedule.type === 'remote' ? '원격재활' : 
                     schedule.type === 'visit' ? '방문' : '회의'}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-4">이 날짜에는 일정이 없습니다.</p>
          )}
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="btn-secondary"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};

export default Calendar;