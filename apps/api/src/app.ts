import { cors } from 'hono/cors';
import { Hono } from 'hono';

import { health } from './routes/health';
import { todosRoutes } from './routes/todos';

const app = new Hono();

app.use(cors());

// Chain semua sub-app supaya AppType merangkumi kesemua route (corak RPC Hono).
const routes = app.route('/health', health).route('/todos', todosRoutes);

export type AppType = typeof routes;
export default app;
