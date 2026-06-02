import mongoose, { Document, Schema, Model, Types } from 'mongoose';
import { ExpenseStatus } from '../constants/status';

export interface IExpense {
  authId: Types.ObjectId;
  organizationAuthId: Types.ObjectId;
  createdBy: Types.ObjectId;
  caseId?: Types.ObjectId;
  amount: number;
  description?: string;
  uploadDoc: string[];
  status: ExpenseStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface IExpenseDocument extends IExpense, Document {}

const expenseSchema = new Schema<IExpenseDocument>(
  {
    authId: { type: Schema.Types.ObjectId, ref: 'auth', required: true, index: true },
    organizationAuthId: { type: Schema.Types.ObjectId, ref: 'auth', required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'auth' },
    caseId: { type: Schema.Types.ObjectId, ref: 'register_case' },
    amount: { type: Number, required: true, min: 0 },
    description: { type: String, default: '' },
    uploadDoc: { type: [String], default: [] },
    status: { type: Number, enum: Object.values(ExpenseStatus).filter(v => typeof v === 'number'), default: ExpenseStatus.PENDING },
  },
  { timestamps: true, collection: 'expense' },
);

export const ExpenseModel: Model<IExpenseDocument> = mongoose.model<IExpenseDocument>('expense', expenseSchema);
