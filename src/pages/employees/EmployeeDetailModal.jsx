import React from 'react';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';

const EmployeeDetailModal = ({ 
  employee, 
  isOpen, 
  onClose,
  onEdit,
  onDelete
}) => {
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

  if (!employee) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Employee Details"
      size="md"
    >
      <div className="space-y-6">
        {/* Employee Photo and Basic Info */}
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            <img 
              className="h-20 w-20 rounded-full object-cover border-2 border-gray-200" 
              src={employee.photo_url || '/api/placeholder/80/80'} 
              alt={employee.fullname} 
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{employee.fullname}</h3>
            <p className="text-sm text-gray-600">{employee.position}</p>
          </div>
        </div>

        {/* Employee Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <p className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5">
              {employee.fullname}
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <p className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5">
              {employee.email}
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
            <p className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5">
              {employee.phone_number || '-'}
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Position</label>
            <p className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5">
              {employee.position}
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Created At</label>
            <p className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5">
              {formatDate(employee.created_at)}
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Updated At</label>
            <p className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5">
              {formatDate(employee.updated_at)}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between space-x-3 pt-4 border-t border-gray-200">
          <div className="flex space-x-2">
            <Button
              variant="primary"
              onClick={() => {
                // Trigger edit modal from parent
                if (onEdit) onEdit(employee.id);
                onClose();
              }}
            >
              Edit
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                // Trigger delete confirmation from parent
                if (onDelete) onDelete(employee);
                onClose();
              }}
            >
              Delete
            </Button>
          </div>
          <Button
            variant="secondary"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default EmployeeDetailModal;