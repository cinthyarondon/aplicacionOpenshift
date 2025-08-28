// src/components/CommentForm.tsx
import React, { useState } from 'react';
import { WO, AddCommentRequest } from '../types/wo.types';
import { WOApi } from '../services/api';

interface CommentFormProps {
  woId: string;
  onCommentAdded: (wo: WO) => void;
  onCancel: () => void;
}

const CommentForm: React.FC<CommentFormProps> = ({ woId, onCommentAdded, onCancel }) => {
  const [formData, setFormData] = useState<AddCommentRequest>({
    text: '',
    author: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.text.trim()) {
      newErrors.text = 'El comentario es requerido';
    }
    
    if (!formData.author.trim()) {
      newErrors.author = 'El nombre del autor es requerido';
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
      const updatedWO = await WOApi.addComment(woId, formData);
      onCommentAdded(updatedWO);
      
      // Reset form
      setFormData({
        text: '',
        author: '',
      });
      setErrors({});
    } catch (error) {
      console.error('Error adding comment:', error);
      setErrors({ submit: 'Error al agregar el comentario' });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
    <form onSubmit={handleSubmit} className="space-y-4">
      <h4 className="text-md font-medium text-gray-900">Nuevo Comentario</h4>
      
      {errors.submit && (
        <div className="bg-red-50 border border-red-200 rounded-md p-3">
          <div className="text-red-700 text-sm">{errors.submit}</div>
        </div>
      )}

      {/* Author */}
      <div>
        <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-1">
          Autor *
        </label>
        <input
          type="text"
          id="author"
          name="author"
          value={formData.author}
          onChange={handleInputChange}
          className={`input ${errors.author ? 'border-red-500' : ''}`}
          placeholder="Tu nombre"
          required
        />
        {errors.author && <p className="mt-1 text-sm text-red-600">{errors.author}</p>}
      </div>

      {/* Comment Text */}
      <div>
        <label htmlFor="text" className="block text-sm font-medium text-gray-700 mb-1">
          Comentario *
        </label>
        <textarea
          id="text"
          name="text"
          value={formData.text}
          onChange={handleInputChange}
          rows={4}
          className={`textarea ${errors.text ? 'border-red-500' : ''}`}
          placeholder="Escribe tu comentario aquí..."
          required
        />
        {errors.text && <p className="mt-1 text-sm text-red-600">{errors.text}</p>}
      </div>

      {/* Form Actions */}
      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-secondary text-sm"
          disabled={loading}
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="btn btn-primary text-sm"
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Agregando...
            </div>
          ) : (
            'Agregar Comentario'
          )}
        </button>
      </div>
    </form>
  );
};

export default CommentForm;