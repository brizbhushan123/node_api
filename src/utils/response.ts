import { Response } from 'express';

export interface ApiResponse<T = unknown> {
  status: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
  meta?: PaginationMeta;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export function successResponse<T>(res: Response, data: T, message = 'Success', statusCode = 200, meta?: PaginationMeta): Response {
  const body: ApiResponse<T> = { status: true, message, data };
  if (meta) body.meta = meta;
  return res.status(statusCode).json(body);
}

export function createdResponse<T>(res: Response, data: T, message = 'Created successfully'): Response {
  return successResponse(res, data, message, 201);
}

export function errorResponse(res: Response, message: string, statusCode = 400, errors?: Record<string, string[]>): Response {
  const body: ApiResponse = { status: false, message };
  if (errors) body.errors = errors;
  return res.status(statusCode).json(body);
}

export function buildPaginationMeta(total: number, page: number, limit: number): PaginationMeta {
  const totalPages = Math.ceil(total / limit);
  return {
    page,
    limit,
    total,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
}

export function parsePaginationParams(query: Record<string, unknown>): { page: number; limit: number; skip: number } {
  const page = Math.max(1, parseInt(String(query.page ?? '1'), 10));
  const limit = Math.min(100, Math.max(1, parseInt(String(query.limit ?? '20'), 10)));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}
