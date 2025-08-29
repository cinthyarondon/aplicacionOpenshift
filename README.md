# Control de cambios - Sistema de Seguimiento de Work Orders

Sistema completo para el registro y seguimiento de Work Orders de validación de estándares y documentación.

## 🚀 Características

- **Gestión completa de WOs**: Crear, editar, eliminar y consultar Work Orders
- **Sistema de comentarios**: Comentarios múltiples y acumulativos por WO
- **Filtros avanzados**: Buscar y filtrar por múltiples criterios
- **Paginación**: Manejo eficiente de grandes volúmenes de datos
- **Interfaz moderna**: UI responsive con React y Tailwind CSS
- **API RESTful**: Backend robusto con NestJS y MongoDB
- **Contenedores**: Despliegue fácil con Docker

## 🛠️ Tecnologías

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: NestJS, TypeScript
- **Base de datos**: MongoDB
- **Contenedores**: Docker, Docker Compose
- **Validación**: Class-validator
- **HTTP Client**: Axios

## 📋 Prerrequisitos

- Docker Desktop instalado
- Docker Compose
- Git
- Puerto 3000 y 3001 disponibles

## 🚀 Instalación y Despliegue

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd wo-tracker
```

### 2. Crear la estructura de archivos

Crear la siguiente estructura de carpetas y archivos:

```
wo-tracker/
├── docker-compose.yml
├── README.md
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── main.ts
│       ├── app.module.ts
│       └── wo/
│           ├── wo.module.ts
│           ├── wo.controller.ts
│           ├── wo.service.ts
│           ├── dto/
│           └── schemas/
└── frontend/
    ├── Dockerfile
    ├── nginx.conf
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── public/
    │   └── index.html
    └── src/
        ├── index.tsx
        ├── App.tsx
        ├── components/
        ├── services/
        ├── types/
        └── styles/
```

### 3. Copiar el código

Copiar todos los archivos de código proporcionados en sus respectivas ubicaciones según la estructura anterior.

### 4. Desplegar con Docker Compose

```bash
# Desde el directorio raíz del proyecto
docker-compose up --build -d
```

### 5. Verificar el despliegue

```bash
# Verificar que todos los contenedores estén corriendo
docker-compose ps

# Ver logs si hay problemas
docker-compose logs -f
```

### 6. Acceder a la aplicación

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **MongoDB**: localhost:27017

## 📖 Manual de Uso

### Pantalla Principal

Al acceder a la aplicación verás:

1. **Header**: Título, estadísticas generales y botón "Nueva WO"
2. **Filtros**: Barra de filtros con búsqueda y filtros específicos
3. **Lista de WOs**: Lista paginada de Work Orders
4. **Panel de detalles**: Detalles de la WO seleccionada

### Crear una nueva Work Order

1. Clic en **"+ Nueva WO"** en el header
2. Completar el formulario:
   - **Cluster**: Seleccionar OpenShift ARO u On-Premise
   - **WO**: Número de la Work Order (requerido)
   - **Microservicio**: Nombre del microservicio (requerido)
   - **Namespace**: Namespace del proyecto (requerido)
   - **Link del Repositorio**: URL del repositorio en Azure DevOps (requerido)
   - **ID del Pull Request**: ID del PR (requerido)
   - **Analista**: Nombre del analista responsable (requerido)
   - **Estado**: Estado inicial de la revisión (requerido)
   - **Cambio**: Descripción opcional del cambio
3. Clic en **"Crear WO"**

### Filtrar Work Orders

Utiliza la barra de filtros para encontrar WOs específicas:

- **Búsqueda**: Busca en WO, microservicio, namespace y analista
- **Cluster**: Filtra por tipo de cluster
- **Estado**: Filtra por estado de revisión
- **Analista**: Filtra por nombre de analista
- **Por página**: Cambia el número de resultados por página

### Ver detalles de una WO

1. Clic en cualquier WO de la lista
2. El panel derecho mostrará todos los detalles
3. Desde aquí puedes:
   - **Editar** la WO (estado y campo cambio)
   - **Eliminar** la WO
   - **Agregar comentarios**

### Gestionar comentarios

1. En el panel de detalles, ve a la sección "Comentarios"
2. Clic en **"+ Agregar Comentario"**
3. Completa el formulario:
   - **Autor**: Tu nombre
   - **Comentario**: Texto del comentario
4. Clic en **"Agregar Comentario"**

Los comentarios son acumulativos y se ordenan por fecha (más recientes primero).

### Estados de Work Orders

- **Pendiente**: WO recién creada, esperando revisión
- **En curso**: WO siendo revisada actualmente
- **Finalizado**: WO completada exitosamente
- **Cancelado**: WO cancelada por algún motivo

## 🔧 Configuración Avanzada

### Variables de Entorno

**Backend** (en docker-compose.yml):
```yaml
environment:
  - NODE_ENV=production
  - MONGODB_URI=mongodb://admin:password123@mongodb:27017/wo_tracker?authSource=admin
  - PORT=3000
