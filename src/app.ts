import express, { Application, Request, Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import morgan from 'morgan';
import mongoSanitize from 'express-mongo-sanitize';
import swaggerUi from 'swagger-ui-express';

import { env } from './config/env';
import { passport } from './config/passport';
import { swaggerSpec } from './config/swagger';
import { globalRateLimit } from './middlewares/rate-limit.middleware';
import { notFoundHandler, globalErrorHandler } from './middlewares/error.middleware';
import { auditLog } from './middlewares/audit.middleware';
import { httpLogger } from './config/logger';
import { v1Router } from './routes/v1/index';

export function createApp(): Application {
  const app = express();

  // ── Security headers ──────────────────────────────────────────────────
  app.use(helmet());
  app.set('trust proxy', 1);

  // ── CORS ─────────────────────────────────────────────────────────────
  app.use(
    cors({
      origin: [env.WEB_URL, 'http://localhost:3000', 'http://localhost:4200', 'http://localhost:5173', 'http://localhost:5174'],
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    }),
  );

  // ── Compression ──────────────────────────────────────────────────────
  app.use(compression());

  // ── HTTP Logging ─────────────────────────────────────────────────────
  if (env.NODE_ENV !== 'test') {
    app.use(morgan('combined', { stream: httpLogger }));
  }

  // ── Body parsing ─────────────────────────────────────────────────────
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // ── Input sanitization ───────────────────────────────────────────────
  app.use(mongoSanitize());

  // ── Passport ─────────────────────────────────────────────────────────
  app.use(passport.initialize());

  // ── Global rate limit ────────────────────────────────────────────────
  app.use(globalRateLimit);

  // ── Audit logging ────────────────────────────────────────────────────
  app.use(auditLog);

  // ── Static files ─────────────────────────────────────────────────────
  app.use('/uploads', express.static('uploads'));

  // ── Health check ─────────────────────────────────────────────────────
  app.get('/ping', (_req: Request, res: Response) => {
    res.json({ status: true, message: 'pong', timestamp: new Date().toISOString(), env: env.NODE_ENV });
  });

  // ── API Documentation ────────────────────────────────────────────────
  if (env.NODE_ENV !== 'production') {
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { explorer: true }));
  }

  // ── API Routes ───────────────────────────────────────────────────────
  app.use(`/api/${env.API_VERSION}`, v1Router);

  // ── Error handlers ───────────────────────────────────────────────────
  app.use(notFoundHandler);
  app.use(globalErrorHandler);

  return app;
}
