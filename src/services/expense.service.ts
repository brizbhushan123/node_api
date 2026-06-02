import { ExpenseModel } from '../models/expense.model';
import { AppError } from '../utils/app-error';
import { JwtPayload } from '../utils/jwt';
import { UserRole } from '../constants/roles';
import { Types } from 'mongoose';

export async function getExpenses(payload: JwtPayload, page: number, limit: number) {
  const filter = payload.role === UserRole.ORGANIZATION
    ? { organizationAuthId: payload.authId }
    : payload.role === UserRole.ADMIN
      ? {}
      : { authId: payload.authId };

  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    ExpenseModel.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }).lean(),
    ExpenseModel.countDocuments(filter),
  ]);
  return { data, total };
}

export async function addExpense(payload: JwtPayload, body: Record<string, unknown>, files: Express.Multer.File[]) {
  const uploadDocs = files.map((f) => f.filename);
  const orgAuthId = payload.role === UserRole.ORGANIZATION ? String(payload.authId) : String(payload.organizationAuthId);

  return ExpenseModel.create({
    authId: new Types.ObjectId(String(payload.authId)),
    organizationAuthId: new Types.ObjectId(orgAuthId),
    createdBy: new Types.ObjectId(String(payload.authId)),
    caseId: body.caseId ? new Types.ObjectId(String(body.caseId)) : undefined,
    amount: Number(body.amount),
    description: String(body.description ?? ''),
    uploadDoc: uploadDocs,
  });
}

export async function changeExpenseStatus(expenseId: string, status: number) {
  const expense = await ExpenseModel.findByIdAndUpdate(expenseId, { status }, { new: true });
  if (!expense) throw AppError.notFound('Expense not found');
  return expense;
}

export async function deleteExpense(expenseId: string) {
  const result = await ExpenseModel.findByIdAndDelete(expenseId);
  if (!result) throw AppError.notFound('Expense not found');
}
