import React from 'react';
import ReviewList from '../components/review/ReviewList';

const ReviewPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">사용자 후기</h1>
        <button className="btn-primary">
          후기 작성
        </button>
      </div>
      <ReviewList />
    </div>
  );
};

export default ReviewPage;
