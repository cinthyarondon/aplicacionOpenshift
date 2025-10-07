import Keycloak from 'keycloak-js';

// Configuración de Keycloak mediante variables de entorno
const keycloakConfig = {
  url: process.env.REACT_APP_KEYCLOAK_URL || 'http://localhost:8080',
  realm: process.env.REACT_APP_KEYCLOAK_REALM || 'wo-tracker',
  clientId: process.env.REACT_APP_KEYCLOAK_CLIENT_ID || 'wo-tracker-frontend',
};

console.log('Keycloak Config:', keycloakConfig);

const keycloak = new Keycloak(keycloakConfig);

export default keycloak;