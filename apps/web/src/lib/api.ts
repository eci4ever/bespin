import { hc } from 'hono/client';

import type { AppType } from '@bespin/api/app';

// Base URL mesti ada trailing slash supaya hc cantum path dengan betul.
export const api = hc<AppType>(import.meta.env.VITE_API_URL ?? 'http://localhost:3000/');
