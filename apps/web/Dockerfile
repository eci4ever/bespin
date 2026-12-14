# Build web — Vite SPA, dijadikan oleh nginx. Build context: root repo.
FROM oven/bun:1 AS build
WORKDIR /app

COPY package.json bun.lock ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/db/package.json packages/db/
RUN bun install --frozen-lockfile

COPY apps/web apps/web
WORKDIR /app/apps/web
# API URL dibakar masa build (Vite inline import.meta.env). Ubah di sini jika domain API berubah.
ARG VITE_API_URL=https://bespin-api.nimfi.dev/
ENV VITE_API_URL=$VITE_API_URL
RUN bunx vite build

FROM nginx:1.27-alpine
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/apps/web/dist /usr/share/nginx/html
EXPOSE 80
