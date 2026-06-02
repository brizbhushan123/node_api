import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(8082),
  API_VERSION: z.string().default('v1'),
  API_URL: z.string().default('http://localhost:8082/'),
  WEB_URL: z.string().default('https://admin.incursus.co/'),
  SITE_NAME: z.string().default('Incursus'),

  MONGODB_URI: z.string().min(1, 'MONGODB_URI is required'),

  ACCESS_TOKEN_SECRET: z.string().min(32, 'ACCESS_TOKEN_SECRET must be at least 32 chars'),
  REFRESH_TOKEN_SECRET: z.string().min(32, 'REFRESH_TOKEN_SECRET must be at least 32 chars'),
  ACCESS_TOKEN_EXPIRES_IN: z.string().default('7d'),
  REFRESH_TOKEN_EXPIRES_IN: z.string().default('365d'),
  BEARER_TOKEN: z.string().min(1, 'BEARER_TOKEN is required'),

  MAILER_FROM_EMAIL: z.string().email().default('support@incursus.co'),
  MAILER_FROM_NAME: z.string().default('Incursus Support'),
  MAILER_HOST: z.string().default('smtp.gmail.com'),
  MAILER_PORT: z.coerce.number().default(587),
  MAILER_SECURE: z.string().transform(v => v === 'true').default('false'),
  MAILER_USER: z.string().default(''),
  MAILER_PASS: z.string().default(''),
  DEFAULT_SITE_EMAIL: z.string().default('support@incursus.co'),

  STRIPE_SECRET_KEY: z.string().default(''),
  STRIPE_WEBHOOK_SECRET: z.string().default(''),

  FIREBASE_PROJECT_ID: z.string().default(''),
  FIREBASE_CLIENT_EMAIL: z.string().default(''),
  FIREBASE_PRIVATE_KEY: z.string().default(''),

  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(900000),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().default(100),
  AUTH_RATE_LIMIT_MAX: z.coerce.number().default(10),

  EMPLOYEE_ACCESS_LIMIT: z.coerce.number().default(5),
  STORE_ACCESS_LIMIT: z.coerce.number().default(5),

  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug', 'verbose']).default('info'),
  LOG_DIR: z.string().default('./logs'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Invalid environment variables:');
  console.error(parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsed.data;
export type Env = typeof env;
