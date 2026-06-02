import mongoose, { Document, Schema, Model, Types } from 'mongoose';
import { TodoStatus } from '../constants/status';

export interface ITodo {
  authId: Types.ObjectId;
  organizationAuthId: Types.ObjectId;
  dateOfTodo?: string;
  description: string;
  caseId?: Types.ObjectId;
  caseTitle?: string;
  isAssignedCase: boolean;
  status: TodoStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITodoDocument extends ITodo, Document {}

const todoSchema = new Schema<ITodoDocument>(
  {
    authId: { type: Schema.Types.ObjectId, ref: 'auth', required: true, index: true },
    organizationAuthId: { type: Schema.Types.ObjectId, ref: 'auth', required: true },
    dateOfTodo: { type: String, default: '' },
    description: { type: String, required: true },
    caseId: { type: Schema.Types.ObjectId, ref: 'register_case' },
    caseTitle: { type: String, default: '' },
    isAssignedCase: { type: Boolean, default: false },
    status: { type: Number, enum: Object.values(TodoStatus).filter(v => typeof v === 'number'), default: TodoStatus.PENDING },
  },
  { timestamps: true, collection: 'todo' },
);

export const TodoModel: Model<ITodoDocument> = mongoose.model<ITodoDocument>('todo', todoSchema);
