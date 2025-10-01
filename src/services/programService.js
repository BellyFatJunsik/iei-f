import api from './api';

/**
 * 운동 프로그램 관련 API 서비스
 */
export const programService = {
  // 프로그램 목록 조회
  async getPrograms(params = {}) {
    try {
      const response = await api.get('/programs', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 프로그램 상세 조회
  async getProgramDetail(programId) {
    try {
      const response = await api.get(`/programs/${programId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 프로그램 생성
  async createProgram(programData) {
    try {
      const response = await api.post('/programs', programData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 프로그램 수정
  async updateProgram(programId, programData) {
    try {
      const response = await api.put(`/programs/${programId}`, programData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 프로그램 삭제
  async deleteProgram(programId) {
    try {
      const response = await api.delete(`/programs/${programId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 프로그램 카테고리 조회
  async getProgramCategories() {
    try {
      const response = await api.get('/programs/categories');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 추천 프로그램 조회
  async getRecommendedPrograms(userId = null) {
    try {
      const url = userId ? `/programs/recommended/${userId}` : '/programs/recommended';
      const response = await api.get(url);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 프로그램 검색
  async searchPrograms(query, filters = {}) {
    try {
      const response = await api.get('/programs/search', {
        params: { q: query, ...filters }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 프로그램 즐겨찾기 추가/제거
  async toggleFavorite(programId) {
    try {
      const response = await api.post(`/programs/${programId}/favorite`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 즐겨찾기 프로그램 목록
  async getFavoritePrograms() {
    try {
      const response = await api.get('/programs/favorites');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 프로그램 진행률 조회
  async getProgramProgress(programId) {
    try {
      const response = await api.get(`/programs/${programId}/progress`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 프로그램 진행률 업데이트
  async updateProgramProgress(programId, progressData) {
    try {
      const response = await api.put(`/programs/${programId}/progress`, progressData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};
