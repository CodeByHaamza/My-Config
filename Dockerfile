# Construction, puis un serveur nginx sans root qui ne contient que le résultat.
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG SITE_URL=http://localhost:8080
RUN SITE_URL=$SITE_URL npm run build

FROM nginxinc/nginx-unprivileged:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
HEALTHCHECK --interval=10s --timeout=3s --start-period=2s \
  CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
