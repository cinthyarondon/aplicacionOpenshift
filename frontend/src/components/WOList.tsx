// src/components/WOList.tsx
import React from 'react';
import { WO, ReviewStatus } from '../types/wo.types';

interface WOListProps {
  wos: WO[];
  selectedWO: WO | null;
  onSelectWO: (wo: WO) => void;
  loading: boolean;
}

const WOList: React.FC<WOListProps> = ({ wos, selectedWO, onSelectWO, loading }) => {
  const getStatusBadgeClass = (status: ReviewStatus): string => {
    switch (status) {
      case ReviewStatus.PENDIENTE:
        return 'badge badge-pending';
      case ReviewStatus.EN_CURSO:
        return 'badge badge-in-progress';
      case ReviewStatus.FINALIZADO:
        return 'badge badge-completed';
      case ReviewStatus.CANCELADO:
        return 'badge badge-cancelled';
      default:
        return 'badge';
    }
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="card">
        <div className="p-6">
          <div className="animate-pulse space-y-4">
            {[...Array(5)].map((_, index) => (
              <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                  </div>
                  <div className="h-6 bg-gray-200 rounded-full w-20"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (wos.length === 0) {
    return (
      <div className="card">
        <div className="p-12 text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No hay Work Orders</h3>
          <p className="mt-1 text-sm text-gray-500">
            Comienza creando una nueva Work Order.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">
          Work Orders ({wos.length})
        </h2>
        
        <div className="space-y-4">
          {wos.map((wo) => (
            <div
              key={wo._id}
              onClick={() => onSelectWO(wo)}
              className={`
                cursor-pointer border rounded-lg p-4 transition-all duration-200 hover:shadow-md
                ${selectedWO?._id === wo._id 
                  ? 'border-primary-500 bg-primary-50 shadow-md' 
                  : 'border-gray-200 hover:border-gray-300'
                }
              `}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  {/* WO Number and Microservice */}
                  <div className="flex items-center space-x-3">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      WO-{wo.wo}
                    </h3>
                    <span className={getStatusBadgeClass(wo.reviewStatus)}>
                      {wo.reviewStatus}
                    </span>
                  </div>
                  
                  {/* Microservice and Namespace */}
                  <div className="mt-1 flex items-center text-sm text-gray-500">
                    <svg className="flex-shrink-0 mr-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                    <span className="truncate">{wo.microservice}</span>
                    <span className="mx-2">•</span>
                    <span className="truncate">{wo.namespace}</span>
                  </div>

                  {/* Cluster and Analyst */}
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-500">
                      <svg className="flex-shrink-0 mr-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                      </svg>
                      <span>{wo.cluster}</span>
                    </div>
                    
                    <div className="flex items-center text-gray-500">
                      <svg className="flex-shrink-0 mr-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span className="truncate">{wo.analystName}</span>
                    </div>
                  </div>

                  {/* Comments count and Date */}
                  <div className="mt-2 flex items-center justify-between text-xs text-gray-400">
                    <div className="flex items-center">
                      <svg className="flex-shrink-0 mr-1 h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      <span>{wo.comments.length} comentarios</span>
                    </div>
                    
                    <span>{formatDate(wo.createdAt)}</span>
                  </div>
                </div>

                {/* Arrow indicator for selected item */}
                {selectedWO?._id === wo._id && (
                  <svg className="ml-2 h-5 w-5 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WOList;