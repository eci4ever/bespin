import { cors } from 'hono/cors';
import { Hono } from 'hono';

import { health } from './routes/health';
import { todosRoutes } from './routes/todos';

const app = new Hono();

// CORS_ORIGIN (deploy): senarai origin dipisah koma, cth: https://bespin.nimfi.dev
// Tiada env (local dev): default hono cors (allow all).
const corsOrigin = process.env.CORS_ORIGIN;
app.use(cors(corsOrigin ? { origin: corsOrigin.split(',').map((o) => o.trim()) } : {}));

// Chain semua sub-app supaya AppType merangkumi kesemua route (corak RPC Hono).
const routes = app.route('/health', health).route('/todos', todosRoutes);

export type AppType = typeof routes;
export default app;
