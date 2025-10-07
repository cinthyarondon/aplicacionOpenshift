// src/components/FilterBar.tsx
import React, { useState, useEffect } from 'react';
import { ClusterType, ReviewStatus, FilterParams } from '../types/wo.types';

interface FilterBarProps {
  onFilterChange: (filters: FilterParams) => void;
  loading: boolean;
}

const FilterBar: React.FC<FilterBarProps> = ({ onFilterChange, loading }) => {
  const [filters, setFilters] = useState<FilterParams>({
    search: '',
    cluster: '',
    reviewStatus: '',
    analystName: '',
    limit: 10,
  });
  
  const [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(null);

  // Debounced search
  useEffect(() => {
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }

    const timeout = setTimeout(() => {
      onFilterChange(filters);
    }, 300);

    setSearchTimeout(timeout);

    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [filters.search]);

  // Immediate filter change for non-search fields
  useEffect(() => {
    onFilterChange(filters);
  }, [filters.cluster, filters.reviewStatus, filters.analystName, filters.limit]);

  const handleFilterChange = (field: keyof FilterParams, value: string | number) => {
    setFilters(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      cluster: '',
      reviewStatus: '',
      analystName: '',
      limit: 10,
    });
  };

  const hasActiveFilters = filters.search || filters.cluster || filters.reviewStatus || filters.analystName;

  return (
    <div className="card">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-gray-900">Filtros</h2>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-gray-500 hover:text-gray-700"
              disabled={loading}
            >
              Limpiar filtros
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
              Búsqueda
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                id="search"
                value={filters.search || ''}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="input pl-10"
                placeholder="Buscar WO, microservicio, namespace, analista, PR..."
                disabled={loading}
              />
              {loading && filters.search && (
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <svg className="animate-spin h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Cluster Filter */}
          <div>
            <label htmlFor="cluster" className="block text-sm font-medium text-gray-700 mb-1">
              Cluster
            </label>
            <select
              id="cluster"
              value={filters.cluster || ''}
              onChange={(e) => handleFilterChange('cluster', e.target.value)}
              className="select"
              disabled={loading}
            >
              <option value="">Todos los clusters</option>
              <option value={ClusterType.OPENSHIFT_ARO}>OpenShift ARO</option>
              <option value={ClusterType.ON_PREMISE}>On-Premise</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label htmlFor="reviewStatus" className="block text-sm font-medium text-gray-700 mb-1">
              Estado
            </label>
            <select
              id="reviewStatus"
              value={filters.reviewStatus || ''}
              onChange={(e) => handleFilterChange('reviewStatus', e.target.value)}
              className="select"
              disabled={loading}
            >
              <option value="">Todos los estados</option>
              <option value={ReviewStatus.PENDIENTE}>Pendiente</option>
              <option value={ReviewStatus.EN_CURSO}>En curso</option>
              <option value={ReviewStatus.FINALIZADO}>Finalizado</option>
              <option value={ReviewStatus.CANCELADO}>Cancelado</option>
            </select>
          </div>

          {/* Analyst Filter */}
          <div>
            <label htmlFor="analystName" className="block text-sm font-medium text-gray-700 mb-1">
              Analista
            </label>
            <input
              type="text"
              id="analystName"
              value={filters.analystName || ''}
              onChange={(e) => handleFilterChange('analystName', e.target.value)}
              className="input"
              placeholder="Nombre del analista"
              disabled={loading}
            />
          </div>

          {/* Results per page */}
          <div>
            <label htmlFor="limit" className="block text-sm font-medium text-gray-700 mb-1">
              Por página
            </label>
            <select
              id="limit"
              value={filters.limit || 10}
              onChange={(e) => handleFilterChange('limit', parseInt(e.target.value))}
              className="select"
              disabled={loading}
            >
              <option value={5}>5 resultados</option>
              <option value={10}>10 resultados</option>
              <option value={25}>25 resultados</option>
              <option value={50}>50 resultados</option>
            </select>
          </div>
        </div>

        {/* Active filters summary */}
        {hasActiveFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-gray-500">Filtros activos:</span>
              
              {filters.search && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                  Búsqueda: "{filters.search}"
                  <button
                    onClick={() => handleFilterChange('search', '')}
                    className="ml-1.5 inline-flex items-center justify-center h-4 w-4 rounded-full text-primary-400 hover:bg-primary-200 hover:text-primary-500"
                    disabled={loading}
                  >
                    <svg className="h-2 w-2" stroke="currentColor" fill="none" viewBox="0 0 8 8">
                      <path strokeLinecap="round" d="m1 1 6 6m0-6-6 6" />
                    </svg>
                  </button>
                </span>
              )}
              
              {filters.cluster && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Cluster: {filters.cluster}
                  <button
                    onClick={() => handleFilterChange('cluster', '')}
                    className="ml-1.5 inline-flex items-center justify-center h-4 w-4 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-500"
                    disabled={loading}
                  >
                    <svg className="h-2 w-2" stroke="currentColor" fill="none" viewBox="0 0 8 8">
                      <path strokeLinecap="round" d="m1 1 6 6m0-6-6 6" />
                    </svg>
                  </button>
                </span>
              )}
              
              {filters.reviewStatus && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Estado: {filters.reviewStatus}
                  <button
                    onClick={() => handleFilterChange('reviewStatus', '')}
                    className="ml-1.5 inline-flex items-center justify-center h-4 w-4 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-500"
                    disabled={loading}
                  >
                    <svg className="h-2 w-2" stroke="currentColor" fill="none" viewBox="0 0 8 8">
                      <path strokeLinecap="round" d="m1 1 6 6m0-6-6 6" />
                    </svg>
                  </button>
                </span>
              )}
              
              {filters.analystName && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Analista: {filters.analystName}
                  <button
                    onClick={() => handleFilterChange('analystName', '')}
                    className="ml-1.5 inline-flex items-center justify-center h-4 w-4 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-500"
                    disabled={loading}
                  >
                    <svg className="h-2 w-2" stroke="currentColor" fill="none" viewBox="0 0 8 8">
                      <path strokeLinecap="round" d="m1 1 6 6m0-6-6 6" />
                    </svg>
                  </button>
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterBar;