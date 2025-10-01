import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// 페이지 컴포넌트들
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import MemberPage from '../pages/MemberPage';
import AdminPage from '../pages/AdminPage';
import CalendarPage from '../pages/CalendarPage';
import ProgramPage from '../pages/ProgramPage';
import ReviewPage from '../pages/ReviewPage';
import NoticePage from '../pages/NoticePage';
import StatsPage from '../pages/StatsPage';
import NotFoundPage from '../pages/NotFoundPage';

// 로딩 컴포넌트
import LoadingSpinner from '../components/common/LoadingSpinner';

// 보호된 라우트 컴포넌트
const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// 공개 라우트 컴포넌트 (로그인한 사용자는 접근 불가)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const AppRouter = () => {
  return (
    <Routes>
        {/* 공개 라우트 */}
        <Route path="/" element={<HomePage />} />
        <Route path="/notice" element={<NoticePage />} />
        <Route path="/notice/:id" element={<NoticePage />} />
        <Route path="/program" element={<ProgramPage />} />
        <Route path="/program/:id" element={<ProgramPage />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/review/:id" element={<ReviewPage />} />

        {/* 인증이 필요한 라우트 */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={<Navigate to="/login" replace />}
        />

        {/* 회원 전용 라우트 */}
        <Route
          path="/member/*"
          element={
            <ProtectedRoute>
              <MemberPage />
            </ProtectedRoute>
          }
        />

        {/* 캘린더 라우트 */}
        <Route
          path="/calendar"
          element={
            <ProtectedRoute>
              <CalendarPage />
            </ProtectedRoute>
          }
        />

        {/* 관리자 전용 라우트 */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminPage />
            </ProtectedRoute>
          }
        />

        {/* 통계 라우트 */}
        <Route
          path="/stats"
          element={
            <ProtectedRoute>
              <StatsPage />
            </ProtectedRoute>
          }
        />

        {/* 404 페이지 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
  );
};

export default AppRouter;
