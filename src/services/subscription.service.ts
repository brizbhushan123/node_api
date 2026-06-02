import Stripe from 'stripe';
import { subscriptionRepository, subscriptionPlanRepository } from '../repositories/subscription.repository';
import { AppError } from '../utils/app-error';
import { env } from '../config/env';
import { JwtPayload } from '../utils/jwt';
import { UserRole } from '../constants/roles';
import { BuySubscriptionDto, CreatePlanDto } from '../validators/subscription.validator';
import { Types } from 'mongoose';

const stripe = env.STRIPE_SECRET_KEY ? new Stripe(env.STRIPE_SECRET_KEY) : null;

export async function getPlans() {
  return subscriptionPlanRepository.findActivePublicPlans();
}

export async function createPlan(dto: CreatePlanDto) {
  return subscriptionPlanRepository.create({
    ...dto,
    status: 1,
  });
}

export async function updatePlan(planId: string, dto: Partial<CreatePlanDto>) {
  const plan = await subscriptionPlanRepository.findById(planId);
  if (!plan) throw AppError.notFound('Plan not found');
  return subscriptionPlanRepository.updateById(planId, dto);
}

export async function updatePlanStatus(planId: string, status: number) {
  return subscriptionPlanRepository.updateById(planId, { status });
}

export async function buySubscription(payload: JwtPayload, dto: BuySubscriptionDto) {
  if (!stripe) throw AppError.internal('Payment service unavailable');

  const plan = await subscriptionPlanRepository.findById(dto.planId);
  if (!plan) throw AppError.notFound('Plan not found');

  const orgAuthId = payload.role === UserRole.ORGANIZATION ? String(payload.authId) : String(payload.organizationAuthId);
  const amount = plan.monthlyAmount;

  let stripeCustomerId: string | undefined;
  let transactionId: string | undefined;

  if (dto.tokenId) {
    const customer = await stripe.customers.create({ email: String(payload.authId) });
    stripeCustomerId = customer.id;

    const charge = await stripe.charges.create({
      amount: Math.round(amount * 100),
      currency: 'usd',
      source: dto.tokenId,
      customer: stripeCustomerId,
      description: `Subscription: ${plan.planName}`,
    });
    transactionId = charge.id;
  }

  const now = new Date();
  const endDate = new Date(now.getTime() + (dto.trialDays ? dto.trialDays : 30) * 24 * 60 * 60 * 1000);

  const subscription = await subscriptionRepository.create({
    authId: new Types.ObjectId(orgAuthId),
    planId: new Types.ObjectId(dto.planId),
    amount,
    transactionId,
    startDate: now,
    endDate,
    isPaid: !dto.trialDays,
    isTrail: !!dto.trialDays,
    trialDays: dto.trialDays,
    status: true,
    paymentMethod: dto.paymentMethod ?? 'Stripe',
    isLiveMode: env.NODE_ENV === 'production',
  });

  return { subscriptionId: String(subscription._id), endDate };
}

export async function cancelSubscription(subscriptionId: string): Promise<void> {
  const sub = await subscriptionRepository.findById(subscriptionId);
  if (!sub) throw AppError.notFound('Subscription not found');
  await subscriptionRepository.updateById(subscriptionId, {
    status: false,
    cancelDate: new Date(),
    isPreviousLog: true,
  });
}

export async function getSubscribers(page: number, limit: number) {
  return subscriptionRepository.paginate({ isPreviousLog: false }, page, limit);
}
