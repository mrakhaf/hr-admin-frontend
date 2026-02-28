import React from 'react';
import Button from '../ui/Button';

const AttendancePagination = ({
  currentPage,
  totalPages,
  onPageChange,
  loading = false
}) => {
  const handlePrevious = () => {
    if (currentPage > 1 && !loading) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages && !loading) {
      onPageChange(currentPage + 1);
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, currentPage + 2);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200 sm:px-6">
      <div className="flex items-center space-x-2">
        <Button
          variant="secondary"
          onClick={handlePrevious}
          disabled={currentPage === 1 || loading}
          className="px-3 py-2 text-sm"
        >
          Sebelumnya
        </Button>
        
        <div className="flex space-x-1">
          {getPageNumbers().map((page) => (
            <Button
              key={page}
              variant={page === currentPage ? "primary" : "secondary"}
              onClick={() => onPageChange(page)}
              disabled={loading}
              className="px-3 py-2 text-sm min-w-[36px] justify-center"
            >
              {page}
            </Button>
          ))}
        </div>

        <Button
          variant="secondary"
          onClick={handleNext}
          disabled={currentPage === totalPages || loading}
          className="px-3 py-2 text-sm"
        >
          Selanjutnya
        </Button>
      </div>

      <div className="text-sm text-gray-700">
        Halaman {currentPage} dari {totalPages}
      </div>
    </div>
  );
};

export default AttendancePagination;