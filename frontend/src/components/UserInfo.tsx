import React from 'react';
import { useKeycloak } from '@react-keycloak/web';

const UserInfo: React.FC = () => {
  const { keycloak } = useKeycloak();

  if (!keycloak.authenticated) {
    return null;
  }

  const userName = keycloak.tokenParsed?.preferred_username || 
                   keycloak.tokenParsed?.name || 
                   keycloak.tokenParsed?.email ||
                   'Usuario';

  return (
    <div className="user-info">
      <span>Bienvenido, {userName}</span>
      <button 
        className="btn btn-sm btn-secondary" 
        onClick={() => keycloak.logout()}
        style={{ marginLeft: '10px' }}
      >
        Cerrar sesión
      </button>
    </div>
  );
};

export default UserInfo;