import React, { useState } from 'react';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { employeeAPI } from '../../services/employeeAPI';

const EmployeeEditModal = ({ 
  employee, 
  isOpen, 
  onClose, 
  onSuccess 
}) => {
  const [formData, setFormData] = useState({
    fullname: employee?.fullname || '',
    phone_number: employee?.phone_number || '',
    position: employee?.position || '',
    photo_url: employee?.photo_url || ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullname.trim()) {
      newErrors.fullname = 'Full name is required';
    }
    
    if (!formData.position.trim()) {
      newErrors.position = 'Position is required';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    
    setErrors({});
    setIsLoading(true);

    try {
      await employeeAPI.updateEmployee(employee.id, formData);
      onSuccess();
    } catch (error) {
      console.error('Error updating employee:', error);
      // Handle error - could show toast notification
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!employee) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Employee"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Employee Photo Preview */}
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            <img 
              className="h-16 w-16 rounded-full object-cover border-2 border-gray-200" 
              src={employee.photo_url || '/api/placeholder/64/64'} 
              alt={employee.fullname} 
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{employee.fullname}</h3>
            <p className="text-sm text-gray-600">Employee ID: {employee.id}</p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Input
              label="Full Name"
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              error={errors.fullname}
              placeholder="Enter full name"
            />
          </div>

          <div>
            <Input
              label="Email"
              type="email"
              name="email"
              value={employee.email}
              disabled
              placeholder="Email cannot be changed"
            />
          </div>

          <div>
            <Input
              label="Phone Number"
              type="tel"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              error={errors.phone_number}
              placeholder="Enter phone number"
            />
          </div>

          <div>
            <Input
              label="Position"
              type="text"
              name="position"
              value={formData.position}
              onChange={handleChange}
              error={errors.position}
              placeholder="Enter position"
            />
          </div>

          <div className="md:col-span-2">
            <Input
              label="Photo URL"
              type="url"
              name="photo_url"
              value={formData.photo_url}
              onChange={handleChange}
              error={errors.photo_url}
              placeholder="Enter photo URL (optional)"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            isLoading={isLoading}
          >
            Update Employee
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default EmployeeEditModal;