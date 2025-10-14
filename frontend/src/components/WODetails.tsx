// src/components/WODetails.tsx
import React, { useState } from 'react';
import { WO, ReviewStatus, UpdateWORequest } from '../types/wo.types';
import { WOApi } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import CommentForm from './CommentForm';

interface WODetailsProps {
  wo: WO;
  onUpdate: (wo: WO) => void;
  onDelete: (id: string) => void;
}

const WODetails: React.FC<WODetailsProps> = ({ wo, onUpdate, onDelete }) => {
  const { canEditWO, canDeleteWO, isAdmin } = useAuth();
  const [editing, setEditing] = useState(false);
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editData, setEditData] = useState<UpdateWORequest>({
    reviewStatus: wo.reviewStatus,
    change: wo.change || '',
  });

  // Verificar permisos para editar y eliminar
  const canEdit = canEditWO(wo.reviewStatus);
  const canDelete = canDeleteWO(wo.reviewStatus);

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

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

  const handleUpdate = async () => {
    try {
      setLoading(true);
      const updatedWO = await WOApi.updateWO(wo._id, editData);
      onUpdate(updatedWO);
      setEditing(false);
    } catch (error) {
      console.error('Error updating WO:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta Work Order? Esta acción no se puede deshacer.')) {
      onDelete(wo._id);
    }
  };

  const handleCommentAdded = (updatedWO: WO) => {
    onUpdate(updatedWO);
    setShowCommentForm(false);
  };

  return (
    <div className="card">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {wo.wo}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Creado el {formatDate(wo.createdAt)}
            </p>
          </div>
          <div className="flex space-x-2">
            {canEdit && (
              <button
                onClick={() => setEditing(!editing)}
                className="btn btn-secondary text-sm"
              >
                {editing ? 'Cancelar' : 'Editar'}
              </button>
            )}
            {canDelete && (
              <button
                onClick={handleDelete}
                className="btn btn-danger text-sm"
              >
                Eliminar
              </button>
            )}
            {isAdmin && wo.reviewStatus === 'FINALIZADO' && (
              <span className="text-xs text-green-600 font-medium bg-green-100 px-2 py-1 rounded">
                Admin: Permisos especiales
              </span>
            )}
          </div>
        </div>

        {/* Status */}
        <div className="mb-6">
          {editing ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estado de la Revisión
              </label>
              <select
                value={editData.reviewStatus}
                onChange={(e) => setEditData(prev => ({ ...prev, reviewStatus: e.target.value as ReviewStatus }))}
                className="select"
              >
                <option value={ReviewStatus.PENDIENTE}>Pendiente</option>
                <option value={ReviewStatus.EN_CURSO}>En curso</option>
                <option value={ReviewStatus.FINALIZADO}>Finalizado</option>
                <option value={ReviewStatus.CANCELADO}>Cancelado</option>
              </select>
            </div>
          ) : (
            <div>
              <span className="text-sm font-medium text-gray-500">Estado: </span>
              <span className={getStatusBadgeClass(wo.reviewStatus)}>
                {wo.reviewStatus}
              </span>
            </div>
          )}
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 gap-4 mb-6">
          <div>
            <dt className="text-sm font-medium text-gray-500">Cluster</dt>
            <dd className="mt-1 text-sm text-gray-900">{wo.cluster}</dd>
          </div>
          
          <div>
            <dt className="text-sm font-medium text-gray-500">Microservicio</dt>
            <dd className="mt-1 text-sm text-gray-900">{wo.microservice}</dd>
          </div>
          
          <div>
            <dt className="text-sm font-medium text-gray-500">Namespace</dt>
            <dd className="mt-1 text-sm text-gray-900">{wo.namespace}</dd>
          </div>
          
          <div>
            <dt className="text-sm font-medium text-gray-500">Repositorio</dt>
            <dd className="mt-1">
              <a
                href={wo.repositoryLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary-600 hover:text-primary-500 break-all"
              >
                {wo.repositoryLink}
              </a>
            </dd>
          </div>
          
          <div>
            <dt className="text-sm font-medium text-gray-500">Pull Request ID</dt>
            <dd className="mt-1 text-sm text-gray-900">{wo.pullRequestId}</dd>
          </div>
          
          <div>
            <dt className="text-sm font-medium text-gray-500">Analista</dt>
            <dd className="mt-1 text-sm text-gray-900">{wo.analystName}</dd>
          </div>
          
          <div>
            <dt className="text-sm font-medium text-gray-500">Cambio</dt>
            <dd className="mt-1">
              {editing ? (
                <textarea
                  value={editData.change}
                  onChange={(e) => setEditData(prev => ({ ...prev, change: e.target.value }))}
                  rows={3}
                  className="textarea"
                  placeholder="Descripción del cambio realizado..."
                />
              ) : (
                <div className="text-sm text-gray-900">
                  {wo.change || <em className="text-gray-500">Sin cambios especificados</em>}
                </div>
              )}
            </dd>
          </div>
        </div>

        {/* Update button */}
        {editing && (
          <div className="mb-6 flex justify-end">
            <button
              onClick={handleUpdate}
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? 'Actualizando...' : 'Actualizar'}
            </button>
          </div>
        )}

        {/* Comments Section */}
        <div className="border-t pt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              Comentarios ({wo.comments.length})
            </h3>
            <button
              onClick={() => setShowCommentForm(!showCommentForm)}
              className="btn btn-primary text-sm"
            >
              + Agregar Comentario
            </button>
          </div>

          {/* Comment Form */}
          {showCommentForm && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <CommentForm
                woId={wo._id}
                onCommentAdded={handleCommentAdded}
                onCancel={() => setShowCommentForm(false)}
              />
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-4">
            {wo.comments.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <p className="mt-2 text-sm">No hay comentarios aún</p>
              </div>
            ) : (
              wo.comments
                .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                .map((comment, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-sm font-medium text-gray-900">
                            {comment.author}
                          </span>
                          <span className="text-xs text-gray-500">
                            {formatDate(comment.createdAt)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 whitespace-pre-wrap">
                          {comment.text}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WODetails;