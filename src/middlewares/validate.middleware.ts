import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';

export function validate(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    if (result.success) {
      req.body = result.data.body ?? req.body;
      return next();
    }
    const errors = (result.error as ZodError).flatten().fieldErrors as Record<string, string[]>;
    _res.status(422).json({ status: false, message: 'Validation failed', errors });
  };
}

export function validateBody(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (result.success) {
      req.body = result.data;
      return next();
    }
    const errors = (result.error as ZodError).flatten().fieldErrors as Record<string, string[]>;
    res.status(422).json({ status: false, message: 'Validation failed', errors });
  };
}
