# OpenShift Deployment Guide

Este directorio contiene los archivos necesarios para desplegar el sistema Control de Cambios en OpenShift.

## Estructura de Archivos

```
deploy/
├── configmap.yaml              # Variables de entorno y configuración
├── backend-deployment.yaml     # Despliegue del backend NestJS
├── backend-service.yaml        # Servicio para el backend
├── frontend-deployment.yaml    # Despliegue del frontend React
├── frontend-service.yaml       # Servicio para el frontend
├── route.yaml                  # Rutas de OpenShift para acceso externo
└── README.md                   # Esta guía
```

## Prerequisitos

1. **OpenShift CLI (oc)** instalado y configurado
2. **Acceso al clúster OpenShift** con permisos suficientes
3. **Namespace creado** en OpenShift
4. **Base de datos PostgreSQL** desplegada y accesible

## Despliegue Rápido

### Usando el Script Automatizado

```bash
# Desplegar todos los componentes
./deploy.sh -n tu-namespace

# Desplegar solo el backend
./deploy.sh -n tu-namespace -b

# Desplegar solo el frontend
./deploy.sh -n tu-namespace -f

# Ver ayuda
./deploy.sh -h
```

### Despliegue Manual

Si prefieres desplegar manualmente:

```bash
# 1. Cambiar al namespace
oc project tu-namespace

# 2. Aplicar ConfigMap
oc apply -f configmap.yaml

# 3. Desplegar backend
oc apply -f backend-deployment.yaml
oc apply -f backend-service.yaml

# 4. Desplegar frontend
oc apply -f frontend-deployment.yaml
oc apply -f frontend-service.yaml

# 5. Crear rutas
oc apply -f route.yaml
```

## Configuración

### Variables de Entorno

El ConfigMap incluye las siguientes variables que puedes modificar según tu entorno:

- `DB_HOST`: Host de PostgreSQL (default: postgres-service)
- `DB_PORT`: Puerto de PostgreSQL (default: 5432)
- `DB_NAME`: Nombre de la base de datos (default: wo_tracker)
- `DB_USERNAME`: Usuario de la base de datos (default: postgres)
- `NODE_ENV`: Entorno de ejecución (production)
- `REACT_APP_API_URL`: URL del backend para el frontend

### Secretos

**Importante**: La contraseña de la base de datos debe configurarse como secreto:

```bash
oc create secret generic postgres-secret \
  --from-literal=password=tu-password-seguro
```

## Verificación del Despliegue

### 1. Verificar Pods
```bash
oc get pods -l app.kubernetes.io/name=wo-tracker
```

### 2. Verificar Servicios
```bash
oc get services -l app.kubernetes.io/name=wo-tracker
```

### 3. Verificar Rutas
```bash
oc get routes -l app.kubernetes.io/name=wo-tracker
```

### 4. Ver Logs
```bash
# Backend logs
oc logs -f deployment/wo-tracker-backend

# Frontend logs
oc logs -f deployment/wo-tracker-frontend
```

## Acceso a la Aplicación

Después del despliegue exitoso, la aplicación estará disponible en:

- **Frontend**: `https://[route-frontend-url]`
- **Backend API**: `https://[route-backend-url]/api`

Puedes obtener las URLs con:
```bash
oc get routes
```

## Escalamiento

### Escalar Backend
```bash
oc scale deployment wo-tracker-backend --replicas=3
```

### Escalar Frontend
```bash
oc scale deployment wo-tracker-frontend --replicas=3
```

## Monitoreo

### Health Checks
- **Backend**: `/api/health`
- **Frontend**: `/` (página principal)

### Métricas
Los pods incluyen configuración de recursos y health checks para monitoreo automático.

## Troubleshooting

### Problemas Comunes

1. **Pod en estado CrashLoopBackOff**
   ```bash
   oc describe pod [pod-name]
   oc logs [pod-name] --previous
   ```

2. **Problemas de conectividad a la base de datos**
   ```bash
   # Verificar secreto de PostgreSQL
   oc get secret postgres-secret
   
   # Verificar ConfigMap
   oc get configmap wo-tracker-config -o yaml
   ```

3. **Imágenes no encontradas**
   - Verificar que las imágenes estén disponibles en el registry
   - Actualizar los image tags en los deployments

### Comandos Útiles

```bash
# Ver eventos recientes
oc get events --sort-by='.lastTimestamp'

# Describir deployment
oc describe deployment wo-tracker-backend
oc describe deployment wo-tracker-frontend

# Ejecutar comandos en un pod
oc exec -it deployment/wo-tracker-backend -- /bin/sh
```

## Limpieza

Para eliminar todos los componentes:

```bash
# Eliminar por etiquetas
oc delete all -l app.kubernetes.io/name=wo-tracker
oc delete configmap wo-tracker-config
oc delete route -l app.kubernetes.io/name=wo-tracker
```

## Personalización

### Modificar Recursos
Edita los archivos YAML para ajustar:
- Límites de CPU y memoria
- Número de replicas
- Variables de entorno
- Health check intervals

### Agregar Ingress (alternativo a Routes)
Si tu clúster usa Ingress en lugar de Routes de OpenShift:

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: wo-tracker-ingress
spec:
  rules:
  - host: tu-dominio.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: wo-tracker-frontend
            port:
              number: 80
      - path: /api
        pathType: Prefix
        backend:
          service:
            name: wo-tracker-backend
            port:
              number: 3001
```