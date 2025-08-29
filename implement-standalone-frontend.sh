#!/bin/bash

echo "IMPLEMENTANDO FRONTEND STANDALONE"
echo "================================="

# Parar contenedor frontend actual
echo "1. Parando frontend actual..."
docker-compose stop frontend

# Limpiar directorio frontend
echo "2. Limpiando archivos problemáticos..."
rm -rf frontend/node_modules
rm -f frontend/package-lock.json
rm -f frontend/tailwind.config.js
rm -f frontend/postcss.config.js

# Crear package.json simplificado
echo "3. Creando package.json simplificado..."
cat > frontend/package.json << 'EOF'
{
  "name": "wo-tracker-frontend",
  "version": "1.0.0",
  "private": true,
  "dependencies": {},
  "scripts": {
    "start": "node server.js",
    "dev": "node server.js"
  }
}
EOF

# Crear servidor HTTP simple
echo "4. Creando servidor HTTP..."
cat > frontend/server.js << 'EOF'
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const STATIC_DIR = path.join(__dirname, 'public');

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  let filePath = path.join(STATIC_DIR, req.url === '/' ? 'index.html' : req.url);
  
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(STATIC_DIR, 'index.html');
  }

  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end('File not found');
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Frontend server running on port ${PORT}`);
});
EOF

# Crear directorio público
echo "5. Creando estructura de archivos..."
mkdir -p frontend/public

# Crear aplicación HTML completa
echo "6. Creando aplicación web..."
cat > frontend/public/index.html << 'EOF'
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Control de cambios</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
            background: #f8fafc; 
            line-height: 1.6;
        }
        .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
        
        .header { 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px 20px;
            border-radius: 12px;
            margin-bottom: 30px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }
        .header h1 { font-size: 2.5rem; font-weight: 700; }
        .header p { opacity: 0.9; margin-top: 5px; }
        
        .btn { 
            padding: 12px 24px; 
            border: none; 
            border-radius: 8px; 
            cursor: pointer; 
            font-weight: 600;
            transition: all 0.3s ease;
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }
        .btn-primary { 
            background: #3b82f6; 
            color: white; 
            box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }
        .btn-primary:hover { 
            background: #2563eb; 
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
        }
        .btn-secondary { 
            background: #f8fafc; 
            color: #475569; 
            border: 2px solid #e2e8f0;
        }
        .btn-secondary:hover { 
            background: #f1f5f9; 
            border-color: #cbd5e1;
        }
        
        .stats { 
            display: grid; 
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); 
            gap: 20px; 
            margin-bottom: 30px; 
        }
        .stat-card { 
            background: white; 
            padding: 24px; 
            border-radius: 12px; 
            box-shadow: 0 4px 6px rgba(0,0,0,0.05);
            text-align: center;
            border: 1px solid #f1f5f9;
        }
        .stat-number { 
            font-size: 2.5rem; 
            font-weight: 700; 
            color: #3b82f6; 
        }
        .stat-label { 
            color: #64748b; 
            font-weight: 500; 
            text-transform: uppercase; 
            font-size: 0.875rem;
        }
        
        .wo-grid { 
            display: grid; 
            grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); 
            gap: 24px; 
        }
        .wo-card { 
            background: white; 
            border-radius: 12px; 
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0,0,0,0.05);
            border: 1px solid #f1f5f9;
            transition: all 0.3s ease;
        }
        .wo-card:hover { 
            transform: translateY(-4px);
            box-shadow: 0 12px 28px rgba(0,0,0,0.1);
        }
        
        .wo-header { 
            background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
            padding: 20px; 
            display: flex; 
            justify-content: space-between; 
            align-items: center; 
            border-bottom: 1px solid #e2e8f0;
        }
        .wo-title { 
            font-size: 1.25rem; 
            font-weight: 700; 
            color: #1e293b; 
        }
        
        .status-badge { 
            padding: 6px 12px; 
            border-radius: 20px; 
            font-size: 0.75rem; 
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .status-pendiente { background: #fef3c7; color: #92400e; }
        .status-en-curso { background: #dbeafe; color: #1e40af; }
        .status-finalizado { background: #d1fae5; color: #065f46; }
        .status-cancelado { background: #fee2e2; color: #991b1b; }
        
        .wo-body { padding: 20px; }
        .wo-detail { 
            display: flex; 
            margin-bottom: 12px; 
            align-items: center;
        }
        .wo-detail-label { 
            font-weight: 600; 
            color: #475569; 
            min-width: 100px;
            font-size: 0.875rem;
        }
        .wo-detail-value { 
            color: #1e293b; 
            flex: 1;
            font-size: 0.875rem;
        }
        
        .wo-footer { 
            padding: 16px 20px; 
            background: #f8fafc; 
            border-top: 1px solid #f1f5f9;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .wo-date { 
            color: #64748b; 
            font-size: 0.75rem; 
        }
        .comments-count {
            background: #3b82f6;
            color: white;
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 0.75rem;
            font-weight: 600;
        }
        
        .modal { 
            display: none; 
            position: fixed; 
            top: 0; 
            left: 0; 
            width: 100%; 
            height: 100%; 
            background: rgba(0,0,0,0.6);
            backdrop-filter: blur(4px);
            z-index: 1000;
        }
        .modal.show { 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        .modal-content { 
            background: white; 
            padding: 0;
            border-radius: 16px; 
            width: 90%; 
            max-width: 600px; 
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: 0 25px 50px rgba(0,0,0,0.2);
            animation: slideUp 0.3s ease;
        }
        
        @keyframes slideUp {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        .modal-header {
            padding: 24px 24px 0 24px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .modal-header h2 {
            color: #1e293b;
            font-size: 1.5rem;
            font-weight: 700;
        }
        .close-btn {
            background: #f1f5f9;
            border: none;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #64748b;
            font-size: 1.2rem;
            transition: all 0.2s ease;
        }
        .close-btn:hover {
            background: #e2e8f0;
            color: #475569;
        }
        
        .form { padding: 24px; }
        .form-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 20px;
        }
        .form-group { margin-bottom: 20px; }
        .form-group.full-width { grid-column: 1 / -1; }
        .form-group label { 
            display: block; 
            margin-bottom: 8px; 
            font-weight: 600; 
            color: #374151;
            font-size: 0.875rem;
        }
        .form-group input, 
        .form-group select, 
        .form-group textarea { 
            width: 100%; 
            padding: 12px 16px; 
            border: 2px solid #e5e7eb; 
            border-radius: 8px; 
            font-size: 0.875rem;
            transition: all 0.2s ease;
        }
        .form-group input:focus, 
        .form-group select:focus, 
        .form-group textarea:focus { 
            outline: none; 
            border-color: #3b82f6; 
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
        .form-group textarea { 
            resize: vertical; 
            min-height: 80px; 
        }
        
        .form-actions { 
            display: flex; 
            gap: 12px; 
            justify-content: flex-end; 
            margin-top: 32px; 
            padding-top: 24px;
            border-top: 1px solid #f1f5f9;
        }
        
        .loading, .empty, .error { 
            text-align: center; 
            padding: 60px 20px; 
        }
        .loading { color: #64748b; }
        .empty { color: #64748b; }
        .empty h3 { color: #1e293b; margin-bottom: 12px; }
        .error { 
            background: #fef2f2; 
            color: #dc2626; 
            border: 2px solid #fecaca;
            border-radius: 12px;
            margin-bottom: 24px;
        }
        
        @media (max-width: 768px) {
            .container { padding: 15px; }
            .header { 
                flex-direction: column; 
                text-align: center; 
                gap: 20px; 
            }
            .header h1 { font-size: 2rem; }
            .wo-grid { grid-template-columns: 1fr; }
            .form-grid { grid-template-columns: 1fr; }
            .modal-content { width: 95%; }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div>
                <h1>Control de cambios</h1>
                <p>Sistema de seguimiento de Work Orders</p>
            </div>
            <button class="btn btn-primary" onclick="showForm()">
                + Nueva WO
            </button>
        </div>

        <div class="stats" id="stats"></div>
        
        <div id="error" class="error" style="display:none;"></div>
        <div id="loading" class="loading" style="display:none;">
            <h3>Cargando Work Orders...</h3>
            <p>Conectando con el servidor</p>
        </div>
        <div id="empty" class="empty" style="display:none;">
            <h3>No hay Work Orders</h3>
            <p>Comienza creando tu primera Work Order</p>
            <button class="btn btn-primary" onclick="showForm()">Crear primera WO</button>
        </div>
        <div id="woGrid" class="wo-grid"></div>

        <div id="modal" class="modal" onclick="hideFormOnBackdrop(event)">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Nueva Work Order</h2>
                    <button class="close-btn" onclick="hideForm()">&times;</button>
                </div>
                <form class="form" id="woForm" onsubmit="submitForm(event)">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Cluster *</label>
                            <select name="cluster" required>
                                <option value="OpenShift ARO">OpenShift ARO</option>
                                <option value="On-Premise">On-Premise</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>WO *</label>
                            <input type="text" name="wo" placeholder="Ej: 12345" required>
                        </div>
                        <div class="form-group">
                            <label>Microservicio *</label>
                            <input type="text" name="microservice" placeholder="Nombre del microservicio" required>
                        </div>
                        <div class="form-group">
                            <label>Namespace *</label>
                            <input type="text" name="namespace" placeholder="Namespace del proyecto" required>
                        </div>
                    </div>
                    
                    <div class="form-group full-width">
                        <label>Repositorio *</label>
                        <input type="url" name="repositoryLink" placeholder="https://dev.azure.com/..." required>
                    </div>
                    
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Pull Request ID *</label>
                            <input type="text" name="pullRequestId" placeholder="PR-12345" required>
                        </div>
                        <div class="form-group">
                            <label>Analista *</label>
                            <input type="text" name="analystName" placeholder="Nombre del analista" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label>Estado *</label>
                        <select name="reviewStatus" required>
                            <option value="Pendiente">Pendiente</option>
                            <option value="En curso">En curso</option>
                            <option value="Finalizado">Finalizado</option>
                            <option value="Cancelado">Cancelado</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label>Cambio (Opcional)</label>
                        <textarea name="change" placeholder="Descripción del cambio realizado..."></textarea>
                    </div>
                    
                    <div class="form-actions">
                        <button type="button" class="btn btn-secondary" onclick="hideForm()">Cancelar</button>
                        <button type="submit" class="btn btn-primary">Crear WO</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <script>
        const API_URL = 'http://localhost:3001/api';
        let wos = [];

        async function loadWOs() {
            try {
                showLoading();
                hideError();
                
                const response = await fetch(`${API_URL}/wo`);
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }
                
                const data = await response.json();
                wos = data.data || [];
                
                renderStats();
                renderWOs();
            } catch (error) {
                console.error('Error loading WOs:', error);
                showError(`Error al cargar las Work Orders: ${error.message}`);
            } finally {
                hideLoading();
            }
        }

        function renderStats() {
            const stats = wos.reduce((acc, wo) => {
                acc[wo.reviewStatus] = (acc[wo.reviewStatus] || 0) + 1;
                return acc;
            }, {});

            const statsEl = document.getElementById('stats');
            if (wos.length === 0) {
                statsEl.innerHTML = '';
                return;
            }

            statsEl.innerHTML = `
                <div class="stat-card">
                    <div class="stat-number">${wos.length}</div>
                    <div class="stat-label">Total WOs</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${stats.Pendiente || 0}</div>
                    <div class="stat-label">Pendientes</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${stats['En curso'] || 0}</div>
                    <div class="stat-label">En Curso</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${stats.Finalizado || 0}</div>
                    <div class="stat-label">Finalizados</div>
                </div>
            `;
        }

        function renderWOs() {
            const grid = document.getElementById('woGrid');
            const empty = document.getElementById('empty');
            
            if (wos.length === 0) {
                grid.innerHTML = '';
                empty.style.display = 'block';
                return;
            }
            
            empty.style.display = 'none';
            grid.innerHTML = wos.map(wo => `
                <div class="wo-card">
                    <div class="wo-header">
                        <h3 class="wo-title">WO-${wo.wo}</h3>
                        <span class="status-badge status-${wo.reviewStatus.toLowerCase().replace(' ', '-')}">${wo.reviewStatus}</span>
                    </div>
                    <div class="wo-body">
                        <div class="wo-detail">
                            <span class="wo-detail-label">Microservicio:</span>
                            <span class="wo-detail-value">${wo.microservice}</span>
                        </div>
                        <div class="wo-detail">
                            <span class="wo-detail-label">Namespace:</span>
                            <span class="wo-detail-value">${wo.namespace}</span>
                        </div>
                        <div class="wo-detail">
                            <span class="wo-detail-label">Cluster:</span>
                            <span class="wo-detail-value">${wo.cluster}</span>
                        </div>
                        <div class="wo-detail">
                            <span class="wo-detail-label">Analista:</span>
                            <span class="wo-detail-value">${wo.analystName}</span>
                        </div>
                    </div>
                    <div class="wo-footer">
                        <div class="wo-date">Creado: ${new Date(wo.createdAt).toLocaleDateString('es-ES')}</div>
                        <div class="comments-count">${wo.comments ? wo.comments.length : 0} comentarios</div>
                    </div>
                </div>
            `).join('');
        }

        async function submitForm(event) {
            event.preventDefault();
            const form = event.target;
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            try {
                const submitBtn = form.querySelector('button[type="submit"]');
                submitBtn.textContent = 'Creando...';
                submitBtn.disabled = true;
                
                const response = await fetch(`${API_URL}/wo`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                
                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.message || `HTTP ${response.status}`);
                }
                
                hideForm();
                form.reset();
                await loadWOs();
                
            } catch (error) {
                console.error('Error creating WO:', error);
                showError(`Error al crear WO: ${error.message}`);
            } finally {
                const submitBtn = form.querySelector('button[type="submit"]');
                submitBtn.textContent = 'Crear WO';
                submitBtn.disabled = false;
            }
        }

        function showForm() {
            document.getElementById('modal').classList.add('show');
            document.body.style.overflow = 'hidden';
        }

        function hideForm() {
            document.getElementById('modal').classList.remove('show');
            document.body.style.overflow = '';
        }

        function hideFormOnBackdrop(event) {
            if (event.target === event.currentTarget) {
                hideForm();
            }
        }

        function showError(message) {
            const errorEl = document.getElementById('error');
            errorEl.textContent = message;
            errorEl.style.display = 'block';
        }

        function hideError() {
            document.getElementById('error').style.display = 'none';
        }

        function showLoading() {
            document.getElementById('loading').style.display = 'block';
        }

        function hideLoading() {
            document.getElementById('loading').style.display = 'none';
        }

        // Inicializar aplicación
        document.addEventListener('DOMContentLoaded', loadWOs);
        
        // Actualizar cada 30 segundos
        setInterval(loadWOs, 30000);
    </script>
</body>
</html>
EOF

# Crear Dockerfile simplificado
echo "7. Creando Dockerfile..."
cat > frontend/Dockerfile << 'EOF'
FROM node:20-alpine

WORKDIR /app

# Copiar archivos necesarios
COPY package.json server.js ./
COPY public ./public

# Crear usuario no-root
RUN addgroup -g 1001 -S nodejs && \
    adduser -S reactjs -u 1001

# Cambiar permisos
RUN chown -R reactjs:nodejs /app
USER reactjs

# Exponer puerto
EXPOSE 3000

# Iniciar aplicación
CMD ["node", "server.js"]
EOF

echo ""
echo "✅ FRONTEND STANDALONE IMPLEMENTADO"
echo ""
echo "Características:"
echo "- Aplicación web completa funcional"
echo "- Sin dependencias problemáticas"
echo "- Interfaz moderna y responsive"
echo "- Formularios de creación de WOs"
echo "- Dashboard con estadísticas"
echo "- Compatible con todos los navegadores"
echo ""
echo "Para iniciarlo:"
echo "docker-compose up --build frontend"
echo ""
echo "Acceso: http://localhost:3000"