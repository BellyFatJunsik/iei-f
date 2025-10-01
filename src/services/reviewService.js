import api from './api';

/**
 * 후기 관련 API 서비스
 */
export const reviewService = {
  // 후기 목록 조회
  async getReviews(params = {}) {
    try {
      const response = await api.get('/reviews', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 후기 상세 조회
  async getReviewDetail(reviewId) {
    try {
      const response = await api.get(`/reviews/${reviewId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 후기 작성
  async createReview(reviewData) {
    try {
      const response = await api.post('/reviews', reviewData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 후기 수정
  async updateReview(reviewId, reviewData) {
    try {
      const response = await api.put(`/reviews/${reviewId}`, reviewData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 후기 삭제
  async deleteReview(reviewId) {
    try {
      const response = await api.delete(`/reviews/${reviewId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 후기 좋아요/취소
  async toggleLike(reviewId) {
    try {
      const response = await api.post(`/reviews/${reviewId}/like`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 후기 댓글 목록 조회
  async getReviewComments(reviewId) {
    try {
      const response = await api.get(`/reviews/${reviewId}/comments`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 후기 댓글 작성
  async createComment(reviewId, commentData) {
    try {
      const response = await api.post(`/reviews/${reviewId}/comments`, commentData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 후기 댓글 수정
  async updateComment(reviewId, commentId, commentData) {
    try {
      const response = await api.put(`/reviews/${reviewId}/comments/${commentId}`, commentData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 후기 댓글 삭제
  async deleteComment(reviewId, commentId) {
    try {
      const response = await api.delete(`/reviews/${reviewId}/comments/${commentId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 내가 작성한 후기 목록
  async getMyReviews() {
    try {
      const response = await api.get('/reviews/my');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 후기 신고
  async reportReview(reviewId, reportData) {
    try {
      const response = await api.post(`/reviews/${reviewId}/report`, reportData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 후기 검색
  async searchReviews(query, filters = {}) {
    try {
      const response = await api.get('/reviews/search', {
        params: { q: query, ...filters }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};
