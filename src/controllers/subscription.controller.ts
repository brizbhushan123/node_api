import { Request, Response, NextFunction } from 'express';
import * as subscriptionService from '../services/subscription.service';
import { successResponse, createdResponse, buildPaginationMeta, parsePaginationParams } from '../utils/response';

export async function getPlans(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await subscriptionService.getPlans();
    successResponse(res, data);
  } catch (err) { next(err); }
}

export async function createPlan(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await subscriptionService.createPlan(req.body);
    createdResponse(res, data, 'Plan created successfully');
  } catch (err) { next(err); }
}

export async function updatePlan(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await subscriptionService.updatePlan(req.params.planId, req.body);
    successResponse(res, data, 'Plan updated successfully');
  } catch (err) { next(err); }
}

export async function updatePlanStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await subscriptionService.updatePlanStatus(req.params.planId, req.body.status);
    successResponse(res, {}, 'Plan status updated');
  } catch (err) { next(err); }
}

export async function buySubscription(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await subscriptionService.buySubscription(req.payload!, req.body);
    createdResponse(res, data, 'Subscription purchased successfully');
  } catch (err) { next(err); }
}

export async function cancelSubscription(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await subscriptionService.cancelSubscription(req.body.subscriptionId);
    successResponse(res, {}, 'Subscription cancelled successfully');
  } catch (err) { next(err); }
}

export async function getSubscribers(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { page, limit } = parsePaginationParams(req.query as Record<string, unknown>);
    const { data, total } = await subscriptionService.getSubscribers(page, limit);
    successResponse(res, data, 'Subscribers fetched', 200, buildPaginationMeta(total, page, limit));
  } catch (err) { next(err); }
}
