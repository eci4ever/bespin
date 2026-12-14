import { migrate } from 'drizzle-orm/bun-sql/migrator';

import app from './app';
import { db } from './lib/db';

// Migrate-on-boot untuk deploy (Ferrix): set MIGRATIONS_FOLDER dalam image.
// Idempotent — __drizzle_migrations menjejak migrasi yang telah diapply.
// Local dev: tiada env ini, guna `bun run db:migrate`.
const migrationsFolder = process.env.MIGRATIONS_FOLDER;
if (migrationsFolder) {
  await migrate(db, { migrationsFolder });
}

const port = Number(process.env.PORT ?? 3000);

export default {
  port,
  fetch: app.fetch,
};
