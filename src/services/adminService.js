import api from './api';

/**
 * 관리자 관련 API 서비스
 */
export const adminService = {
  // 대시보드 통계 조회
  async getDashboardStats() {
    try {
      const response = await api.get('/admin/dashboard');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 회원 목록 조회
  async getMemberList(params = {}) {
    try {
      const response = await api.get('/admin/members', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 회원 상세 조회
  async getMemberDetail(memberId) {
    try {
      const response = await api.get(`/admin/members/${memberId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 회원 상태 변경
  async updateMemberStatus(memberId, status) {
    try {
      const response = await api.put(`/admin/members/${memberId}/status`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 물리치료사 승인
  async approveTherapist(therapistId) {
    try {
      const response = await api.put(`/admin/therapists/${therapistId}/approve`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 물리치료사 거부
  async rejectTherapist(therapistId, reason) {
    try {
      const response = await api.put(`/admin/therapists/${therapistId}/reject`, { reason });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 물리치료사 목록 조회
  async getTherapistList(params = {}) {
    try {
      const response = await api.get('/admin/therapists', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 시스템 설정 조회
  async getSystemSettings() {
    try {
      const response = await api.get('/admin/settings');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 시스템 설정 업데이트
  async updateSystemSettings(settings) {
    try {
      const response = await api.put('/admin/settings', settings);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};
