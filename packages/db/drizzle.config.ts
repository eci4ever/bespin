import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/schema.ts',
  out: './drizzle',
  dbCredentials: {
    // fallback padan dengan docker-compose.yml (bespin:bespin@localhost:5432/bespin)
    url: process.env.DATABASE_URL ?? 'postgres://bespin:bespin@localhost:5432/bespin',
  },
});
