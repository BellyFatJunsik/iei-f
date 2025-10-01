import api from './api';

/**
 * 회원 관련 API 서비스
 */
export const memberService = {
  // 회원가입
  async register(userData) {
    try {
      const response = await api.post('/member/register', userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 로그인
  async login(credentials) {
    try {
      const response = await api.post('/member/login', credentials);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 로그아웃
  async logout() {
    try {
      await api.post('/member/logout');
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 프로필 조회
  async getProfile() {
    try {
      const response = await api.get('/member/profile');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 프로필 수정
  async updateProfile(userData) {
    try {
      const response = await api.put('/member/profile', userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 비밀번호 변경
  async changePassword(passwordData) {
    try {
      const response = await api.put('/member/password', passwordData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 회원 탈퇴
  async deleteAccount() {
    try {
      const response = await api.delete('/member/account');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 아이디 찾기
  async findId(email) {
    try {
      const response = await api.post('/member/find-id', { email });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 비밀번호 찾기
  async findPassword(email, userId) {
    try {
      const response = await api.post('/member/find-password', { email, userId });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};
