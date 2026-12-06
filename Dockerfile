FROM nginxinc/nginx-unprivileged:stable-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html styles.css quotes.js app.js /usr/share/nginx/html/

USER 101

EXPOSE 8080
