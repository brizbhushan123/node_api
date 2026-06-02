import { RegisterCaseModel } from '../models/register-case.model';
import { ProfileModel } from '../models/profile.model';
import { ExpenseModel } from '../models/expense.model';
import { MileageModel } from '../models/mileage.model';
import { TodoModel } from '../models/todo.model';
import { JwtPayload } from '../utils/jwt';
import { UserRole } from '../constants/roles';
import { CaseStatus } from '../constants/status';

export async function getUserStats(payload: JwtPayload) {
  const authFilter = payload.role === UserRole.ORGANIZATION
    ? { organizationAuthId: payload.authId }
    : payload.role === UserRole.ADMIN
      ? {}
      : { $or: [{ authId: payload.authId }, { assignUserId: payload.authId }] };

  const [totalCases, newCases, pendingCases, completedCases, totalExpenses, totalMileage, totalTodos] = await Promise.all([
    RegisterCaseModel.countDocuments(authFilter),
    RegisterCaseModel.countDocuments({ ...authFilter, status: CaseStatus.NEW }),
    RegisterCaseModel.countDocuments({ ...authFilter, status: CaseStatus.PENDING }),
    RegisterCaseModel.countDocuments({ ...authFilter, status: CaseStatus.COMPLETED }),
    ExpenseModel.countDocuments({ authId: payload.authId }),
    MileageModel.countDocuments({ authId: payload.authId }),
    TodoModel.countDocuments({ authId: payload.authId }),
  ]);

  return {
    totalCases,
    newCases,
    pendingCases,
    completedCases,
    totalExpenses,
    totalMileage,
    totalTodos,
  };
}

export async function getAdminStats() {
  const [totalOrganizations, totalEmployees, totalCases, activeCases] = await Promise.all([
    ProfileModel.countDocuments({ role: UserRole.ORGANIZATION }),
    ProfileModel.countDocuments({ role: { $in: [UserRole.EMPLOYEE, UserRole.COMPANY_USER] } }),
    RegisterCaseModel.countDocuments(),
    RegisterCaseModel.countDocuments({ status: CaseStatus.NEW }),
  ]);

  return { totalOrganizations, totalEmployees, totalCases, activeCases };
}

export async function getCaseStats(payload: JwtPayload) {
  const filter = payload.role === UserRole.ADMIN ? {} : { organizationAuthId: payload.authId };

  const byStatus = await RegisterCaseModel.aggregate([
    { $match: filter },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  return byStatus.reduce((acc, s) => ({ ...acc, [s._id]: s.count }), {
    [CaseStatus.NEW]: 0,
    [CaseStatus.PENDING]: 0,
    [CaseStatus.COMPLETED]: 0,
    [CaseStatus.WITHDRAWN]: 0,
  });
}
