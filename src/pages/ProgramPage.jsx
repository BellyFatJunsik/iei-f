import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProgramList from '../components/program/ProgramList';
import ProgramDetail from '../components/program/ProgramDetail';

const ProgramPage = () => {
  return (
    <Routes>
      <Route path="/" element={<ProgramList />} />
      <Route path="/:id" element={<ProgramDetail />} />
    </Routes>
  );
};

export default ProgramPage;
