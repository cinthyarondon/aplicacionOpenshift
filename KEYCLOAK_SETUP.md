# Configuración de Keycloak para Control de Cambios

## Variables de Entorno

Para que la aplicación funcione con Keycloak, se requieren las siguientes variables de entorno:

```bash
REACT_APP_KEYCLOAK_URL=<URL_DE_KEYCLOAK>
REACT_APP_KEYCLOAK_REALM=<REALM_NAME>
REACT_APP_KEYCLOAK_CLIENT_ID=<CLIENT_ID>
```

## Configuración en OpenShift

En OpenShift, configura estas variables de entorno en el DeploymentConfig o Deployment:

```yaml
env:
  - name: REACT_APP_KEYCLOAK_URL
    value: "https://sso.tu-dominio.com"
  - name: REACT_APP_KEYCLOAK_REALM
    value: "tu-realm"
  - name: REACT_APP_KEYCLOAK_CLIENT_ID
    value: "wo-tracker-frontend"
```

## Testing Local con Keycloak

### 1. Iniciar Keycloak local
```bash
docker-compose -f docker-compose.keycloak.yml up -d
```

### 2. Configurar Keycloak
1. Acceder a http://localhost:8080
2. Login: admin / admin123
3. Crear realm (o usar 'master')
4. Crear client 'wo-tracker-frontend'
5. Configurar client:
   - Client ID: wo-tracker-frontend
   - Access Type: public
   - Valid Redirect URIs: http://localhost:3000/*
   - Web Origins: http://localhost:3000

### 3. Crear usuario de prueba
1. En Users → Add user
2. Configurar credenciales
3. Activar usuario

### 4. Iniciar aplicación
```bash
docker-compose up -d
```

## Configuración del Cliente en Keycloak

### Configuración mínima requerida:
- **Client ID**: wo-tracker-frontend
- **Access Type**: public
- **Standard Flow Enabled**: ON
- **Valid Redirect URIs**: 
  - Para local: `http://localhost:3000/*`
  - Para OpenShift: `https://tu-app-route/*`
- **Web Origins**: 
  - Para local: `http://localhost:3000`
  - Para OpenShift: `https://tu-app-route`

## Notas Importantes

- La aplicación mantendrá toda su funcionalidad existente
- El login es obligatorio para acceder a la aplicación
- La información del usuario se muestra en el header
- Función de logout disponible en la interfaz
- Configuración flexible mediante variables de entorno