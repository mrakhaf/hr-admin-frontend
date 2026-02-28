import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_ATTENDANCE_API_BASE_URL;

const attendanceAPI = axios.create({
  baseURL: API_BASE_URL,
});

// Add request interceptor to include token
attendanceAPI.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const attendanceService = {
  // Get attendance dashboard data
  getDashboard: async (params) => {
    const response = await attendanceAPI.get('/attendance/dashboard', { params });
    return response.data;
  }
};

export default attendanceService;