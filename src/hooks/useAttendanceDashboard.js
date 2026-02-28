import { useState, useEffect, useCallback } from 'react';
import { attendanceService } from '../services/attendanceAPI';

export const useAttendanceDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [filters, setFilters] = useState({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    page: 1,
    limit: 10
  });

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await attendanceService.getDashboard(filters);
      setData(result);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch attendance data');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters,
      page: newFilters.page ? newFilters.page : 1 // Reset to page 1 when filters change
    }));
  }, []);

  const goToPage = useCallback((page) => {
    setFilters(prev => ({
      ...prev,
      page
    }));
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    filters,
    updateFilters,
    goToPage,
    refetch: fetchData
  };
};