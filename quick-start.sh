#!/bin/bash

# Control de cambios - Script de Inicio Rápido
# Este script automatiza la configuración inicial de la aplicación

set -e

echo "🚀 Control de cambios - Inicio Rápido"
echo "================================"

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Verificar prerequisitos
check_prerequisites() {
    echo -e "${BLUE}📋 Verificando prerequisitos...${NC}"
    
    # Verificar Docker
    if ! command -v docker &> /dev/null; then
        echo -e "${RED}❌ Docker no está instalado. Por favor instala Docker Desktop.${NC}"
        exit 1
    fi
    
    # Verificar Docker Compose
    if ! command -v docker-compose &> /dev/null; then
        echo -e "${RED}❌ Docker Compose no está instalado.${NC}"
        exit 1
    fi
    
    # Verificar que Docker esté corriendo
    if ! docker info &> /dev/null; then
        echo -e "${RED}❌ Docker no está corriendo. Por favor inicia Docker Desktop.${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}✅ Todos los prerequisitos están instalados${NC}"
}

# Verificar puertos
check_ports() {
    echo -e "${BLUE}🔍 Verificando puertos disponibles...${NC}"
    
    if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
        echo -e "${YELLOW}⚠️  Puerto 3000 está ocupado. Por favor libera el puerto o detén el proceso.${NC}"
        lsof -Pi :3000 -sTCP:LISTEN
        read -p "¿Deseas continuar de todos modos? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            exit 1
        fi
    fi
    
    if lsof -Pi :3001 -sTCP:LISTEN -t >/dev/null ; then
        echo -e "${YELLOW}⚠️  Puerto 3001 está ocupado. Por favor libera el puerto o detén el proceso.${NC}"
        lsof -Pi :3001 -sTCP:LISTEN
        read -p "¿Deseas continuar de todos modos? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            exit 1
        fi
    fi
    
    echo -e "${GREEN}✅ Puertos disponibles${NC}"
}

# Crear estructura de directorios
create_structure() {
    echo -e "${BLUE}📁 Creando estructura de directorios...${NC}"
    
    # Backend structure
    mkdir -p backend/src/database
    mkdir -p backend/src/wo/dto
    mkdir -p backend/src/wo/schemas
    
    # Frontend structure
    mkdir -p frontend/src/components
    mkdir -p frontend/src/services
    mkdir -p frontend/src/types
    mkdir -p frontend/src/styles
    mkdir -p frontend/public
    
    echo -e "${GREEN}✅ Estructura de directorios creada${NC}"
    echo -e "${YELLOW}📍 Recuerda: nginx.conf va en frontend/nginx.conf${NC}"
}

# Construir y ejecutar contenedores
build_and_run() {
    echo -e "${BLUE}🏗️  Construyendo y ejecutando contenedores...${NC}"
    echo "Esto puede tomar varios minutos la primera vez..."
    
    # Construir y ejecutar en background
    if docker-compose up --build -d; then
        echo -e "${GREEN}✅ Contenedores iniciados exitosamente${NC}"
    else
        echo -e "${RED}❌ Error al iniciar contenedores${NC}"
        echo "Ejecuta 'docker-compose logs' para ver los detalles del error"
        exit 1
    fi
}

# Verificar estado de contenedores
check_containers() {
    echo -e "${BLUE}🔍 Verificando estado de contenedores...${NC}"
    
    # Esperar un poco para que los contenedores inicien
    sleep 5
    
    # Verificar contenedores
    if docker-compose ps | grep -q "Up"; then
        echo -e "${GREEN}✅ Contenedores están corriendo${NC}"
        echo
        docker-compose ps
    else
        echo -e "${RED}❌ Algunos contenedores no están corriendo correctamente${NC}"
        docker-compose ps
        echo
        echo "Logs de errores:"
        docker-compose logs --tail=10
        exit 1
    fi
}

# Verificar servicios
check_services() {
    echo -e "${BLUE}🌐 Verificando servicios...${NC}"
    
    # Esperar a que los servicios estén listos
    echo "Esperando a que los servicios estén listos..."
    sleep 10
    
    # Verificar backend
    if curl -f http://localhost:3001/api/wo/stats &> /dev/null; then
        echo -e "${GREEN}✅ Backend API está funcionando${NC}"
    else
        echo -e "${YELLOW}⚠️  Backend API aún no está disponible (normal en el primer inicio)${NC}"
    fi
    
    # Verificar frontend
    if curl -f http://localhost:3000 &> /dev/null; then
        echo -e "${GREEN}✅ Frontend está funcionando${NC}"
    else
        echo -e "${YELLOW}⚠️  Frontend aún no está disponible (normal en el primer inicio)${NC}"
    fi
    
    # Verificar MongoDB
    if docker-compose exec -T mongodb mongosh --eval "db.adminCommand('ping')" &> /dev/null; then
        echo -e "${GREEN}✅ MongoDB está funcionando${NC}"
    else
        echo -e "${YELLOW}⚠️  MongoDB aún no está completamente disponible${NC}"
    fi
}

# Mostrar información de acceso
show_access_info() {
    echo
    echo -e "${GREEN}🎉 ¡Control de cambios está listo!${NC}"
    echo "=================================="
    echo
    echo -e "${BLUE}🌐 Acceso a la aplicación:${NC}"
    echo "   Frontend:  http://localhost:3000"
    echo "   Backend:   http://localhost:3001/api"
    echo "   MongoDB:   localhost:27017"
    echo
    echo -e "${BLUE}🔐 Credenciales de MongoDB:${NC}"
    echo "   Usuario:   admin"
    echo "   Contraseña: password123"
    echo "   Base de datos: wo_tracker"
    echo
    echo -e "${BLUE}📚 Comandos útiles:${NC}"
    echo "   Ver logs:           docker-compose logs -f"
    echo "   Parar servicios:    docker-compose down"
    echo "   Reiniciar:          docker-compose restart"
    echo "   Estado:             docker-compose ps"
    echo
    echo -e "${YELLOW}💡 Consejo: Si los servicios no responden inmediatamente,${NC}"
    echo -e "${YELLOW}   espera 1-2 minutos para que terminen de inicializar.${NC}"
}

# Función para limpiar en caso de error
cleanup() {
    echo -e "${RED}❌ Script interrumpido${NC}"
    echo "Limpiando recursos..."
    docker-compose down &> /dev/null || true
    exit 1
}

# Trap para limpiar en caso de interrupción
trap cleanup INT TERM

# Función principal
main() {
    echo -e "${BLUE}Iniciando configuración de Control de cambios...${NC}"
    echo
    
    check_prerequisites
    check_ports
    create_structure
    build_and_run
    check_containers
    check_services
    show_access_info
    
    echo
    echo -e "${GREEN}✅ Configuración completada exitosamente!${NC}"
    echo -e "${BLUE}Abre tu navegador en http://localhost:3000 para comenzar${NC}"
}

# Ejecutar script principal
main "$@"