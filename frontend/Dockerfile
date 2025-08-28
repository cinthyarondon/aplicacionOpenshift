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
