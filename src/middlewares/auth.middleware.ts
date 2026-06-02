import { Request, Response, NextFunction } from 'express';
import passport from 'passport';
import { AppError } from '../utils/app-error';
import { UserRole } from '../constants/roles';
import { JwtPayload } from '../utils/jwt';
import { env } from '../config/env';
import { SubscriptionModel } from '../models/subscription.model';
import { SubscriptionPlanModel } from '../models/subscription-plan.model';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      payload?: JwtPayload;
      activePlan?: boolean;
      currentPlan?: unknown[];
      isAccessThreatModule?: boolean;
      totalCompanyUser?: number;
      totalEmployeeUser?: number;
    }
  }
}

export function authenticate(req: Request, res: Response, next: NextFunction): void {
  const auth = req.headers.authorization;
  if (!auth || auth.toLowerCase().trim() === 'jwt') {
    req.payload = { authId: '', role: UserRole.USER };
    return next();
  }
  passport.authenticate('access-token', { session: false, assignProperty: 'payload' })(req, res, next);
}

export function requireAuth(req: Request, _res: Response, next: NextFunction): void {
  passport.authenticate('access-token', { session: false, assignProperty: 'payload' }, (err: unknown, payload: JwtPayload | false) => {
    if (err) return next(err);
    if (!payload) return next(AppError.unauthorized());
    req.payload = payload;
    next();
  })(req, _res, next);
}

export function requireBearerToken(req: Request, _res: Response, next: NextFunction): void {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token || token !== env.BEARER_TOKEN) return next(AppError.unauthorized());
  next();
}

export function requireRole(...roles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.payload?.role || !roles.includes(req.payload.role as UserRole)) {
      return next(AppError.forbidden('You do not have access to this module'));
    }
    next();
  };
}

export const isAdmin = requireRole(UserRole.ADMIN);
export const isOrganization = requireRole(UserRole.ORGANIZATION);
export const isOrgOrEmployee = requireRole(UserRole.ADMIN, UserRole.ORGANIZATION, UserRole.COMPANY_USER, UserRole.EMPLOYEE);

export async function checkActiveSubscription(req: Request, _res: Response, next: NextFunction): Promise<void> {
  if (!req.payload) return next(AppError.unauthorized());
  if (req.payload.role === UserRole.ADMIN) return next();

  const orgAuthId = req.payload.role === UserRole.ORGANIZATION
    ? req.payload.authId
    : req.payload.organizationAuthId;

  try {
    const now = new Date();
    const activeSubs = await SubscriptionModel.find({
      authId: orgAuthId,
      status: true,
      isPaid: true,
      startDate: { $lte: now },
      endDate: { $gte: now },
      isDeleted: false,
    }).lean();

    if (!activeSubs.length) {
      return next(AppError.forbidden('No active subscription plan'));
    }

    const planIds = activeSubs.map((s) => s.planId);
    const plans = await SubscriptionPlanModel.find({ _id: { $in: planIds } }).lean();

    req.activePlan = true;
    req.currentPlan = plans;
    req.isAccessThreatModule = plans.some((p) => p.isAccessThreatModule);
    req.totalCompanyUser = plans.reduce((sum, p) => sum + (p.numberOfCompanyUsers || 0), 0);
    req.totalEmployeeUser = plans.reduce((sum, p) => sum + (p.numberOfEmployeeUsers || 0), 0);

    next();
  } catch (err) {
    next(err);
  }
}
