import '../setup';
import request from 'supertest';
import { createApp } from '../../src/app';

const app = createApp();

describe('Health Check', () => {
  it('GET /ping returns 200 with pong', async () => {
    const res = await request(app).get('/ping');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe(true);
    expect(res.body.message).toBe('pong');
    expect(res.body.timestamp).toBeDefined();
  });

  it('returns 404 for unknown route', async () => {
    const res = await request(app).get('/unknown-route-xyz');
    expect(res.status).toBe(404);
    expect(res.body.status).toBe(false);
  });
});
