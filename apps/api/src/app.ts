import { cors } from 'hono/cors';
import { Hono } from 'hono';

import { health } from './routes/health';
import { todosRoutes } from './routes/todos';

const app = new Hono();

// CORS_ORIGIN (deploy multi-origin): senarai origin dipisah koma.
// Single origin (web dihidang API sendiri) tidak perlukan CORS langsung.
const corsOrigin = process.env.CORS_ORIGIN;
app.use(cors(corsOrigin ? { origin: corsOrigin.split(',').map((o) => o.trim()) } : {}));

// API di bawah /api supaya tidak bertindih dengan route SPA web.
const routes = app.route('/api/health', health).route('/api/todos', todosRoutes);

// Single origin (deploy): hidang dist web + SPA fallback bila WEB_DIST ditetapkan.
const webDist = process.env.WEB_DIST;
if (webDist) {
  const baseDir = `${process.cwd()}/${webDist}`.replace(/\/+$/, '');
  app.get('*', async (c) => {
    const reqPath = c.req.path;
    if (reqPath.startsWith('/api/')) {
      return c.json({ error: 'Not found' }, 404);
    }
    const rel = reqPath.replace(/^\//, '') || 'index.html';
    if (rel.includes('..')) {
      return c.text('Forbidden', 403);
    }
    const file = Bun.file(`${baseDir}/${rel}`);
    if (reqPath !== '/' && (await file.exists())) {
      return new Response(file);
    }
    // SPA fallback — semua route web ke index.html (TanStack Router)
    const index = Bun.file(`${baseDir}/index.html`);
    if (await index.exists()) {
      return c.html(await index.text());
    }
    return c.text('Web dist tidak dijumpai — bina apps/web dahulu.', 500);
  });
}

// Chain semua sub-app supaya AppType merangkumi kesemua route (corak RPC Hono).
export type AppType = typeof routes;
export default app;
