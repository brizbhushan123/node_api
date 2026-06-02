import '../setup';
import request from 'supertest';
import { createApp } from '../../src/app';

const app = createApp();
const BASE = '/api/v1/auth';

describe('Auth API', () => {
  describe('POST /sign-in', () => {
    it('should return 422 for missing fields', async () => {
      const res = await request(app).post(`${BASE}/sign-in`).send({});
      expect(res.status).toBe(422);
      expect(res.body.status).toBe(false);
      expect(res.body.errors).toBeDefined();
    });

    it('should return 422 for invalid email', async () => {
      const res = await request(app).post(`${BASE}/sign-in`).send({ email: 'not-an-email', password: 'password' });
      expect(res.status).toBe(422);
    });
  });

  describe('POST /forgot-password', () => {
    it('should return 422 for missing email', async () => {
      const res = await request(app).post(`${BASE}/forgot-password`).send({});
      expect(res.status).toBe(422);
    });
  });

  describe('POST /verify-otp', () => {
    it('should return 422 for invalid OTP length', async () => {
      const res = await request(app).post(`${BASE}/verify-otp`).send({ email: 'test@test.com', otp: '123' });
      expect(res.status).toBe(422);
    });
  });

  describe('GET /verify-email/:token', () => {
    it('should return error for invalid token', async () => {
      const res = await request(app).get(`${BASE}/verify-email/invalidtoken`);
      expect(res.status).toBe(400);
      expect(res.body.status).toBe(false);
    });
  });
});
