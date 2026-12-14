# Single container: API Hono (Bun) yang juga menghidang dist web statik.
# Build context: root repo. Ferrix: Dockerfile path "Dockerfile", context ".".
#
# Multi-stage: builder Debian penuh (vite build), final alpine (base minimum
# supaya lulus image scan Ferrix). Deps production semuanya pure-JS — tiada
# isu glibc/musl antara stage.

# --- builder ---
FROM oven/bun:1 AS build
WORKDIR /app

COPY package.json bun.lock ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/db/package.json packages/db/
RUN bun install --frozen-lockfile

COPY apps/api apps/api
COPY apps/web apps/web
COPY packages/db/src packages/db/src
COPY packages/db/drizzle /app/migrations

WORKDIR /app/apps/web
RUN bunx vite build

# --- final (alpine) ---
FROM oven/bun:1-alpine
# Patch pakej OS ke versi berpatch — kurangkan CVE "fixable" untuk lulus scan
RUN apk upgrade --no-cache
WORKDIR /app

# Deps runtime sahaja (pure JS)
COPY package.json bun.lock ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/db/package.json packages/db/
RUN bun install --frozen-lockfile --production

COPY --from=build /app/apps/api /app/apps/api
COPY --from=build /app/apps/web/dist /app/apps/web/dist
COPY --from=build /app/packages/db/src /app/packages/db/src
COPY --from=build /app/migrations /app/migrations

# Jalankan API yang turut menghidang dist web (WEB_DIST) + migrate-on-boot
WORKDIR /app/apps/api
ENV NODE_ENV=production
ENV MIGRATIONS_FOLDER=/app/migrations
ENV WEB_DIST=../web/dist
EXPOSE 3000
CMD ["bun", "run", "src/index.ts"]
