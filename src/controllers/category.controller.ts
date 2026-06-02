import { Request, Response, NextFunction } from 'express';
import * as categoryService from '../services/category.service';
import { successResponse, createdResponse } from '../utils/response';

export async function getCategories(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await categoryService.getCategories();
    successResponse(res, data);
  } catch (err) { next(err); }
}

export async function createCategory(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const imageName = req.file?.filename;
    const data = await categoryService.createCategory(req.body.name, req.body.remark, imageName);
    createdResponse(res, data, 'Category created');
  } catch (err) { next(err); }
}

export async function updateCategory(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await categoryService.updateCategory(req.body.categoryId ?? req.params.id, req.body);
    successResponse(res, data, 'Category updated');
  } catch (err) { next(err); }
}

export async function deleteCategory(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await categoryService.deleteCategory(req.params.categoryId);
    successResponse(res, {}, 'Category deleted');
  } catch (err) { next(err); }
}

export async function getThreatTypes(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await categoryService.getThreatTypes();
    successResponse(res, data);
  } catch (err) { next(err); }
}

export async function createThreatType(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await categoryService.createThreatType(req.body.name, req.body.remark);
    createdResponse(res, data, 'Threat type created');
  } catch (err) { next(err); }
}

export async function updateThreatType(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await categoryService.updateThreatType(req.body.threatId ?? req.params.id, req.body);
    successResponse(res, data, 'Threat type updated');
  } catch (err) { next(err); }
}

export async function deleteThreatType(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await categoryService.deleteThreatType(req.params.threatId);
    successResponse(res, {}, 'Threat type deleted');
  } catch (err) { next(err); }
}
