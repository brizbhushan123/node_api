import mongoose, { Document, Schema, Model, Types } from 'mongoose';

export interface ISubscription {
  authId: Types.ObjectId;
  parentAuthId?: Types.ObjectId;
  planId: Types.ObjectId;
  amount?: number;
  payerId?: string;
  subscriberId?: string;
  transactionId?: string;
  startDate?: Date;
  endDate?: Date;
  cancelDate?: Date;
  isPaid: boolean;
  isTrail: boolean;
  isLiveMode: boolean;
  isPreviousLog: boolean;
  isDeleted: boolean;
  status: boolean;
  paymentMethod: string;
  tokenId?: string;
  trialDays?: number;
  productId?: string;
  receipt?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ISubscriptionDocument extends ISubscription, Document {}

const subscriptionSchema = new Schema<ISubscriptionDocument>(
  {
    authId: { type: Schema.Types.ObjectId, ref: 'auth', required: true },
    parentAuthId: { type: Schema.Types.ObjectId, ref: 'auth' },
    planId: { type: Schema.Types.ObjectId, ref: 'subscription_plan', required: true },
    amount: { type: Number },
    payerId: { type: String },
    subscriberId: { type: String },
    transactionId: { type: String },
    startDate: { type: Date },
    endDate: { type: Date },
    cancelDate: { type: Date },
    isPaid: { type: Boolean, default: false },
    isTrail: { type: Boolean, default: false },
    isLiveMode: { type: Boolean, default: true },
    isPreviousLog: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },
    status: { type: Boolean, default: false },
    paymentMethod: { type: String, default: 'Stripe' },
    tokenId: { type: String },
    trialDays: { type: Number },
    productId: { type: String },
    receipt: { type: String },
  },
  { timestamps: true, collection: 'subscription' },
);

subscriptionSchema.index({ authId: 1, planId: 1, status: 1 });
subscriptionSchema.index({ authId: 1, endDate: 1 });

export const SubscriptionModel: Model<ISubscriptionDocument> = mongoose.model<ISubscriptionDocument>(
  'subscription',
  subscriptionSchema,
);
