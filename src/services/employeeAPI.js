import api from './api';

export const employeeAPI = {
  // Get all employees with pagination and search
  getEmployees: async (params = {}) => {
    const response = await api.get('/users', { params });
    return response.data;
  },

  // Get single employee by ID
  getEmployee: async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  // Update employee
  updateEmployee: async (id, data) => {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  },

  // Delete employee (soft delete)
  deleteEmployee: async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  }
};

export default employeeAPI;