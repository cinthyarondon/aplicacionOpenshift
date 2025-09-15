// src/components/Pagination.tsx
import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  total: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  total,
  onPageChange,
}) => {
  const getVisiblePages = (): number[] => {
    const delta = 2; // Number of pages to show on each side of current page
    const pages: number[] = [];
    
    const rangeStart = Math.max(2, currentPage - delta);
    const rangeEnd = Math.min(totalPages - 1, currentPage + delta);

    if (currentPage - delta > 2) {
      pages.push(1);
      if (currentPage - delta > 3) {
        pages.push(-1); // Ellipsis
      }
    } else {
      for (let i = 1; i < rangeStart; i++) {
        pages.push(i);
      }
    }

    for (let i = rangeStart; i <= rangeEnd; i++) {
      pages.push(i);
    }

    if (currentPage + delta < totalPages - 1) {
      if (currentPage + delta < totalPages - 2) {
        pages.push(-1); // Ellipsis
      }
      pages.push(totalPages);
    } else {
      for (let i = rangeEnd + 1; i <= totalPages; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  const visiblePages = getVisiblePages();

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="card">
      <div className="p-4">
        <div className="flex items-center justify-between">
          {/* Results info */}
          <div className="flex items-center">
            <p className="text-sm text-gray-700">
              Mostrando página <span className="font-medium">{currentPage}</span> de{' '}
              <span className="font-medium">{totalPages}</span> ({total} resultados)
            </p>
          </div>

          {/* Pagination controls */}
          <div className="flex items-center space-x-2">
            {/* Previous button */}
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Anterior
            </button>

            {/* Page numbers */}
            <div className="flex space-x-1">
              {visiblePages.map((page, index) => {
                if (page === -1) {
                  return (
                    <span
                      key={`ellipsis-${index}`}
                      className="relative inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700"
                    >
                      ...
                    </span>
                  );
                }

                return (
                  <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`
                      relative inline-flex items-center px-3 py-2 border text-sm font-medium rounded-md transition-colors duration-200
                      ${page === currentPage
                        ? 'bg-primary-600 border-primary-600 text-white'
                        : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                      }
                    `}
                  >
                    {page}
                  </button>
                );
              })}
            </div>

            {/* Next button */}
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="relative inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              Siguiente
              <svg className="h-4 w-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Quick jump */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-700">Ir a:</span>
            <input
              type="number"
              min="1"
              max={totalPages}
              className="w-16 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  const target = e.target as HTMLInputElement;
                  const page = parseInt(target.value);
                  if (page >= 1 && page <= totalPages) {
                    onPageChange(page);
                    target.value = '';
                  }
                }
              }}
              placeholder={currentPage.toString()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pagination;