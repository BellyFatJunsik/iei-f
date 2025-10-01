import api from './api';

/**
 * 캘린더 관련 API 서비스
 */
export const calendarService = {
  // 일정 목록 조회
  async getSchedules(params = {}) {
    try {
      const response = await api.get('/calendar/schedules', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 일정 상세 조회
  async getScheduleDetail(scheduleId) {
    try {
      const response = await api.get(`/calendar/schedules/${scheduleId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 일정 생성
  async createSchedule(scheduleData) {
    try {
      const response = await api.post('/calendar/schedules', scheduleData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 일정 수정
  async updateSchedule(scheduleId, scheduleData) {
    try {
      const response = await api.put(`/calendar/schedules/${scheduleId}`, scheduleData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 일정 삭제
  async deleteSchedule(scheduleId) {
    try {
      const response = await api.delete(`/calendar/schedules/${scheduleId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 월별 일정 조회
  async getMonthlySchedules(year, month) {
    try {
      const response = await api.get(`/calendar/schedules/monthly/${year}/${month}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 주별 일정 조회
  async getWeeklySchedules(startDate, endDate) {
    try {
      const response = await api.get('/calendar/schedules/weekly', {
        params: { startDate, endDate }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 일정 카테고리 조회
  async getScheduleCategories() {
    try {
      const response = await api.get('/calendar/categories');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // 일정 카테고리 생성
  async createScheduleCategory(categoryData) {
    try {
      const response = await api.post('/calendar/categories', categoryData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};
