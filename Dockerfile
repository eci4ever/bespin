# Single container: API Hono (Bun) yang juga menghidang dist web statik.
# Build context: root repo. Ferrix: Dockerfile path "Dockerfile", context ".".
FROM oven/bun:1
WORKDIR /app

# Manifest workspace dahulu supaya lapisan deps ter-cache
COPY package.json bun.lock ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/db/package.json packages/db/
RUN bun install --frozen-lockfile

# Sumber penuh: API + web + skema/migrasi DB
COPY apps/api apps/api
COPY apps/web apps/web
COPY packages/db/src packages/db/src
COPY packages/db/drizzle /app/migrations

# Bina web statik (dist)
WORKDIR /app/apps/web
RUN bunx vite build

# Jalankan API yang turut menghidang dist web (WEB_DIST) + migrate-on-boot
WORKDIR /app/apps/api
ENV NODE_ENV=production
ENV MIGRATIONS_FOLDER=/app/migrations
ENV WEB_DIST=../web/dist
EXPOSE 3000
CMD ["bun", "run", "src/index.ts"]
