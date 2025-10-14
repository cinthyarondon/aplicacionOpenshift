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
          <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
            Admin
          </span>
        )}
      </div>
      {userRoles.length > 0 && (
        <div className="text-xs text-gray-500">
          Roles: {userRoles.join(', ')}
        </div>
      )}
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