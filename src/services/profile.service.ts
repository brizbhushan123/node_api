import { profileRepository } from '../repositories/profile.repository';
import { authRepository } from '../repositories/auth.repository';
import { subscriptionRepository, subscriptionPlanRepository } from '../repositories/subscription.repository';
import { AppError } from '../utils/app-error';
import { env } from '../config/env';
import { UpdateProfileDto } from '../validators/profile.validator';
import { JwtPayload } from '../utils/jwt';

export async function getProfile(authId: string) {
  const profile = await profileRepository.findByAuthId(authId);
  if (!profile) throw AppError.notFound('Profile not found');

  const orgAuthId = profile.parentAuthId ? String(profile.parentAuthId) : authId;
  const [orgProfile, activeSubs] = await Promise.all([
    profileRepository.findByAuthId(orgAuthId),
    subscriptionRepository.getActivePlans(orgAuthId),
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
    profileId: String(profile._id),
    authId: String(profile.authId),
    firstName: profile.firstName,
    lastName: profile.lastName,
    email: profile.email,
    phoneNumber: profile.phoneNumber,
    address: profile.address,
    city: profile.city,
    state: profile.state,
    country: profile.country,
    postalCode: profile.postalCode,
    gender: profile.gender,
    dob: profile.dob,
    profilePic: profile.profileImage ? `${env.API_URL}uploads/profiles/${profile.profileImage}` : '',
    organizationName: orgProfile?.organizationName ?? profile.organizationName ?? '',
    organizationCode: profile.organizationCode,
    prefix_code: profile.prefix_code,
    role: profile.role,
    status: profile.status,
    isActivePlan,
    isAccessThreatModule,
    activePlanList: plans,
  };
}

export async function updateProfile(authId: string, dto: UpdateProfileDto): Promise<void> {
  const profile = await profileRepository.findByAuthId(authId);
  if (!profile) throw AppError.notFound('Profile not found');

  await profileRepository.updateOne({ authId }, dto);
}

export async function updateProfilePicture(authId: string, filename: string): Promise<string> {
  await profileRepository.updateOne({ authId }, { profileImage: filename });
  return `${env.API_URL}uploads/profiles/${filename}`;
}

export async function updateDeviceToken(authId: string, token: string): Promise<void> {
  await profileRepository.updateOne({ authId }, { deviceToken: token });
}

export async function logout(authId: string): Promise<void> {
  await profileRepository.updateOne({ authId }, { deviceToken: '' });
}

export async function deleteAccount(authId: string): Promise<void> {
  await Promise.all([
    authRepository.deleteById(authId),
    profileRepository.deleteById(authId),
  ]);
}

export async function getSubscriptionInfo(payload: JwtPayload) {
  const orgAuthId = payload.role === 'organization' ? String(payload.authId) : String(payload.organizationAuthId);
  const activeSubs = await subscriptionRepository.getActivePlans(orgAuthId);
  if (!activeSubs.length) return { isActivePlan: false, plans: [] };

  const planIds = activeSubs.map((s) => s.planId);
  const plans = await subscriptionPlanRepository.find({ _id: { $in: planIds } });

  return {
    isActivePlan: true,
    plans,
    activeSubs,
    isAccessThreatModule: (plans as Array<{ isAccessThreatModule?: boolean }>).some((p) => p.isAccessThreatModule),
  };
}
