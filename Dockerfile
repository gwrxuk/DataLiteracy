# Data Literacy Programme - Docker Configuration
# Serves the static web application using nginx

FROM nginx:alpine

# Install curl for healthcheck
RUN apk add --no-cache curl

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy application files
COPY index.html /usr/share/nginx/html/
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/
COPY modules/ /usr/share/nginx/html/modules/
COPY assessments/ /usr/share/nginx/html/assessments/
COPY projects/ /usr/share/nginx/html/projects/
COPY resources/ /usr/share/nginx/html/resources/

# Expose port 80
EXPOSE 80

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost/ || exit 1

# Start nginx
CMD ["nginx", "-g", "daemon off;"]

