# bespin

Monorepo Turborepo + Bun workspaces: Hono API (Bun) · React + Vite (TanStack Router/Query, shadcn/ui) · Drizzle ORM + PostgreSQL.

## Struktur

| Workspace     | Pakej         | Peranan                                                                                    |
| ------------- | ------------- | ------------------------------------------------------------------------------------------ |
| `apps/api`    | `@bespin/api` | Hono 5 atas runtime Bun, port 3000. Export `AppType` untuk RPC client `hc`.                |
| `apps/web`    | `@bespin/web` | SPA React 19 + Vite, TanStack Router (file-based) + TanStack Query + shadcn/ui, port 5173. |
| `packages/db` | `@bespin/db`  | Skema Drizzle + konfigurasi drizzle-kit (Postgres).                                        |

## Prasyarat

- [Bun](https://bun.sh) ≥ 1.4 (`bun fmt` / `bun check` guna tool first-party Bun; lint guna oxlint)
- Docker (untuk Postgres)

## Mula

```sh
bun install                 # pasang semua workspace
docker compose up -d        # hidupkan Postgres 18 (localhost:5432)
bun run db:migrate          # apply migration drizzle
bun run dev                 # API :3000 + Web :5173 (serentak)
```

Salin `.env.example` → `apps/api/.env` sekiranya nak ubah `DATABASE_URL` (default sudah padan dengan docker-compose).

## Perintah

```sh
bun run dev            # dev serentak (web auto-with api)
bun run build          # build semua ikut graph dependency
bun run test           # bun test (API) + vitest (web)
bun run lint           # oxlint (repo-wide)
bun run format         # bun fmt (tulis)
bun run format:check   # bun fmt --check
bun run check          # type-check per workspace
bun run db:generate    # drizzle-kit generate (dari schema)
bun run db:migrate     # drizzle-kit migrate
bun run db:push        # drizzle-kit push (prototyping sahaja)
bun run db:studio      # drizzle-kit studio
```

## Nota

- **RPC type-safe**: API export `AppType` (`apps/api/src/app.ts`); web guna `hc<AppType>` (`apps/web/src/lib/api.ts`). Versi `hono` mesti sama antara kedua-dua workspace.
- `apps/web/src/routeTree.gen.ts` ialah fail janaan TanStack Router — di-commit, tapi dikecualikan dari lint/fmt.
- Postgres: `postgres:18-alpine`, user/pass/db `bespin`, volume `bespin-pgdata`.
