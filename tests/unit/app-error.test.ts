import { AppError } from '../../src/utils/app-error';

describe('AppError', () => {
  it('creates a bad request error', () => {
    const err = AppError.badRequest('Invalid input');
    expect(err.statusCode).toBe(400);
    expect(err.message).toBe('Invalid input');
    expect(err.isOperational).toBe(true);
  });

  it('creates a not found error', () => {
    const err = AppError.notFound();
    expect(err.statusCode).toBe(404);
  });

  it('creates an unauthorized error', () => {
    const err = AppError.unauthorized();
    expect(err.statusCode).toBe(401);
  });

  it('creates a forbidden error', () => {
    const err = AppError.forbidden();
    expect(err.statusCode).toBe(403);
  });

  it('creates a conflict error', () => {
    const err = AppError.conflict('Email exists');
    expect(err.statusCode).toBe(409);
    expect(err.message).toBe('Email exists');
  });

  it('includes validation errors', () => {
    const err = AppError.badRequest('Validation failed', { email: ['Invalid email'] });
    expect(err.errors).toEqual({ email: ['Invalid email'] });
  });
});