```

**Frontend** (en docker-compose.yml):
```yaml
environment:
  - REACT_APP_API_URL=http://localhost:3001
```

### Base de Datos

**Credenciales MongoDB**:
- Usuario: `admin`
- Contraseña: `password123`
- Base de datos: `wo_tracker`

### Desarrollo Local

Para desarrollo sin Docker:

**Backend**:
```bash
cd backend
npm install
npm run start:dev
```

**Frontend**:
```bash
cd frontend
npm install
npm start
```

Asegúrate de tener MongoDB corriendo localmente y actualizar las variables de entorno correspondientes.

## 📊 API Endpoints

### Work Orders

- `GET /api/wo` - Obtener WOs con filtros y paginación
- `GET /api/wo/:id` - Obtener WO específica
- `POST /api/wo` - Crear nueva WO
- `PATCH /api/wo/:id` - Actualizar WO
- `DELETE /api/wo/:id` - Eliminar WO
- `POST /api/wo/:id/comments` - Agregar comentario
- `GET /api/wo/stats` - Obtener estadísticas

### Parámetros de consulta (GET /api/wo)

- `page`: Número de página (default: 1)
- `limit`: Resultados por página (default: 10)
- `search`: Búsqueda en texto
- `cluster`: Filtro por cluster
- `reviewStatus`: Filtro por estado
- `analystName`: Filtro por analista

## 🔍 Solución de Problemas

### La aplicación no inicia

```bash
# Verificar puertos en uso
netstat -an | grep :3000
netstat -an | grep :3001

# Parar y reiniciar contenedores
docker-compose down
docker-compose up --build
```

### Error de conexión a MongoDB

```bash
# Verificar logs de MongoDB
docker-compose logs mongodb

# Reiniciar solo MongoDB
docker-compose restart mongodb
```

### Error en el frontend

```bash
# Verificar logs del frontend
docker-compose logs frontend

# Reconstruir solo frontend
docker-compose up --build frontend
```

### Error en el backend

```bash
# Verificar logs del backend
docker-compose logs backend

# Reconstruir solo backend  
docker-compose up --build backend
```

## 🚦 Comandos Útiles

```bash
# Ver todos los logs
docker-compose logs -f

# Parar todos los servicios
docker-compose down

# Limpiar volúmenes (CUIDADO: borra datos)
docker-compose down -v

# Reconstruir sin cache
docker-compose build --no-cache

# Ejecutar comando en contenedor
docker-compose exec backend npm run test
```

## 🎯 Funcionalidades Futuras (Roadmap)

- ✅ Sistema básico de WOs
- ✅ Comentarios múltiples
- ✅ Filtros y paginación
- 🔄 Autenticación de usuarios
- 🔄 Roles (analista, administrador)
- 🔄 Exportar reportes (Excel/CSV)
- 🔄 Notificaciones por email
- 🔄 Dashboard con métricas
- 🔄 Historial de cambios
- 🔄 API para integración con Azure DevOps

## 🤝 Contribución

1. Fork el proyecto
2. Crear rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE.md](LICENSE.md) para detalles.

## 📞 Soporte

Si tienes problemas o preguntas:

1. Revisa la sección de "Solución de Problemas"
2. Verifica los logs con `docker-compose logs`
3. Abre un issue en el repositorio
4. Contacta al equipo de desarrollo

## 🏗️ Arquitectura del Sistema

### Componentes Principales

```
┌─────────────────┐    HTTP/REST    ┌─────────────────┐    Mongoose    ┌─────────────────┐
│                 │ <-------------> │                 │ <-----------> │                 │
│  React Frontend │                 │  NestJS Backend │                │    MongoDB      │
│                 │                 │                 │                │                 │
└─────────────────┘                 └─────────────────┘                └─────────────────┘
        │                                   │                                   │
        │                                   │                                   │
   Port 3000                           Port 3001                          Port 27017
   (Nginx)                         (Express Server)                    (Database)
