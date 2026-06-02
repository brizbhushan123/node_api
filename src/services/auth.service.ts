import bcrypt from 'bcryptjs';
import { authRepository } from '../repositories/auth.repository';
import { profileRepository } from '../repositories/profile.repository';
import { subscriptionRepository, subscriptionPlanRepository } from '../repositories/subscription.repository';
import { signAccessToken, signRefreshToken, JwtPayload } from '../utils/jwt';
import { generateOtp, generateToken } from '../utils/otp';
import { AppError } from '../utils/app-error';
import { UserRole } from '../constants/roles';
import { AccountStatus } from '../constants/status';
import { env } from '../config/env';
import { sendVerificationEmail, sendForgotPasswordEmail } from './email.service';
import { SignUpDto, SignInDto } from '../validators/auth.validator';

interface AuthTokenResponse {
  accessToken: string;
  refreshToken: string;
  firstName: string;
  lastName: string;
  role: string;
  authId: unknown;
  isProfileCompleted: boolean;
  organizationName: string;
  profileId: string;
  profilePic: string;
  isActivePlan: boolean;
  isAccessThreatModule: boolean;
  activePlanList?: unknown[];
}

async function buildAuthResponse(authId: string, role: UserRole, organizationAuthId: string): Promise<AuthTokenResponse> {
  const payload: JwtPayload = { authId, role, organizationAuthId };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  const [profile, orgProfile, activeSubs] = await Promise.all([
    profileRepository.findByAuthId(authId),
    profileRepository.findByAuthId(organizationAuthId),
    subscriptionRepository.getActivePlans(organizationAuthId),
  ]);

  let plans: unknown[] = [];
  let isActivePlan = false;
  let isAccessThreatModule = false;

  if (activeSubs.length) {
    const planIds = activeSubs.map((s) => s.planId);
    plans = await subscriptionPlanRepository.find({ _id: { $in: planIds } });
    isActivePlan = true;
    isAccessThreatModule = (plans as Array<{ isAccessThreatModule?: boolean }>).some((p) => p.isAccessThreatModule);
  }

  return {
    accessToken,
    refreshToken,
    firstName: profile?.firstName ?? '',
    lastName: profile?.lastName ?? '',
    role,
    authId,
    isProfileCompleted: false,
    organizationName: orgProfile?.organizationName ?? '',
    profileId: String(profile?._id ?? ''),
    profilePic: profile?.profileImage ? `${env.API_URL}uploads/profiles/${profile.profileImage}` : '',
    isActivePlan,
    isAccessThreatModule,
    ...(isActivePlan && { activePlanList: plans }),
  };
}

export async function signUp(dto: SignUpDto, _hostname: string): Promise<AuthTokenResponse> {
  const orgProfile = await profileRepository.findByOrgCode(dto.organizationCode);
  if (!orgProfile) throw AppError.badRequest('Invalid organisation code');

  const orgAuthId = String(orgProfile.authId);

  const [userCount, activeSubs] = await Promise.all([
    profileRepository.countByCondition({ parentAuthId: orgProfile.authId, role: dto.role }),
    subscriptionRepository.getActivePlans(orgAuthId),
  ]);

  if (!activeSubs.length) {
    throw AppError.forbidden(`No active subscription. Please contact ${env.DEFAULT_SITE_EMAIL}`);
  }

  const planIds = activeSubs.map((s) => s.planId);
  const plans = await subscriptionPlanRepository.find({ _id: { $in: planIds } });

  if (dto.role === UserRole.COMPANY_USER) {
    const orgPlans = plans.filter((p) => (p as { isOrganizationPlan?: boolean }).isOrganizationPlan);
    if (!orgPlans.length) throw AppError.forbidden('No active organisation plan');
    const limit = plans.reduce((s, p) => s + ((p as { numberOfCompanyUsers?: number }).numberOfCompanyUsers ?? 0), 0);
    if (userCount >= limit) throw AppError.forbidden('Maximum company user limit reached');
  } else {
    const indPlans = plans.filter((p) => !(p as { isOrganizationPlan?: boolean }).isOrganizationPlan);
    if (!indPlans.length) throw AppError.forbidden('No active individual plan');
    const limit = plans.reduce((s, p) => s + ((p as { numberOfEmployeeUsers?: number }).numberOfEmployeeUsers ?? 0), 0);
    if (userCount >= limit) throw AppError.forbidden('Maximum employee user limit reached');
  }

  const existing = await authRepository.findByEmail(dto.email);
  if (existing) throw AppError.conflict('Email address already exists');

  if ((dto.role as string).toLowerCase() === 'admin') throw AppError.badRequest('Invalid role');

  const hashedPassword = await bcrypt.hash(dto.password, 12);
  const token = generateToken();

  const auth = await authRepository.create({
    firstName: dto.firstName,
    lastName: dto.lastName ?? '',
    email: dto.email,
    password: hashedPassword,
    token,
    parentAuthId: orgProfile.authId,
    isAccountVerified: true,
    status: AccountStatus.ACTIVE,
    role: dto.role as UserRole,
  });

  const authId = String(auth._id);
  const coordinates = dto.latitude && dto.longitude
    ? [Number(dto.latitude), Number(dto.longitude)]
    : [];

  await profileRepository.create({
    authId: auth._id,
    firstName: dto.firstName,
    lastName: dto.lastName ?? '',
    email: dto.email,
    parentAuthId: orgProfile.authId,
    phoneNumber: dto.phoneNumber ?? '',
    role: dto.role as UserRole,
    status: AccountStatus.ACTIVE,
    latitude: dto.latitude ?? '',
    longitude: dto.longitude ?? '',
    loc: { type: 'Point', coordinates },
    ...(dto.role === UserRole.ORGANIZATION && { organizationName: dto.organizationName }),
  });

  void sendVerificationEmail(dto.email, dto.firstName, '');

  const orgId = [UserRole.EMPLOYEE, UserRole.COMPANY_USER].includes(dto.role as UserRole)
    ? orgAuthId
    : authId;

  return buildAuthResponse(authId, dto.role as UserRole, orgId);
}

