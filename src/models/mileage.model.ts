import mongoose, { Document, Schema, Model, Types } from 'mongoose';
import { MileageStatus } from '../constants/status';

export interface IMileage {
  authId: Types.ObjectId;
  organizationAuthId: Types.ObjectId;
  createdBy: Types.ObjectId;
  caseId?: Types.ObjectId;
  caseTitle?: string;
  tripDate?: string;
  tripStartDate?: string;
  tripEndDate?: string;
  fromAddress?: string;
  toAddress?: string;
  milesDrivenMiles?: number;
  standardMileageRate?: number;
  parkingCharge?: number;
  tollCharge?: number;
  totalExpense?: number;
  mileageType?: string;
  mergeTripIds: Types.ObjectId[];
  isAssignedCase: boolean;
  isMerge: boolean;
  flowType?: string;
  status: MileageStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface IMileageDocument extends IMileage, Document {}

const mileageSchema = new Schema<IMileageDocument>(
  {
    authId: { type: Schema.Types.ObjectId, ref: 'auth', required: true, index: true },
    organizationAuthId: { type: Schema.Types.ObjectId, ref: 'auth', required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'auth' },
    caseId: { type: Schema.Types.ObjectId, ref: 'register_case' },
    caseTitle: { type: String, default: '' },
    tripDate: { type: String, default: '' },
    tripStartDate: { type: String, default: '' },
    tripEndDate: { type: String, default: '' },
    fromAddress: { type: String, default: '' },
    toAddress: { type: String, default: '' },
    milesDrivenMiles: { type: Number, default: 0 },
    standardMileageRate: { type: Number, default: 0 },
    parkingCharge: { type: Number, default: 0 },
    tollCharge: { type: Number, default: 0 },
    totalExpense: { type: Number, default: 0 },
    mileageType: { type: String, default: '' },
    mergeTripIds: { type: [Schema.Types.ObjectId], default: [] },
    isAssignedCase: { type: Boolean, default: false },
    isMerge: { type: Boolean, default: false },
    flowType: { type: String, default: '' },
    status: { type: Number, enum: Object.values(MileageStatus).filter(v => typeof v === 'number'), default: MileageStatus.PENDING },
  },
  { timestamps: true, collection: 'mileage' },
);

export const MileageModel: Model<IMileageDocument> = mongoose.model<IMileageDocument>('mileage', mileageSchema);
