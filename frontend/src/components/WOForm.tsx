// src/components/WOForm.tsx
import React, { useState } from 'react';
import { ClusterType, ReviewStatus, CreateWORequest } from '../types/wo.types';
import { WOApi } from '../services/api';

interface WOFormProps {
  onSubmit: () => void;
  onCancel: () => void;
}

const WOForm: React.FC<WOFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<CreateWORequest>({
    cluster: ClusterType.OPENSHIFT_ARO,
    wo: '',
    microservice: '',
    namespace: '',
    repositoryLink: '',
    pullRequestId: '',
    analystName: '',
    reviewStatus: ReviewStatus.PENDIENTE,
    change: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.wo.trim()) {
      newErrors.wo = 'WO es requerido';
    }
    
    if (!formData.microservice.trim()) {
      newErrors.microservice = 'Microservicio es requerido';
    }
    
    if (!formData.namespace.trim()) {
      newErrors.namespace = 'Namespace es requerido';
    }
    
    if (!formData.repositoryLink.trim()) {
      newErrors.repositoryLink = 'Link del repositorio es requerido';
    } else if (!/^https?:\/\/.+/.test(formData.repositoryLink)) {
      newErrors.repositoryLink = 'Debe ser una URL válida';
    }
    
    if (!formData.pullRequestId.trim()) {
      newErrors.pullRequestId = 'ID del Pull Request es requerido';
    }
    
    if (!formData.analystName.trim()) {
      newErrors.analystName = 'Nombre del analista es requerido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      await WOApi.createWO(formData);
      onSubmit();
    } catch (error) {
      console.error('Error creating WO:', error);
      const errorMsg = error && error.userMessage ? error.userMessage : 'Error al crear la Work Order';
      setErrors({ submit: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errors.submit && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="text-red-700">{errors.submit}</div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Cluster */}
        <div>
          <label htmlFor="cluster" className="block text-sm font-medium text-gray-700 mb-1">
            Cluster *
          </label>
          <select
            id="cluster"
            name="cluster"
            value={formData.cluster}
            onChange={handleInputChange}
            className="select"
            required
          >
            <option value={ClusterType.OPENSHIFT_ARO}>OpenShift ARO</option>
            <option value={ClusterType.ON_PREMISE}>On-Premise</option>
          </select>
        </div>

        {/* WO */}
        <div>
          <label htmlFor="wo" className="block text-sm font-medium text-gray-700 mb-1">
            WO *
          </label>
          <input
            type="text"
            id="wo"
            name="wo"
            value={formData.wo}
            onChange={handleInputChange}
            className={`input ${errors.wo ? 'border-red-500' : ''}`}
            placeholder="Ingrese el número de WO"
            required
          />
          {errors.wo && <p className="mt-1 text-sm text-red-600">{errors.wo}</p>}
        </div>

        {/* Microservice */}
        <div>
          <label htmlFor="microservice" className="block text-sm font-medium text-gray-700 mb-1">
            Microservicio *
          </label>
          <input
            type="text"
            id="microservice"
            name="microservice"
            value={formData.microservice}
            onChange={handleInputChange}
            className={`input ${errors.microservice ? 'border-red-500' : ''}`}
            placeholder="Nombre del microservicio"
            required
          />
          {errors.microservice && <p className="mt-1 text-sm text-red-600">{errors.microservice}</p>}
        </div>

        {/* Namespace */}
        <div>
          <label htmlFor="namespace" className="block text-sm font-medium text-gray-700 mb-1">
            Namespace *
          </label>
          <input
            type="text"
            id="namespace"
            name="namespace"
            value={formData.namespace}
            onChange={handleInputChange}
            className={`input ${errors.namespace ? 'border-red-500' : ''}`}
            placeholder="Namespace del proyecto"
            required
          />
          {errors.namespace && <p className="mt-1 text-sm text-red-600">{errors.namespace}</p>}
        </div>

        {/* Repository Link */}
        <div>
          <label htmlFor="repositoryLink" className="block text-sm font-medium text-gray-700 mb-1">
            Link del Repositorio *
          </label>
          <input
            type="url"
            id="repositoryLink"
            name="repositoryLink"
            value={formData.repositoryLink}
            onChange={handleInputChange}
            className={`input ${errors.repositoryLink ? 'border-red-500' : ''}`}
            placeholder="https://dev.azure.com/..."
            required
          />
          {errors.repositoryLink && <p className="mt-1 text-sm text-red-600">{errors.repositoryLink}</p>}
        </div>

        {/* Pull Request ID */}
        <div>
          <label htmlFor="pullRequestId" className="block text-sm font-medium text-gray-700 mb-1">
            ID del Pull Request *
          </label>
          <input
            type="text"
            id="pullRequestId"
            name="pullRequestId"
            value={formData.pullRequestId}
            onChange={handleInputChange}
            className={`input ${errors.pullRequestId ? 'border-red-500' : ''}`}
            placeholder="12345"
            required
          />
          {errors.pullRequestId && <p className="mt-1 text-sm text-red-600">{errors.pullRequestId}</p>}
        </div>

        {/* Analyst Name */}
        <div>
          <label htmlFor="analystName" className="block text-sm font-medium text-gray-700 mb-1">
            Nombre del Analista *
          </label>
          <input
            type="text"
            id="analystName"
            name="analystName"
            value={formData.analystName}
            onChange={handleInputChange}
            className={`input ${errors.analystName ? 'border-red-500' : ''}`}
            placeholder="Nombre completo del analista"
            required
          />
          {errors.analystName && <p className="mt-1 text-sm text-red-600">{errors.analystName}</p>}
        </div>

        {/* Review Status */}
        <div>
          <label htmlFor="reviewStatus" className="block text-sm font-medium text-gray-700 mb-1">
            Estado de la Revisión *
          </label>
          <select
            id="reviewStatus"
            name="reviewStatus"
            value={formData.reviewStatus}
            onChange={handleInputChange}
            className="select"
            required
          >
            <option value={ReviewStatus.PENDIENTE}>Pendiente</option>
            <option value={ReviewStatus.EN_CURSO}>En curso</option>
            <option value={ReviewStatus.FINALIZADO}>Finalizado</option>
            <option value={ReviewStatus.CANCELADO}>Cancelado</option>
          </select>
        </div>
      </div>

      {/* Change (Optional) */}
      <div>
        <label htmlFor="change" className="block text-sm font-medium text-gray-700 mb-1">
          Cambio (Opcional)
        </label>
        <textarea
          id="change"
          name="change"
          value={formData.change}
          onChange={handleInputChange}
          rows={3}
          className="textarea"
          placeholder="Descripción del cambio realizado..."
        />
      </div>

      {/* Form Actions */}
      <div className="flex justify-end space-x-3 pt-6 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-secondary"
          disabled={loading}
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Creando...
            </div>
          ) : (
            'Crear WO'
          )}
        </button>
      </div>
    </form>
  );
};

export default WOForm;