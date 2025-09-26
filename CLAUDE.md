# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Development Commands

### Backend (NestJS + PostgreSQL)
```bash
# Development
cd backend
npm run start:dev

# Build
npm run build

# Production start
npm run start:prod
```

### Frontend (React + TypeScript)
```bash
# Development
cd frontend
npm start

# Build
npm run build

# Tests
npm test
```

### Docker Development
```bash
# Start all services (PostgreSQL, backend, frontend)
docker-compose up -d

# Start with rebuild
docker-compose up --build -d

# View logs
docker-compose logs -f

# Start individual services
docker-compose up postgres -d
docker-compose up backend -d
docker-compose up frontend -d

# Stop all services
docker-compose down
```

### Keycloak Development
```bash
# Start Keycloak for local testing
docker-compose -f docker-compose.keycloak.yml up -d

# Access Keycloak at http://localhost:8080
# Default credentials: admin / admin123
```

## Project Architecture

### Backend Structure (NestJS)
- **Database**: PostgreSQL with TypeORM
- **Authentication**: Keycloak integration ready
- **API Structure**:
  - `/api/wo` - Work Orders CRUD with filtering and pagination
  - `/api/status` - Review status management
  - `/api/analyst` - Analyst management
  - `/api/technology` - Technology catalog
  - `/api/audit-log` - Audit trail for all operations
- **Key Features**:
  - Global validation with class-validator
  - Audit logging with decorators (`@AuditLog()`)
  - Comprehensive error handling
  - CORS configured for frontend origins

### Frontend Structure (React + TypeScript)
- **Authentication**: Keycloak web integration (`@react-keycloak/web`)
- **API Communication**: Axios-based service layer
- **Key Components**:
  - `AuthProvider` - Keycloak authentication wrapper
  - `WOList` - Main work orders listing with filters
  - `WOForm` - Create/edit work orders
  - `WODetails` - Detailed view with comments
  - `UserInfo` - User profile display
- **State Management**: React hooks with local state

### Database Schema
- **work_orders**: Main WO entity with JSON columns for comments and exceptions
- **comments**: Embedded in WO as JSON array
- **exceptions**: JSON object for approval exceptions
- **audit_logs**: Complete audit trail
- **status**, **analysts**, **technologies**: Reference data tables

### Key Development Patterns

#### Backend Service Layer
All services follow the pattern:
- Repository injection with TypeORM
- DTO validation for inputs
- Paginated responses for list operations
- Audit logging via interceptors

#### Frontend API Integration
The `api.ts` service provides:
- Centralized Axios configuration
- Type-safe interfaces matching backend DTOs
- Error handling for network requests

#### Authentication Flow
1. Keycloak configuration via environment variables
2. Token-based authentication
3. User info extraction from Keycloak context
4. Protected routes and API calls

## Environment Configuration

### Required Environment Variables

**Backend:**
```bash
DB_HOST=postgres
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=wo_tracker
PORT=3001
NODE_ENV=development
```

**Frontend (Keycloak):**
```bash
REACT_APP_KEYCLOAK_URL=https://your-keycloak-url
REACT_APP_KEYCLOAK_REALM=your-realm
REACT_APP_KEYCLOAK_CLIENT_ID=wo-tracker-frontend
```

### Default Development Setup
- Backend runs on port 3001
- Frontend runs on port 3000
- PostgreSQL on port 5432
- Keycloak (if used) on port 8080

## Database Operations

### TypeORM Entities
All entities use decorators for:
- Primary keys (`@PrimaryGeneratedColumn()`)
- Relationships (JSON columns for embedded data)
- Timestamps (`@CreateDateColumn`, `@UpdateDateColumn`)
- Enums for controlled values (ClusterType, LogAction)

### Migration Strategy
- Uses `synchronize: true` for development
- Entity changes auto-sync with database schema
- Production should use proper migrations

## Testing Approach

### Backend
- No custom test files currently present
- Uses standard NestJS testing patterns
- Test commands: `npm test`, `npm run test:watch`, `npm run test:cov`

### Frontend
- React Testing Library setup
- Test commands: `npm test`

## Key Business Logic

### Work Order Lifecycle
1. **Creation**: Basic WO info with initial status
2. **Review Process**: Status updates and comments
3. **Exception Handling**: Approval workflow for non-standard cases
4. **Audit Trail**: All changes logged automatically

### Filtering and Search
- Multi-field search across WO, microservice, namespace, analyst
- Filter by cluster type, review status, analyst name
- Pagination with configurable page sizes
- Real-time filtering without page refresh

### Comments System
- Additive comments (no editing/deletion)
- Author and timestamp tracking
- Chronological ordering (newest first)

## Deployment Notes

### Docker Production
- Uses multi-stage builds for optimization
- Nginx serves frontend static files
- Health checks configured for all services
- Volume persistence for PostgreSQL data

### OpenShift Deployment
- Kubernetes manifests in `/deploy` directory
- ConfigMap for environment variables
- Route configuration for external access
- Ready for enterprise container platforms

## Development Workflow

### Adding New Features
1. Backend: Create entity, service, controller, DTOs
2. Add audit logging with `@AuditLog()` decorator
3. Frontend: Update types, add API service methods
4. Create/update components as needed
5. Test with Docker Compose setup

### Database Changes
1. Modify entity files
2. TypeORM will auto-sync in development
3. For production: generate proper migrations

### Authentication Integration
- Keycloak client must be configured with proper redirect URIs
- Environment variables must be set for both local and deployed environments
- User roles and permissions should be configured in Keycloak realm