```

### Flujo de Datos

1. **Usuario** interactúa con el **Frontend React**
2. **Frontend** realiza llamadas HTTP al **Backend NestJS**
3. **Backend** procesa la lógica de negocio y valida datos
4. **Backend** interactúa con **MongoDB** usando Mongoose
5. **Respuestas** regresan por la misma ruta hasta el usuario

### Estructura de Base de Datos

**Colección: workorders**
```javascript
{
  _id: ObjectId,
  cluster: String, // "OpenShift ARO" | "On-Premise"
  wo: String,
  microservice: String,
  namespace: String,
  repositoryLink: String,
  pullRequestId: String,
  comments: [
    {
      text: String,
      author: String,
      createdAt: Date
    }
  ],
  analystName: String,
  reviewStatus: String, // "Pendiente" | "En curso" | "Finalizado" | "Cancelado"
  change: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 Testing

### Tests Unitarios Backend

```bash
# Ejecutar tests
docker-compose exec backend npm run test

# Tests con coverage
docker-compose exec backend npm run test:cov

# Tests en modo watch
docker-compose exec backend npm run test:watch
```

### Tests End-to-End

```bash
# E2E tests
docker-compose exec backend npm run test:e2e
```

### Testing Manual Frontend

1. **Crear WO**: Verificar validaciones y creación exitosa
2. **Filtros**: Probar cada filtro individualmente y combinados
3. **Paginación**: Navegar entre páginas y cambiar items por página
4. **Comentarios**: Agregar múltiples comentarios y verificar orden
5. **Edición**: Modificar estado y campo de cambio
6. **Eliminación**: Confirmar eliminación con diálogo
7. **Responsive**: Verificar en diferentes tamaños de pantalla

## 🛡️ Seguridad

### Medidas Implementadas

- **Validación de entrada**: DTOs con class-validator
- **CORS configurado**: Origen específico para frontend
- **Headers de seguridad**: X-Frame-Options, X-Content-Type-Options
- **Usuario no-root**: Contenedores corren con usuarios específicos
- **Health checks**: Verificación de estado de contenedores

### Recomendaciones Adicionales

Para producción, considerar:

- Autenticación JWT
- Rate limiting
- HTTPS obligatorio
- Validación adicional de URLs
- Logging de auditoría
- Backup automático de base de datos

## 📈 Monitoreo y Logs

### Logs de Aplicación

```bash
# Ver logs en tiempo real
docker-compose logs -f

# Logs específicos por servicio
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb

# Logs con timestamp
docker-compose logs -t backend
```

### Métricas de Performance

El sistema incluye logging básico. Para monitoreo avanzado en producción:

- Implementar métricas con Prometheus
- Dashboard con Grafana
- Alertas automatizadas
- Métricas de negocio (WOs por estado, tiempo promedio de procesamiento)

## 🔄 Backup y Restauración

### Backup de MongoDB

```bash
# Crear backup
docker-compose exec mongodb mongodump --uri="mongodb://admin:password123@localhost:27017/wo_tracker?authSource=admin" --out /data/backup

# Copiar backup del contenedor
docker cp wo-tracker-mongo:/data/backup ./backup
```

### Restaurar MongoDB

```bash
# Copiar backup al contenedor
docker cp ./backup wo-tracker-mongo:/data/backup

# Restaurar
docker-compose exec mongodb mongorestore --uri="mongodb://admin:password123@localhost:27017/wo_tracker?authSource=admin" /data/backup/wo_tracker
```

## 🌍 Configuración de Producción

### Optimizaciones Recomendadas

**Docker Compose para Producción**:
```yaml
version: '3.8'

services:
  # ... servicios existentes
  
  reverse-proxy:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - frontend
      - backend
```

**Variables de Entorno de Producción**:
```bash
# Backend
NODE_ENV=production
MONGODB_URI=mongodb://user:password@mongo-cluster/wo_tracker
JWT_SECRET=your-super-secret-key
CORS_ORIGIN=https://your-domain.com

# Frontend
REACT_APP_API_URL=https://api.your-domain.com
```

### Escalabilidad

Para manejar mayor carga:

1. **Múltiples instancias de backend**
2. **Load balancer** (nginx, HAProxy)
3. **Cluster de MongoDB**
4. **CDN** para assets estáticos
5. **Cache** (Redis) para sesiones/queries frecuentes

## 📚 Recursos Adicionales

### Documentación Técnica

- [NestJS Documentation](https://docs.nestjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Manual](https://docs.mongodb.com/)
- [Docker Compose Reference](https://docs.docker.com/compose/)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Herramientas de Desarrollo

- **API Testing**: Postman, Insomnia
- **Database GUI**: MongoDB Compass, Studio 3T
- **Container Management**: Docker Desktop, Portainer
- **Code Quality**: ESLint, Prettier, SonarQube

---

**Desarrollado con ❤️ para mejorar el seguimiento de Work Orders**

*Última actualización: Agosto 2025*