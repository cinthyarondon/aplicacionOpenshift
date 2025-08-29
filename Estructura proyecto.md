# Control de cambios - Estructura del Proyecto CORREGIDA

```
wo-tracker/
├── docker-compose.yml
├── README.md
├── quick-start.sh
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── main.ts
│       ├── app.module.ts
│       ├── wo/
│       │   ├── wo.module.ts
│       │   ├── wo.controller.ts
│       │   ├── wo.service.ts
│       │   ├── dto/
│       │   │   ├── create-wo.dto.ts
│       │   │   ├── update-wo.dto.ts
│       │   │   └── add-comment.dto.ts
│       │   └── schemas/
│       │       └── wo.schema.ts
│       └── database/
│           ├── database.module.ts
│           ├── database.providers.ts
│           └── database.config.ts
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
        │   ├── WOForm.tsx
        │   ├── WOList.tsx
        │   ├── WODetails.tsx
        │   ├── CommentForm.tsx
        │   ├── FilterBar.tsx
        │   └── Pagination.tsx
        ├── services/
        │   └── api.ts
        ├── types/
        │   └── wo.types.ts
        └── styles/
            └── globals.css
```
## Tecnologías utilizadas:
- **Frontend**: React 18 con TypeScript, Tailwind CSS
- **Backend**: NestJS con TypeScript, @nestjs/config
- **Base de datos**: MongoDB con Mongoose
- **Contenedores**: Docker y Docker Compose
- **Validación**: Class-validator para DTOs
- **HTTP Client**: Axios para el frontend