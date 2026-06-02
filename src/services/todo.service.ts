import { TodoModel } from '../models/todo.model';
import { AppError } from '../utils/app-error';
import { JwtPayload } from '../utils/jwt';
import { UserRole } from '../constants/roles';
import { Types } from 'mongoose';

export async function getTodos(payload: JwtPayload, page: number, limit: number) {
  const filter = payload.role === UserRole.ORGANIZATION
    ? { organizationAuthId: payload.authId }
    : payload.role === UserRole.ADMIN ? {} : { authId: payload.authId };
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    TodoModel.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }).lean(),
    TodoModel.countDocuments(filter),
  ]);
  return { data, total };
}

export async function addTodo(payload: JwtPayload, body: Record<string, unknown>) {
  const orgAuthId = payload.role === UserRole.ORGANIZATION ? String(payload.authId) : String(payload.organizationAuthId);
  return TodoModel.create({
    authId: new Types.ObjectId(String(payload.authId)),
    organizationAuthId: new Types.ObjectId(orgAuthId),
    dateOfTodo: body.dateOfTodo ?? '',
    description: String(body.description),
    caseId: body.caseId ? new Types.ObjectId(String(body.caseId)) : undefined,
    caseTitle: body.caseTitle ?? '',
    isAssignedCase: !!body.caseId,
  });
}

export async function updateTodo(todoId: string, body: Record<string, unknown>) {
  const t = await TodoModel.findByIdAndUpdate(todoId, body, { new: true });
  if (!t) throw AppError.notFound('Todo not found');
  return t;
}

export async function changeTodoStatus(todoId: string, status: number) {
  const t = await TodoModel.findByIdAndUpdate(todoId, { status }, { new: true });
  if (!t) throw AppError.notFound('Todo not found');
  return t;
}

export async function deleteTodo(todoId: string) {
  const result = await TodoModel.findByIdAndDelete(todoId);
  if (!result) throw AppError.notFound('Todo not found');
}
