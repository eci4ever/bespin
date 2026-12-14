# Runtime API — Hono pada Bun. Build context: root repo.
FROM oven/bun:1
WORKDIR /app

# Manifest workspace dahulu supaya lapisan deps ter-cache
COPY package.json bun.lock ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/db/package.json packages/db/
RUN bun install --frozen-lockfile --production

# Sumber runtime: API + skema DB + fail migrasi (untuk migrate-on-boot)
COPY apps/api apps/api
COPY packages/db/src packages/db/src
COPY packages/db/drizzle /app/migrations

WORKDIR /app/apps/api
ENV NODE_ENV=production
ENV MIGRATIONS_FOLDER=/app/migrations
EXPOSE 3000
CMD ["bun", "run", "src/index.ts"]
