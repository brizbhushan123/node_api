import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/app-error';
import { logger } from '../config/logger';
import { env } from '../config/env';

export function notFoundHandler(req: Request, _res: Response, next: NextFunction): void {
  next(new AppError(`Route ${req.method} ${req.originalUrl} not found`, 404));
}

export function globalErrorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void {
  logger.error(err.message, {
    err,
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    userId: req.payload?.authId,
  });

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      status: false,
      message: err.message,
      ...(err.errors && { errors: err.errors }),
    });
    return;
  }

  // Mongoose duplicate key error
  if ((err as NodeJS.ErrnoException).name === 'MongoServerError' && (err as { code?: number }).code === 11000) {
    const field = Object.keys((err as { keyValue?: Record<string, unknown> }).keyValue ?? {})[0];
    res.status(409).json({
      status: false,
      message: `${field ?? 'Field'} already exists`,
    });
    return;
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const errors = Object.fromEntries(
      Object.entries((err as { errors?: Record<string, { message: string }> }).errors ?? {}).map(([k, v]) => [k, [v.message]]),
    );
    res.status(422).json({ status: false, message: 'Validation failed', errors });
    return;
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    res.status(401).json({ status: false, message: 'Invalid token' });
    return;
  }
  if (err.name === 'TokenExpiredError') {
    res.status(401).json({ status: false, message: 'Token expired' });
    return;
  }

  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;
  res.status(statusCode).json({
    status: false,
    message: env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
  });
}
