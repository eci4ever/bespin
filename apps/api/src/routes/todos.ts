import { eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { zValidator } from '@hono/zod-validator';

import { todos } from '@bespin/db';
import { db } from '../lib/db';

// strictObject: medan tak dikenali ditolak (400), bukan sekadar di-strip
const createTodoSchema = z.strictObject({
  title: z.string().min(1).max(200),
});

const updateTodoSchema = z.strictObject({
  completed: z.boolean(),
});

export const todosRoutes = new Hono()
  .get('/', async (c) => {
    const rows = await db.select().from(todos);
    return c.json(rows);
  })
  .post('/', zValidator('json', createTodoSchema), async (c) => {
    const { title } = c.req.valid('json');
    const [row] = await db.insert(todos).values({ title }).returning();
    return c.json(row, 201);
  })
  .patch('/:id', zValidator('json', updateTodoSchema), async (c) => {
    const idParam = c.req.param('id');
    const id = Number(idParam);
    if (!Number.isInteger(id)) return c.json({ error: 'Invalid id' }, 400);

    const { completed } = c.req.valid('json');
    const [row] = await db.update(todos).set({ completed }).where(eq(todos.id, id)).returning();
    if (!row) return c.json({ error: 'Todo not found' }, 404);
    return c.json(row);
  })
  .delete('/:id', async (c) => {
    const idParam = c.req.param('id');
    const id = Number(idParam);
    if (!Number.isInteger(id)) return c.json({ error: 'Invalid id' }, 400);

    const [row] = await db.delete(todos).where(eq(todos.id, id)).returning();
    if (!row) return c.json({ error: 'Todo not found' }, 404);
    return c.json({ ok: true });
  });
