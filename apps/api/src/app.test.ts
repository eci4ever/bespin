import { describe, expect, it } from 'bun:test';

import app from './app';

describe('GET /api/health', () => {
  it('returns 200 dengan payload ok', async () => {
    const res = await app.request('/api/health');
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });
});

describe('POST /api/todos (validasi, bebas DB)', () => {
  const postJson = (body: unknown) =>
    app.request('/api/todos', {
      method: 'POST',
      headers: new Headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(body),
    });

  it('tolak title kosong dengan 400', async () => {
    const res = await postJson({ title: '' });
    expect(res.status).toBe(400);
  });

  it('tolak body bukan-JSON dengan 400', async () => {
    const res = await app.request('/api/todos', {
      method: 'POST',
      headers: new Headers({ 'Content-Type': 'application/json' }),
      body: 'bukan json',
    });
    expect(res.status).toBe(400);
  });

  it('tolak medan tambahan tak dikenali dengan 400', async () => {
    const res = await postJson({ title: 'ok', extra: true });
    expect(res.status).toBe(400);
  });
});
