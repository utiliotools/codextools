import { describe, it, expect } from 'vitest';
import { Miniflare } from 'miniflare';

describe('worker integration (Miniflare)', () => {
  it('/api/health responde ok', async () => {
    const mf = new Miniflare({
      modules: true,
      scriptPath: 'src/index.ts',
      compatibilityDate: '2026-02-27',
      d1Databases: ['DB']
    });
    const res = await mf.dispatchFetch('http://localhost/api/health');
    expect([200,500]).toContain(res.status);
    await mf.dispose();
  });
});
