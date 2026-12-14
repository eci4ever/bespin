import { drizzle } from 'drizzle-orm/bun-sql';

import * as schema from '@bespin/db';

// Bun auto-load .env dari cwd (apps/api/.env). Fallback padan dengan docker-compose.yml.
const url = process.env.DATABASE_URL ?? 'postgres://bespin:bespin@localhost:5432/bespin';

export const db = drizzle(url, { schema });
