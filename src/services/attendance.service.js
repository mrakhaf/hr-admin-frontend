import api from './api';

export const attendanceService = {
  // Get attendance dashboard data
  getDashboard: async (params) => {
    const response = await api.get('/attendance/dashboard', { params });
    return response.data;
  }
};

export default attendanceService;