export async function signIn(dto: SignInDto): Promise<AuthTokenResponse> {
  const auth = await authRepository.findByEmail(dto.email);
  if (!auth) throw AppError.unauthorized('Email address not registered with us');

  const passwordMatch = await bcrypt.compare(dto.password, auth.password);
  if (!passwordMatch) throw AppError.unauthorized('Invalid password');

  if (!auth.isAccountVerified) throw AppError.unauthorized('Your account is not verified');
  if (auth.status === AccountStatus.INACTIVE) throw AppError.unauthorized('Your account is inactive');
  if (auth.status === AccountStatus.PENDING) throw AppError.unauthorized('Your account is not approved');
  if (auth.status === AccountStatus.BLOCKED) throw AppError.unauthorized('Your account is blocked');

  const authId = String(auth._id);
  const orgAuthId = [UserRole.EMPLOYEE, UserRole.COMPANY_USER].includes(auth.role)
    ? String(auth.parentAuthId ?? '')
    : authId;

  return buildAuthResponse(authId, auth.role, orgAuthId);
}

export async function verifyEmail(token: string): Promise<void> {
  const auth = await authRepository.findByToken(token);
  if (!auth) throw AppError.badRequest('Invalid verification link');
  await authRepository.markVerified(String(auth._id));
}

export async function verifyOtp(email: string, otp: string): Promise<AuthTokenResponse> {
  const auth = await authRepository.findByEmail(email);
  if (!auth) throw AppError.badRequest('Invalid request');
  if (auth.role === UserRole.ADMIN) throw AppError.badRequest('Invalid request');
  if (auth.otp !== otp) throw AppError.badRequest('Invalid OTP');

  await authRepository.updateById(String(auth._id), { isAccountVerified: true, otp: '' });

  const authId = String(auth._id);
  const orgAuthId = auth.role === UserRole.EMPLOYEE ? String(auth.parentAuthId ?? '') : authId;
  return buildAuthResponse(authId, auth.role, orgAuthId);
}

export async function resendOtp(email: string, _hostname: string): Promise<void> {
  const auth = await authRepository.findByEmail(email);
  if (!auth || auth.role === UserRole.ADMIN) throw AppError.badRequest('Invalid request');
  void sendVerificationEmail(email, auth.firstName, auth.otp);
}

export async function sendEmailOtp(email: string, _hostname: string): Promise<string> {
  const auth = await authRepository.findByEmail(email);
  if (!auth || auth.role === UserRole.ADMIN) throw AppError.badRequest('Invalid request');
  const otp = generateOtp();
  await authRepository.updateById(String(auth._id), { otp });
  void sendVerificationEmail(email, auth.firstName, otp);
  return otp;
}

export async function changePassword(authId: string, oldPassword: string, newPassword: string): Promise<void> {
  const auth = await authRepository.findById(authId);
  if (!auth) throw AppError.notFound('User not found');
  const match = await bcrypt.compare(oldPassword, auth.password);
  if (!match) throw AppError.badRequest('Old password is incorrect');
  const hashed = await bcrypt.hash(newPassword, 12);
  await authRepository.updateById(authId, { password: hashed });
}

export async function forgotPassword(email: string, _hostname: string): Promise<void> {
  const auth = await authRepository.findByEmail(email);
  if (!auth) throw AppError.notFound('Email address not registered with us');
  const resetUrl = `${env.WEB_URL}reset-password/${auth.token}`;
  void sendForgotPasswordEmail(email, auth.firstName, resetUrl);
}

export async function setupNewPassword(token: string, newPassword: string): Promise<void> {
  const auth = await authRepository.findByToken(token);
  if (!auth) throw AppError.badRequest('Invalid or expired reset link');
  const hashed = await bcrypt.hash(newPassword, 12);
  await authRepository.updateById(String(auth._id), { password: hashed });
}
