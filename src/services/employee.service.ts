import bcrypt from 'bcryptjs';
import { authRepository } from '../repositories/auth.repository';
import { profileRepository } from '../repositories/profile.repository';
import { AppError } from '../utils/app-error';
import { UserRole } from '../constants/roles';
import { AccountStatus } from '../constants/status';
import { JwtPayload } from '../utils/jwt';
import { generateToken } from '../utils/otp';
import { FilterQuery } from 'mongoose';
import { IProfileDocument } from '../models/profile.model';

export async function getEmployees(payload: JwtPayload, query: Record<string, string>, page: number, limit: number) {
  const filter: FilterQuery<IProfileDocument> = {};

  if (payload.role === UserRole.ADMIN) {
    filter.role = { $in: [UserRole.ORGANIZATION, UserRole.EMPLOYEE, UserRole.COMPANY_USER] };
    if (query.organizationAuthId) filter.parentAuthId = query.organizationAuthId;
  } else if (payload.role === UserRole.ORGANIZATION) {
    filter.parentAuthId = payload.authId;
  }

  if (query.role) filter.role = query.role as UserRole;
  if (query.status) filter.status = parseInt(query.status, 10);
  if (query.keyword) {
    filter.$or = [
      { firstName: { $regex: query.keyword, $options: 'i' } },
      { lastName: { $regex: query.keyword, $options: 'i' } },
      { email: { $regex: query.keyword, $options: 'i' } },
    ];
  }

  return profileRepository.paginate(filter, page, limit, { createdAt: -1 });
}

export async function addEmployee(payload: JwtPayload, body: Record<string, unknown>) {
  const orgAuthId = payload.role === UserRole.ADMIN
    ? String(body.organizationAuthId ?? '')
    : String(payload.authId);

  const email = String(body.email ?? '').toLowerCase();
  const existing = await authRepository.findByEmail(email);
  if (existing) throw AppError.conflict('Email address already exists');

  const password = String(body.password ?? 'Welcome@123');
  const hashedPassword = await bcrypt.hash(password, 12);
  const token = generateToken();

  const auth = await authRepository.create({
    firstName: String(body.firstName ?? ''),
    lastName: String(body.lastName ?? ''),
    email,
    password: hashedPassword,
    token,
    parentAuthId: orgAuthId as unknown as undefined,
    isAccountVerified: true,
    status: AccountStatus.ACTIVE,
    role: (body.role as UserRole) ?? UserRole.EMPLOYEE,
  });

  const profile = await profileRepository.create({
    authId: auth._id,
    firstName: String(body.firstName ?? ''),
    lastName: String(body.lastName ?? ''),
    email,
    parentAuthId: orgAuthId as unknown as undefined,
    phoneNumber: String(body.phoneNumber ?? ''),
    role: (body.role as UserRole) ?? UserRole.EMPLOYEE,
    status: AccountStatus.ACTIVE,
  });

  return { employeeId: String(auth._id), profileId: String(profile._id) };
}

export async function updateEmployee(employeeAuthId: string, body: Record<string, unknown>) {
  const profile = await profileRepository.findByAuthId(employeeAuthId);
  if (!profile) throw AppError.notFound('Employee not found');
  await profileRepository.updateOne({ authId: employeeAuthId }, body);
}

export async function updateEmployeeStatus(employeeAuthId: string, status: number) {
  const auth = await authRepository.findOne({ _id: employeeAuthId });
  if (!auth) throw AppError.notFound('Employee not found');
  await Promise.all([
    authRepository.updateById(employeeAuthId, { status }),
    profileRepository.updateOne({ authId: employeeAuthId }, { status }),
  ]);
}

export async function deleteEmployee(employeeAuthId: string) {
  await Promise.all([
    authRepository.deleteById(employeeAuthId),
    profileRepository.deleteOne({ authId: employeeAuthId }),
  ]);
}

export async function getAllUsers(payload: JwtPayload) {
  const filter: FilterQuery<IProfileDocument> = {};
  if (payload.role === UserRole.ORGANIZATION) {
    filter.parentAuthId = payload.authId;
    filter.role = { $in: [UserRole.EMPLOYEE, UserRole.COMPANY_USER] };
  }
  return profileRepository.find(filter);
}
