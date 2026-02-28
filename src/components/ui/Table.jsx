import React from 'react';

const Table = ({ 
  children, 
  className = '',
  striped = true 
}) => {
  return (
    <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
      <table className={`min-w-full divide-y divide-gray-300 ${className}`}>
        {children}
      </table>
    </div>
  );
};

const TableHeader = ({ children, className = '' }) => {
  return (
    <thead className={`bg-gray-50 ${className}`}>
      {children}
    </thead>
  );
};

const TableBody = ({ children, className = '' }) => {
  return (
    <tbody className={`bg-white divide-y divide-gray-200 ${className}`}>
      {children}
    </tbody>
  );
};

const TableHead = ({ children, className = '' }) => {
  return (
    <th 
      scope="col" 
      className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${className}`}
    >
      {children}
    </th>
  );
};

const TableRow = ({ children, className = '', onClick }) => {
  const baseClasses = 'hover:bg-gray-50 transition-colors';
  const clickableClasses = onClick ? 'cursor-pointer' : '';
  
  return (
    <tr 
      className={`${baseClasses} ${clickableClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </tr>
  );
};

const TableCell = ({ children, className = '' }) => {
  return (
    <td className={`px-6 py-4 whitespace-nowrap text-sm text-gray-900 ${className}`}>
      {children}
    </td>
  );
};

const TableImageCell = ({ src, alt, className = '' }) => {
  return (
    <td className={`px-6 py-4 whitespace-nowrap ${className}`}>
      <div className="flex items-center">
        <div className="flex-shrink-0 h-10 w-10">
          <img 
            className="h-10 w-10 rounded-full object-cover" 
            src={src || '/api/placeholder/40/40'} 
            alt={alt || 'Employee'} 
          />
        </div>
      </div>
    </td>
  );
};

const TableActionsCell = ({ children, className = '' }) => {
  return (
    <td className={`px-6 py-4 whitespace-nowrap text-right text-sm font-medium ${className}`}>
      <div className="flex justify-end space-x-2">
        {children}
      </div>
    </td>
  );
};

export { 
  Table, 
  TableHeader, 
  TableBody, 
  TableHead, 
  TableRow, 
  TableCell, 
  TableImageCell, 
  TableActionsCell 
};