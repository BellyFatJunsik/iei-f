import React from 'react';
import Calendar from '../components/calendar/Calendar';

const CalendarPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">캘린더</h1>
        <button className="btn-primary">
          일정 추가
        </button>
      </div>
      <Calendar />
    </div>
  );
};

export default CalendarPage;
