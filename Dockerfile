FROM nginxinc/nginx-unprivileged:stable-alpine

USER root
RUN apk del nginx-module-geoip nginx-module-image-filter nginx-module-njs nginx-module-xslt \
    && sed -i 's/^nginx=.*/nginx/' /etc/apk/world \
    && apk upgrade --no-cache

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html styles.css quotes.js app.js /usr/share/nginx/html/

USER 101

EXPOSE 8080
