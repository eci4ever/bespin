import { hc } from 'hono/client';

import type { AppType } from '@bespin/api/app';

// Single origin: '/' (via vite proxy semasa dev, container yang sama semasa deploy).
// Multi-origin: set VITE_API_URL cth 'https://api.example.com/'.
export const api = hc<AppType>(import.meta.env.VITE_API_URL || '/');
