import { Request, Response, NextFunction } from 'express';
import * as dashboardService from '../services/dashboard.service';
import { successResponse } from '../utils/response';

export async function getUserStats(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await dashboardService.getUserStats(req.payload!);
    successResponse(res, data);
  } catch (err) { next(err); }
}

export async function getAdminStats(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await dashboardService.getAdminStats();
    successResponse(res, data);
  } catch (err) { next(err); }
}

export async function getCaseStats(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await dashboardService.getCaseStats(req.payload!);
    successResponse(res, data);
  } catch (err) { next(err); }
}
