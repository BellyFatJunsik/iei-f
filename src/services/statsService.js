import api from './api';

/**
 * 통계/분석 관련 API 서비스
 */
export const statsService = {
  // 관리자 대시보드 통계
  async getAdminDashboardStats() {
    try {
      const response = await api.get('/stats/admin/dashboard');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 환자 대시보드 통계
  async getPatientDashboardStats(patientId) {
    try {
      const response = await api.get(`/stats/patient/dashboard/${patientId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 물리치료사 대시보드 통계
  async getTherapistDashboardStats(therapistId) {
    try {
      const response = await api.get(`/stats/therapist/dashboard/${therapistId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 예약 현황 통계
  async getReservationStats(params = {}) {
    try {
      const response = await api.get('/stats/reservations', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 운동 루틴 진행률 통계
  async getProgramProgressStats(programId) {
    try {
      const response = await api.get(`/stats/programs/${programId}/progress`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 회원 통계
  async getMemberStats() {
    try {
      const response = await api.get('/stats/members');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 후기 통계
  async getReviewStats() {
    try {
      const response = await api.get('/stats/reviews');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 월별 통계
  async getMonthlyStats(year, month) {
    try {
      const response = await api.get(`/stats/monthly/${year}/${month}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 시스템 모니터링 데이터
  async getSystemMonitoring() {
    try {
      const response = await api.get('/stats/system/monitoring');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 추천 운동 루틴 통계
  async getRecommendedProgramsStats() {
    try {
      const response = await api.get('/stats/programs/recommended');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};
