import { sql } from 'drizzle-orm';
import { Hono } from 'hono';

import { db } from '../lib/db';

export const health = new Hono()
  .get('/', (c) => c.json({ ok: true }))
  .get('/db', async (c) => {
    const started = performance.now();
    try {
      await db.execute(sql`select 1`);
      const latencyMs = Math.round(performance.now() - started);
      return c.json({ ok: true, latencyMs });
    } catch (error) {
      return c.json({
        ok: false,
        latencyMs: null,
        error: error instanceof Error ? error.message : 'DB error',
      });
    }
  });
