import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { employeeAPI } from '../../services/employeeAPI';
import { useToast } from '../../hooks/useToast';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableHead, 
  TableRow, 
  TableCell, 
  TableImageCell, 
  TableActionsCell 
} from '../../components/ui/Table';
import SearchInput from '../../components/ui/SearchInput';
import Pagination from '../../components/ui/Pagination';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import EmployeeDetailModal from './EmployeeDetailModal';
import EmployeeEditModal from './EmployeeEditModal';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [deleteConfirmModal, setDeleteConfirmModal] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  const { toast, hideToast, showSuccess, showError } = useToast();
  const navigate = useNavigate();

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const response = await employeeAPI.getEmployees({
        page: currentPage,
        limit: 10,
        search: searchQuery
      });
      
      setEmployees(response.data || []);
      setMeta(response.meta);
    } catch (error) {
      console.error('Error fetching employees:', error);
      showError('Failed to load employees');
    } finally {
      setLoading(false);
    }
  }, [currentPage, searchQuery, showError]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleViewEmployee = async (employeeId) => {
    try {
      const response = await employeeAPI.getEmployee(employeeId);
      setSelectedEmployee(response);
      setShowDetailModal(true);
    } catch (error) {
      console.error('Error fetching employee details:', error);
      showError('Failed to load employee details');
    }
  };

  const handleEditEmployee = async (employeeId) => {
    try {
      const response = await employeeAPI.getEmployee(employeeId);
      setSelectedEmployee(response);
      setShowEditModal(true);
    } catch (error) {
      console.error('Error fetching employee details for edit:', error);
      showError('Failed to load employee details');
    }
  };

  const handleDeleteEmployee = (employee) => {
    setEmployeeToDelete(employee);
    setDeleteConfirmModal(true);
  };

  const confirmDelete = async () => {
    if (!employeeToDelete) return;

    try {
      await employeeAPI.deleteEmployee(employeeToDelete.id);
      showSuccess('Employee deleted successfully');
      setDeleteConfirmModal(false);
      setEmployeeToDelete(null);
      // Refresh the list
      fetchEmployees();
    } catch (error) {
      console.error('Error deleting employee:', error);
      showError('Failed to delete employee');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="admin-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Employee Management</h1>
              <p className="text-sm text-gray-600">Manage employee data and information</p>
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
        <div className="px-4 py-6 sm:px-0">
          {/* Search and Actions */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4 justify-between items-center">
            <SearchInput
              value={searchQuery}
              onSearch={handleSearch}
              placeholder="Search employees by name or email..."
              className="w-full sm:w-96"
            />
          </div>

          {/* Table */}
          <div className="bg-white rounded-lg shadow">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <tr>
                    <TableHead className="w-1/3">Full Name</TableHead>
                    <TableHead className="w-1/3">Email</TableHead>
                    <TableHead className="w-1/6">Phone Number</TableHead>
                    <TableHead className="w-1/6">Position</TableHead>
                    <TableHead className="w-32">Actions</TableHead>
                  </tr>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    // Loading skeleton
                    Array.from({ length: 5 }).map((_, index) => (
                      <tr key={index}>
                        <TableCell>
                          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                        </TableCell>
                        <TableCell>
                          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                        </TableCell>
                        <TableCell>
                          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                        </TableCell>
                        <TableCell>
                          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                        </TableCell>
                        <TableActionsCell>
                          <div className="h-8 bg-gray-200 rounded animate-pulse w-16"></div>
                        </TableActionsCell>
                      </tr>
                    ))
                  ) : employees.length === 0 ? (
                    <tr>
                      <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                        No employees found
                      </TableCell>
                    </tr>
                  ) : (
                    employees.map((employee) => (
                      <tr key={employee.id}>
                        <TableCell>{employee.fullname}</TableCell>
                        <TableCell>{employee.email}</TableCell>
                        <TableCell>{employee.phone_number || '-'}</TableCell>
                        <TableCell>
                          <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                            {employee.position}
                          </span>
                        </TableCell>
                        <TableActionsCell>
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => handleViewEmployee(employee.id)}
                          >
                            View Detail
                          </Button>
                        </TableActionsCell>
                      </tr>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {meta && meta.last_page > 1 && (
              <div className="px-6 py-4 border-t border-gray-200">
                <Pagination
                  meta={meta}
                  currentPage={currentPage}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Toast Notification */}
      {toast.isVisible && (
        <div className="fixed top-4 right-4 z-50">
          <div className={`flex items-center p-4 rounded-lg shadow-lg text-white ${
            toast.type === 'success' ? 'bg-green-500' :
            toast.type === 'error' ? 'bg-red-500' :
            toast.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
          }`}>
            <div className="flex-shrink-0">
              {toast.type === 'success' && (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
              {toast.type === 'error' && (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              {toast.type === 'warning' && (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              )}
              {toast.type === 'info' && (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
            </div>
            <div className="ml-3 text-sm font-medium">
              {toast.message}
            </div>
            <button
              onClick={hideToast}
              className="ml-auto text-white hover:text-gray-200"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Employee Detail Modal */}
      {showDetailModal && selectedEmployee && (
        <EmployeeDetailModal
          employee={selectedEmployee}
          isOpen={showDetailModal}
          onClose={() => {
            setShowDetailModal(false);
            setSelectedEmployee(null);
          }}
          onEdit={handleEditEmployee}
          onDelete={handleDeleteEmployee}
        />
      )}

      {/* Employee Edit Modal */}
      {showEditModal && selectedEmployee && (
        <EmployeeEditModal
          employee={selectedEmployee}
          isOpen={showEditModal}
          onClose={() => {
            setShowEditModal(false);
            setSelectedEmployee(null);
          }}
          onSuccess={() => {
            setShowEditModal(false);
            setSelectedEmployee(null);
            fetchEmployees();
          }}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmModal && employeeToDelete && (
        <Modal
          isOpen={deleteConfirmModal}
          onClose={() => setDeleteConfirmModal(false)}
          title="Confirm Delete"
          size="md"
        >
          <div className="space-y-4">
            <p className="text-gray-600">
              Are you sure you want to delete employee <strong>{employeeToDelete.fullname}</strong>?
            </p>
            <p className="text-sm text-gray-500">
              This action cannot be undone. The employee will be soft deleted.
            </p>
            <div className="flex justify-end space-x-3">
              <Button
                variant="secondary"
                onClick={() => setDeleteConfirmModal(false)}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={confirmDelete}
              >
                Delete
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default EmployeeList;