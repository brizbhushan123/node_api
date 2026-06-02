import { Request, Response, NextFunction } from 'express';
import * as mileageService from '../services/mileage.service';
import { successResponse, createdResponse, buildPaginationMeta, parsePaginationParams } from '../utils/response';

export async function getMileages(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { page, limit } = parsePaginationParams(req.query as Record<string, unknown>);
    const { data, total } = await mileageService.getMileages(req.payload!, page, limit);
    successResponse(res, data, 'Mileage records fetched', 200, buildPaginationMeta(total, page, limit));
  } catch (err) { next(err); }
}

export async function addMileage(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await mileageService.addMileage(req.payload!, req.body);
    createdResponse(res, data, 'Mileage record added');
  } catch (err) { next(err); }
}

export async function updateMileage(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await mileageService.updateMileage(req.body.mileageId, req.body);
    successResponse(res, data, 'Mileage updated');
  } catch (err) { next(err); }
}

export async function changeMileageStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await mileageService.changeMileageStatus(req.body.mileageId, req.body.status);
    successResponse(res, data, 'Mileage status updated');
  } catch (err) { next(err); }
}

export async function deleteMileage(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await mileageService.deleteMileage(req.body.mileageId);
    successResponse(res, {}, 'Mileage record deleted');
  } catch (err) { next(err); }
}
