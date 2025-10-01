import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MyPage from '../components/member/MyPage';

const MemberPage = () => {
  return (
    <Routes>
      <Route path="/profile" element={<MyPage />} />
      <Route path="*" element={<MyPage />} />
    </Routes>
  );
};

export default MemberPage;
