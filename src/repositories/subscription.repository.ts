import { SubscriptionModel, ISubscriptionDocument } from '../models/subscription.model';
import { SubscriptionPlanModel, ISubscriptionPlanDocument } from '../models/subscription-plan.model';
import { BaseRepository } from './base.repository';

export class SubscriptionRepository extends BaseRepository<ISubscriptionDocument> {
  constructor() {
    super(SubscriptionModel);
  }

  async getActivePlans(authId: string): Promise<ISubscriptionDocument[]> {
    const now = new Date();
    return SubscriptionModel.find({
      authId,
      status: true,
      isPaid: true,
      startDate: { $lte: now },
      endDate: { $gte: now },
      isDeleted: false,
    }).lean<ISubscriptionDocument[]>();
  }
}

export class SubscriptionPlanRepository extends BaseRepository<ISubscriptionPlanDocument> {
  constructor() {
    super(SubscriptionPlanModel);
  }

  async findActivePublicPlans(): Promise<ISubscriptionPlanDocument[]> {
    return SubscriptionPlanModel.find({ status: 1, isCustom: false }).lean<ISubscriptionPlanDocument[]>();
  }
}

export const subscriptionRepository = new SubscriptionRepository();
export const subscriptionPlanRepository = new SubscriptionPlanRepository();
