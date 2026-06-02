import mongoose, { Document, Schema, Model, Types } from 'mongoose';
import { UserRole } from '../constants/roles';
import { AccountStatus } from '../constants/status';

export interface IAuth {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  token: string;
  otp: string;
  parentAuthId?: Types.ObjectId;
  planId?: Types.ObjectId;
  planVariationId?: Types.ObjectId;
  isAccountVerified: boolean;
  isProfileCompleted: boolean;
  status: AccountStatus;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAuthDocument extends IAuth, Document {}

const authSchema = new Schema<IAuthDocument>(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, default: '', trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    password: { type: String, required: true },
    token: { type: String, default: '' },
    otp: { type: String, default: '' },
    parentAuthId: { type: Schema.Types.ObjectId, ref: 'auth' },
    planId: { type: Schema.Types.ObjectId, ref: 'subscription_plan' },
    planVariationId: { type: Schema.Types.ObjectId },
    isAccountVerified: { type: Boolean, default: false },
    isProfileCompleted: { type: Boolean, default: false },
    status: { type: Number, enum: Object.values(AccountStatus).filter(v => typeof v === 'number'), default: AccountStatus.PENDING },
    role: { type: String, enum: Object.values(UserRole), required: true },
  },
  { timestamps: true, collection: 'auth' },
);

authSchema.index({ token: 1 });

export const AuthModel: Model<IAuthDocument> = mongoose.model<IAuthDocument>('auth', authSchema);
