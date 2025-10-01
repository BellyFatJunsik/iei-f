/**
 * JWT 토큰 관리 유틸리티
 */

const TOKEN_KEY = 'iei_token';
const REFRESH_TOKEN_KEY = 'iei_refresh_token';

export const tokenManager = {
  // 토큰 저장
  setToken(token) {
    localStorage.setItem(TOKEN_KEY, token);
  },

  // 리프레시 토큰 저장
  setRefreshToken(refreshToken) {
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  },

  // 토큰 가져오기
  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  },

  // 리프레시 토큰 가져오기
  getRefreshToken() {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  },

  // 토큰 제거
  removeToken() {
    localStorage.removeItem(TOKEN_KEY);
  },

  // 리프레시 토큰 제거
  removeRefreshToken() {
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  },

  // 모든 토큰 제거
  clearTokens() {
    this.removeToken();
    this.removeRefreshToken();
  },

  // 토큰 유효성 검사
  isTokenValid() {
    const token = this.getToken();
    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return payload.exp > currentTime;
    } catch (error) {
      return false;
    }
  },

  // 토큰에서 사용자 정보 추출
  getUserFromToken() {
    const token = this.getToken();
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload;
    } catch (error) {
      return null;
    }
  }
};
