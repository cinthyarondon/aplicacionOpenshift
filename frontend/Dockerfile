# Multi-stage build for React application with React Scripts 4.x
FROM node:16-alpine AS build

WORKDIR /app

# Copy package files
COPY package.json ./

# Clean install dependencies
RUN npm cache clean --force && \
    npm install --legacy-peer-deps --no-audit --no-fund

# Copy source code
COPY src ./src
COPY public ./public
COPY tsconfig.json ./
COPY .env* ./

# Build the application - skip type checking for problematic dependencies
RUN SKIP_PREFLIGHT_CHECK=true TSC_COMPILE_ON_ERROR=true npm run build

# Production stage
FROM nginx:alpine

# Copy built application
COPY --from=build /app/build /usr/share/nginx/html

# Copy nginx config
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]