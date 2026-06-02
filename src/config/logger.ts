import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import path from 'path';
import { env } from './env';

const { combine, timestamp, errors, json, colorize, printf } = winston.format;

const devFormat = printf(({ level, message, timestamp: ts, stack, ...meta }) => {
  let msg = `${ts} [${level}] ${message}`;
  if (Object.keys(meta).length) msg += ` ${JSON.stringify(meta)}`;
  if (stack) msg += `\n${stack}`;
  return msg;
});

const transports: winston.transport[] = [
  new DailyRotateFile({
    dirname: path.resolve(env.LOG_DIR),
    filename: 'app-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    maxSize: '20m',
    maxFiles: '30d',
    level: 'info',
    format: combine(timestamp(), errors({ stack: true }), json()),
  }),
  new DailyRotateFile({
    dirname: path.resolve(env.LOG_DIR),
    filename: 'error-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    maxSize: '20m',
    maxFiles: '30d',
    level: 'error',
    format: combine(timestamp(), errors({ stack: true }), json()),
  }),
];

if (env.NODE_ENV !== 'production') {
  transports.push(
    new winston.transports.Console({
      format: combine(colorize(), timestamp({ format: 'HH:mm:ss' }), errors({ stack: true }), devFormat),
    }),
  );
}

export const logger = winston.createLogger({
  level: env.LOG_LEVEL,
  defaultMeta: { service: '2iagency-2026' },
  transports,
  exitOnError: false,
});

export const httpLogger = {
  write: (message: string) => logger.http(message.trim()),
};
