import React from 'react';
import NoticeList from '../components/notice/NoticeList';

const NoticePage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">공지사항</h1>
        <div className="flex space-x-4">
          <input
            type="text"
            placeholder="공지사항 검색..."
            className="input-field w-64"
          />
          <button className="btn-primary">
            검색
          </button>
        </div>
      </div>
      <NoticeList />
    </div>
  );
};

export default NoticePage;
