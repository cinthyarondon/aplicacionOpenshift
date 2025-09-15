// Archivo temporal para configurar información de usuario
// Puedes importar esto en api.ts para testing

export const TEMP_USER_INFO = {
  userId: 'maria.garcia',
  email: 'maria.garcia@empresa.com', 
  name: 'María García',
  username: 'mgarcia'
};

// Función para agregar headers de usuario a cualquier request
export function addUserHeaders(config) {
  config.headers['X-User-Id'] = TEMP_USER_INFO.userId;
  config.headers['X-User-Email'] = TEMP_USER_INFO.email;
  config.headers['X-User-Name'] = TEMP_USER_INFO.name;
  config.headers['X-User-Username'] = TEMP_USER_INFO.username;
  return config;
}