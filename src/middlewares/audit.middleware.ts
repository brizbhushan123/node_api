import { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger';

export function auditLog(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info({
      type: 'audit',
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      duration,
      userId: req.payload?.authId ?? 'anonymous',
      ip: req.ip,
      userAgent: req.get('user-agent'),
    });
  });
  next();
}
