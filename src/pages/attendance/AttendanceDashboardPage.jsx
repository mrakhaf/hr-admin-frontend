import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../hooks/useToast';
import { useAttendanceDashboard } from '../../hooks/useAttendanceDashboard';
import AttendanceFilters from '../../components/attendance/AttendanceFilters';
import AttendanceTable from '../../components/attendance/AttendanceTable';
import AttendancePagination from '../../components/attendance/AttendancePagination';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const AttendanceDashboardPage = () => {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const {
    data,
    loading,
    error,
    filters,
    updateFilters,
    goToPage,
    refetch
  } = useAttendanceDashboard();

  useEffect(() => {
    if (error) {
      showToast(error, 'error');
    }
  }, [error, showToast]);

  const handleFetchData = () => {
    refetch();
  };

  const handleFiltersChange = (newFilters) => {
    updateFilters(newFilters);
  };

  const handlePageChange = (page) => {
    goToPage(page);
  };

  const daysInMonth = data?.data.days_in_month || 31;
  const tableData = data?.data.data || [];
  const currentPage = data?.data.current_page || 1;
  const totalPages = data?.data.total_page || 1;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="admin-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Absensi Karyawan</h1>
              <p className="text-sm text-gray-600">
                Dashboard kehadiran karyawan bulan {filters.month} tahun {filters.year}
              </p>
            </div>
            <Button
              variant="primary"
              onClick={() => navigate('/dashboard')}
            >
              Back to Dashboard
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0 space-y-6">
          
          {/* Filters */}
          <AttendanceFilters
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onFetch={handleFetchData}
            loading={loading}
          />

          {/* Summary Cards */}
          {data && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Karyawan</p>
                      <p className="text-2xl font-bold text-gray-900">{data.data.total_users}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Hari dalam Bulan</p>
                      <p className="text-2xl font-bold text-gray-900">{daysInMonth}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Hadir</p>
                      <p className="text-2xl font-bold text-green-600">
                        {tableData.reduce((sum, user) => sum + user.total_present, 0)}
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Absen</p>
                      <p className="text-2xl font-bold text-red-600">
                        {tableData.reduce((sum, user) => sum + user.total_absent, 0)}
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Attendance Table */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold text-gray-900">
                Data Kehadiran
                {loading && (
                  <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Memuat...
                  </span>
                )}
              </h3>
            </CardHeader>
            <CardContent className="p-0">
              <AttendanceTable
                data={tableData}
                daysInMonth={daysInMonth}
                loading={loading}
              />
              <AttendancePagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                loading={loading}
              />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AttendanceDashboardPage;