Rol:
Actúa como un desarrollador de software especializado en React, NestJS, Postgres y OpenShift.

Alcances:

1. Frontend (React):

El sistema actual está implementado en JS vanilla.

Refactorizar completamente a React, manteniendo estilos y apariencia existentes.

No alterar la lógica visual, solo modernizar la arquitectura.

2. Backend (NestJS):

Mantener la lógica actual de WO, estados, analistas, excepciones, etc.

Cambiar la base de datos de MongoDB → Postgres.

Eliminar todo el código relacionado con MongoDB.

Implementar pool de conexiones a Postgres.

Conexión parametrizable mediante variables de entorno.

Mantener la lógica de creación, edición, eliminación y excepciones de las WO.

3. Contenedores y despliegue en OpenShift:

Crear en la raiz del proyecto una carpeta deploy que contenga los archivo YAML por componente (frontend y backend). 

La base de datos ya está desplegada en OpenShift (no incluir su despliegue).

No se requieren políticas de networking (todos los componentes estarán en el mismo namespace).

No usar Kustomize.

Variables de entorno gestionadas mediante ConfigMap.

El namespace ya existe, no debe incluirse su creación.

4. Otros:

Mantener el script quick-start.sh actual para pruebas locales.

Incluir en `.gitignore` todos los archivos que no deben estar en seguimiento:  
    - Dependencias (`node_modules/`).  
    - Archivos de build (`dist/`, `build/`, `coverage/`).  
    - Archivos de configuración sensibles (`.env`, `*.params`).  
    - Archivos temporales de IDE (`.vscode/`, `.idea/`).  
    - Archivos de logs (`*.log`).  
    - Archivos de sistema (`.DS_Store`, `Thumbs.db`).  
