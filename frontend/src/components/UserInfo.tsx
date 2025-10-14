import React from 'react';
import { useAuth } from '../hooks/useAuth';

const UserInfo: React.FC = () => {
  const { isAuthenticated, userName, userRoles, isAdmin, logout } = useAuth();

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="user-info flex items-center space-x-4">
      <div className="text-sm">
        <span className="text-gray-600">Bienvenido, </span>
        <span className="font-medium">{userName}</span>
        {isAdmin && (
          <span className="ml-1" style={{ color: '#28a745', fontSize: '14px' }} title="Administrador">👑</span>
        )}
      </div>
      <button 
        className="btn btn-sm btn-secondary" 
        onClick={logout}
      >
        Cerrar sesión
      </button>
    </div>
  );
};

export default UserInfo;