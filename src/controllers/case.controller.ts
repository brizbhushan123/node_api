import { Request, Response, NextFunction } from 'express';
import * as caseService from '../services/case.service';
import { successResponse, createdResponse, buildPaginationMeta, parsePaginationParams } from '../utils/response';
import { Messages } from '../constants/messages';

export async function getCases(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { page, limit } = parsePaginationParams(req.query as Record<string, unknown>);
    const { data, total } = await caseService.getCaseList(req.payload!, req.query as Record<string, string>, page, limit);
    successResponse(res, data, Messages.CASE_FETCHED, 200, buildPaginationMeta(total, page, limit));
  } catch (err) { next(err); }
}

export async function createCase(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await caseService.createCase(req.payload!, req.body);
    createdResponse(res, data, Messages.CASE_CREATED);
  } catch (err) { next(err); }
}

export async function addCaseNotes(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await caseService.addCaseNotes(req.payload!, req.body, req.files as Express.Multer.File[]);
    successResponse(res, {}, 'Case notes added successfully');
  } catch (err) { next(err); }
}

export async function withdrawCase(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await caseService.withdrawCase(req.body.caseId, req.body.withdrawRemark ?? '');
    successResponse(res, {}, Messages.CASE_WITHDRAWN);
  } catch (err) { next(err); }
}

export async function moveToDraft(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await caseService.moveToDraft(req.body.caseId);
    successResponse(res, {}, Messages.CASE_DRAFT);
  } catch (err) { next(err); }
}

export async function assignCompanyUser(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await caseService.assignCompanyUser(req.body.caseId, req.body.assignUserId);
    successResponse(res, {}, 'Case assigned successfully');
  } catch (err) { next(err); }
}

export async function addInstigator(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await caseService.addInstigator(req.body.caseId, req.body, req.files as Express.Multer.File[]);
    createdResponse(res, data, 'Instigator added successfully');
  } catch (err) { next(err); }
}

export async function addVictim(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await caseService.addVictim(req.body.caseId, req.body, req.files as Express.Multer.File[]);
    createdResponse(res, data, 'Victim added successfully');
  } catch (err) { next(err); }
}
