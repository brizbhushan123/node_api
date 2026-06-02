import { MileageModel } from '../models/mileage.model';
import { AppError } from '../utils/app-error';
import { JwtPayload } from '../utils/jwt';
import { UserRole } from '../constants/roles';
import { Types } from 'mongoose';

export async function getMileages(payload: JwtPayload, page: number, limit: number) {
  const filter = payload.role === UserRole.ORGANIZATION
    ? { organizationAuthId: payload.authId }
    : payload.role === UserRole.ADMIN
      ? {}
      : { authId: payload.authId };
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    MileageModel.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }).lean(),
    MileageModel.countDocuments(filter),
  ]);
  return { data, total };
}

export async function addMileage(payload: JwtPayload, body: Record<string, unknown>) {
  const orgAuthId = payload.role === UserRole.ORGANIZATION ? String(payload.authId) : String(payload.organizationAuthId);
  const totalExpense = (Number(body.milesDrivenMiles ?? 0) * Number(body.standardMileageRate ?? 0))
    + Number(body.parkingCharge ?? 0)
    + Number(body.tollCharge ?? 0);

  return MileageModel.create({
    authId: new Types.ObjectId(String(payload.authId)),
    organizationAuthId: new Types.ObjectId(orgAuthId),
    createdBy: new Types.ObjectId(String(payload.authId)),
    caseId: body.caseId ? new Types.ObjectId(String(body.caseId)) : undefined,
    caseTitle: body.caseTitle ?? '',
    tripDate: body.tripDate ?? '',
    fromAddress: body.fromAddress ?? '',
    toAddress: body.toAddress ?? '',
    milesDrivenMiles: Number(body.milesDrivenMiles ?? 0),
    standardMileageRate: Number(body.standardMileageRate ?? 0),
    parkingCharge: Number(body.parkingCharge ?? 0),
    tollCharge: Number(body.tollCharge ?? 0),
    totalExpense,
    mileageType: body.mileageType ?? '',
  });
}

export async function updateMileage(mileageId: string, body: Record<string, unknown>) {
  const m = await MileageModel.findByIdAndUpdate(mileageId, body, { new: true });
  if (!m) throw AppError.notFound('Mileage record not found');
  return m;
}

export async function changeMileageStatus(mileageId: string, status: number) {
  const m = await MileageModel.findByIdAndUpdate(mileageId, { status }, { new: true });
  if (!m) throw AppError.notFound('Mileage record not found');
  return m;
}

export async function deleteMileage(mileageId: string) {
  const result = await MileageModel.findByIdAndDelete(mileageId);
  if (!result) throw AppError.notFound('Mileage record not found');
}
