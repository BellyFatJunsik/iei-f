import api from './api';

/**
 * 공지사항 관련 API 서비스
 */
export const noticeService = {
  // 공지사항 목록 조회
  async getNotices(params = {}) {
    try {
      const response = await api.get('/notices', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 공지사항 상세 조회
  async getNoticeDetail(noticeId) {
    try {
      const response = await api.get(`/notices/${noticeId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 공지사항 작성 (관리자만)
  async createNotice(noticeData) {
    try {
      const response = await api.post('/notices', noticeData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 공지사항 수정 (관리자만)
  async updateNotice(noticeId, noticeData) {
    try {
      const response = await api.put(`/notices/${noticeId}`, noticeData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 공지사항 삭제 (관리자만)
  async deleteNotice(noticeId) {
    try {
      const response = await api.delete(`/notices/${noticeId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 공지사항 조회수 증가
  async incrementViewCount(noticeId) {
    try {
      const response = await api.post(`/notices/${noticeId}/view`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 중요 공지사항 조회
  async getImportantNotices() {
    try {
      const response = await api.get('/notices/important');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 공지사항 검색
  async searchNotices(query, filters = {}) {
    try {
      const response = await api.get('/notices/search', {
        params: { q: query, ...filters }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};
