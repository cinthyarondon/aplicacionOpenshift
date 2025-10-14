import { useKeycloak } from '@react-keycloak/web';

export interface AuthInfo {
  isAuthenticated: boolean;
  userName: string;
  userRoles: string[];
  isAdmin: boolean;
  hasRole: (roleName: string) => boolean;
  canEditWO: (woStatus: string) => boolean;
  canDeleteWO: (woStatus: string) => boolean;
  logout: () => void;
}

const ADMIN_ROLE = process.env.REACT_APP_ADMIN_ROLE || 'admin';

export const useAuth = (): AuthInfo => {
  const { keycloak } = useKeycloak();

  const isAuthenticated = keycloak.authenticated || false;
  
  const userName = keycloak.tokenParsed?.preferred_username || 
                   keycloak.tokenParsed?.name || 
                   keycloak.tokenParsed?.email ||
                   'Usuario';

  // Extraer roles del token de Keycloak (role mapping del usuario)
  const getUserRoles = (): string[] => {
    if (!keycloak.tokenParsed) return [];
    
    // Los roles pueden estar en diferentes lugares del token según la configuración
    const realmRoles = keycloak.tokenParsed.realm_access?.roles || [];
    const resourceRoles = keycloak.tokenParsed.resource_access?.[keycloak.clientId]?.roles || [];
    const allRoles = [...realmRoles, ...resourceRoles];
    
    // Filtrar roles del sistema/default - solo mantener roles asignados explícitamente
    const userAssignedRoles = allRoles.filter(role => 
      !role.startsWith('default-roles-') && 
      !role.startsWith('offline_access') && 
      !role.startsWith('uma_authorization') &&
      role !== 'offline_access' &&
      role !== 'uma_authorization'
    );
    
    console.log('All roles from token:', allRoles);
    console.log('User assigned roles (filtered):', userAssignedRoles);
    return userAssignedRoles;
  };

  const userRoles = getUserRoles();
  
  const hasRole = (roleName: string): boolean => {
    console.log(`Checking for role: ${roleName} in user roles:`, userRoles);
    return userRoles.includes(roleName);
  };

  const isAdmin = hasRole(ADMIN_ROLE);

  // Si es admin, puede editar WO sin importar el estado
  const canEditWO = (woStatus: string): boolean => {
    if (isAdmin) return true;
    return woStatus !== 'FINALIZADO';
  };

  // Si es admin, puede eliminar WO sin importar el estado  
  const canDeleteWO = (woStatus: string): boolean => {
    if (isAdmin) return true;
    return woStatus !== 'FINALIZADO';
  };

  const logout = () => {
    keycloak.logout();
  };

  return {
    isAuthenticated,
    userName,
    userRoles,
    isAdmin,
    hasRole,
    canEditWO,
    canDeleteWO,
    logout,
  };
};