import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_AUTH_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add request interceptor to include token
api.interceptors.request.use(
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

export const authAPI = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  
  checkToken: async () => {
    const response = await api.get('/auth/check-token');
    return response.data;
  }
};

export default api;