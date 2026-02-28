// Type definitions for attendance data
// These are JavaScript objects that define the structure of attendance data

// User attendance data structure
const AttendanceUser = {
  id: 'string',
  name: 'string',
  total_present: 'number',
  total_completed: 'number',
  total_tap_in_only: 'number',
  total_absent: 'number'
  // Dynamic date keys (e.g., "1", "2", "3") will be added at runtime
};

// Dashboard response structure
const AttendanceDashboardResponse = {
  success: 'boolean',
  data: {
    month: 'number',
    year: 'number',
    total_users: 'number',
    days_in_month: 'number',
    current_page: 'number',
    total_page: 'number',
    data: 'array of AttendanceUser'
  }
};

// Dashboard parameters structure
const AttendanceDashboardParams = {
  month: 'number',
  year: 'number',
  page: 'number (optional)',
  limit: 'number (optional)'
};

// Attendance status values
const AttendanceStatus = {
  COMPLETED: 'COMPLETED',
  TAP_IN_ONLY: 'TAP_IN_ONLY',
  ABSENT: 'ABSENT'
};

// Filter parameters structure
const AttendanceFilters = {
  month: 'number',
  year: 'number',
  page: 'number',
  limit: 'number'
};

// Export the type definitions
export {
  AttendanceUser,
  AttendanceDashboardResponse,
  AttendanceDashboardParams,
  AttendanceStatus,
  AttendanceFilters
};
