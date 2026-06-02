import mongoose, { Document, Schema, Model, Types } from 'mongoose';

export interface ISubscriptionPlan {
  authId?: Types.ObjectId;
  planName: string;
  monthlyAmount: number;
  yearlyAmount?: number;
  perUserAmount?: number;
  numberOfCompanyUsers: number;
  numberOfEmployeeUsers: number;
  monthlyPlanInfo?: Record<string, unknown>;
  yearlyPlanInfo?: Record<string, unknown>;
  isAccessCaseModule: boolean;
  isAccessThreatModule: boolean;
  isOrganizationPlan: boolean;
  isCustom: boolean;
  isTrail: boolean;
  trailDays?: number;
  customOrganizationAuthId?: Types.ObjectId;
  productId?: string;
  status: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ISubscriptionPlanDocument extends ISubscriptionPlan, Document {}

const subscriptionPlanSchema = new Schema<ISubscriptionPlanDocument>(
  {
    authId: { type: Schema.Types.ObjectId, ref: 'auth' },
    planName: { type: String, required: true, trim: true },
    monthlyAmount: { type: Number, required: true },
    yearlyAmount: { type: Number },
    perUserAmount: { type: Number },
    numberOfCompanyUsers: { type: Number, default: 0 },
    numberOfEmployeeUsers: { type: Number, default: 0 },
    monthlyPlanInfo: { type: Schema.Types.Mixed },
    yearlyPlanInfo: { type: Schema.Types.Mixed },
    isAccessCaseModule: { type: Boolean, default: true },
    isAccessThreatModule: { type: Boolean, default: false },
    isOrganizationPlan: { type: Boolean, default: false },
    isCustom: { type: Boolean, default: false },
    isTrail: { type: Boolean, default: false },
    trailDays: { type: Number },
    customOrganizationAuthId: { type: Schema.Types.ObjectId, ref: 'auth' },
    productId: { type: String },
    status: { type: Number, default: 0 },
  },
  { timestamps: true, collection: 'subscription_plan' },
);

export const SubscriptionPlanModel: Model<ISubscriptionPlanDocument> =
  mongoose.model<ISubscriptionPlanDocument>('subscription_plan', subscriptionPlanSchema);
