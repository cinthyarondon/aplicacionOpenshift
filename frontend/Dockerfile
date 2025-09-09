FROM nginx:alpine

# Copy the React app files
COPY public/index.html /usr/share/nginx/html/
COPY public/app.js /usr/share/nginx/html/
COPY public/app.css /usr/share/nginx/html/

# Copy nginx config
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]