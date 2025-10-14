// Utility functions to extract error messages from backend responses

export const extractErrorMessage = (error: any): string => {
  // Si el error tiene response.data (respuesta del backend)
  if (error?.response?.data) {
    const { data } = error.response;
    
    // Si el backend envía un mensaje directo
    if (typeof data === 'string') {
      return data;
    }
    
    // Si hay errores de validación (formato NestJS) - Prioridad alta
    if (data.message && Array.isArray(data.message)) {
      return data.message.join(', ');
    }
    
    // Si el backend envía un objeto con mensaje (string)
    if (data.message && typeof data.message === 'string') {
      return data.message;
    }
    
    // Si el backend envía un objeto con error
    if (data.error) {
      return typeof data.error === 'string' ? data.error : data.error.message || 'Error desconocido';
    }
    
    // Si hay errores de validación (formato genérico)
    if (data.errors && Array.isArray(data.errors)) {
      return data.errors.map((err: any) => err.message || err).join(', ');
    }
    
    // Si hay un statusText
    if (error.response.statusText) {
      return `Error ${error.response.status}: ${error.response.statusText}`;
    }
  }
  
  // Si es un error de red o conexión
  if (error?.code === 'NETWORK_ERROR' || error?.message?.includes('Network Error')) {
    return 'Error de conexión. Verifique su conexión a internet y que el servidor esté disponible.';
  }
  
  // Si es un timeout
  if (error?.code === 'ECONNABORTED' || error?.message?.includes('timeout')) {
    return 'La solicitud ha tardado demasiado. Inténtelo de nuevo.';
  }
  
  // Si hay un mensaje genérico
  if (error?.message) {
    return error.message;
  }
  
  // Mensaje por defecto
  return 'Ha ocurrido un error inesperado. Por favor, inténtelo de nuevo.';
};

// Función para determinar si un error es crítico (debería mostrar alerta)
export const isErrorCritical = (error: any): boolean => {
  const status = error?.response?.status;
  
  // Errores 4xx y 5xx son críticos para mostrar al usuario
  if (status >= 400) {
    return true;
  }
  
  // Errores de red son críticos
  if (error?.code === 'NETWORK_ERROR' || error?.message?.includes('Network Error')) {
    return true;
  }
  
  return false;
};

// Función para obtener el tipo de error para styling
export const getErrorType = (error: any): 'error' | 'warning' | 'info' => {
  const status = error?.response?.status;
  
  if (status >= 500) {
    return 'error'; // Error del servidor
  }
  
  if (status >= 400) {
    return 'warning'; // Error del cliente (validación, etc.)
  }
  
  return 'info'; // Otros errores
};