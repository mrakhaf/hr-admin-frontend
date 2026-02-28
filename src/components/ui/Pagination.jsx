import React from 'react';
import Button from './Button';

const Pagination = ({ 
  meta, 
  currentPage, 
  onPageChange, 
  className = ''
}) => {
  if (!meta || meta.last_page <= 1) return null;

  const totalPages = meta.last_page;
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, currentPage + 2);

  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className={`flex items-center justify-between ${className}`}>
      <div className="text-sm text-gray-700">
        Showing <span className="font-medium">{((currentPage - 1) * meta.limit) + 1}</span> to{' '}
        <span className="font-medium">{Math.min(currentPage * meta.limit, meta.total)}</span> of{' '}
        <span className="font-medium">{meta.total}</span> results
      </div>

      <div className="flex space-x-2">
        <Button
          variant="secondary"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-2"
        >
          Previous
        </Button>

        {startPage > 1 && (
          <>
            <Button
              variant="secondary"
              onClick={() => onPageChange(1)}
              className="px-3 py-2"
            >
              1
            </Button>
            {startPage > 2 && (
              <span className="px-3 py-2 text-gray-700">...</span>
            )}
          </>
        )}

        {pageNumbers.map((page) => (
          <Button
            key={page}
            variant={page === currentPage ? 'primary' : 'secondary'}
            onClick={() => onPageChange(page)}
            className="px-3 py-2"
          >
            {page}
          </Button>
        ))}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && (
              <span className="px-3 py-2 text-gray-700">...</span>
            )}
            <Button
              variant="secondary"
              onClick={() => onPageChange(totalPages)}
              className="px-3 py-2"
            >
              {totalPages}
            </Button>
          </>
        )}

        <Button
          variant="secondary"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-2"
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default Pagination;