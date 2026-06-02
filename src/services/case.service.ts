import { Types } from 'mongoose';
import moment from 'moment';
import { caseRepository, caseNotesRepository } from '../repositories/case.repository';
import { profileRepository } from '../repositories/profile.repository';
import { AppError } from '../utils/app-error';
import { env } from '../config/env';
import { UserRole } from '../constants/roles';
import { CaseStatus } from '../constants/status';
import { JwtPayload } from '../utils/jwt';
import { sendCaseAssignedEmail } from './email.service';
import { FilterQuery } from 'mongoose';
import { IRegisterCaseDocument } from '../models/register-case.model';

function buildFileUrl(filename: string): string {
  return `${env.API_URL}uploads/cases/${filename}`;
}

function formatCaseResponse(d: IRegisterCaseDocument, profiles: Record<string, unknown>, orgProfiles: Record<string, unknown>, assignProfiles: Record<string, unknown>) {
  const profile = profiles[String(d.authId)] as { firstName?: string; lastName?: string } | undefined;
  const orgProfile = orgProfiles[String(d.organizationAuthId)] as { organizationName?: string } | undefined;
  const assignProfile = assignProfiles[String(d.assignUserId)] as { firstName?: string; lastName?: string } | undefined;

  return {
    caseId: String(d._id),
    authId: String(d.authId),
    organizationAuthId: String(d.organizationAuthId),
    employeeName: !d.isAnonymous ? `${profile?.firstName ?? ''} ${profile?.lastName ?? ''}`.trim() : '',
    organizationName: orgProfile?.organizationName ?? '',
    caseAutoId: d.prefixCaseId ?? '',
    prefixCaseNumber: d.prefixCaseNumber ?? 0,
    prefixCaseId: d.prefixCaseId ?? '',
    assignUserId: d.assignUserId ? String(d.assignUserId) : '',
    assignUserName: assignProfile ? `${assignProfile.firstName ?? ''} ${assignProfile.lastName ?? ''}`.trim() : '',
    caseTitle: d.title,
    caseType: d.caseType,
    threatType: d.threatType,
    currentStep: d.currentStep,
    isSaved: d.isSaved,
    status: d.status,
    createdAt: moment(d.createdAt).format('MM/DD/YYYY'),
    isAllowThreatManagement: d.isAllowThreatManagement,
    incidentLocation: d.incidentLocation,
    instigatorProfile: (d.instigator ?? []).map((i) => ({
      instigatorId: String(i._id),
      instigatorName: i.name,
      instigatorContact: i.contact,
      instigatorDOB: i.dateOfBirth ? moment(i.dateOfBirth).format('MM/DD/YYYY') : '',
      attachFile: (i.attachFile ?? []).map(buildFileUrl),
    })),
    victimProfile: (d.victim ?? []).map((v) => ({
      victimId: String(v._id),
      victimName: v.name,
      victimContact: v.contact,
      victimDOB: v.dateOfBirth ? moment(v.dateOfBirth).format('MM/DD/YYYY') : '',
      attachFile: (v.attachFile ?? []).map(buildFileUrl),
    })),
    casePreviewUrl: `${env.WEB_URL}common/register-case-preview/${d._id}`,
  };
}

export async function getCaseList(payload: JwtPayload, query: Record<string, string>, page: number, limit: number) {
  const filter: FilterQuery<IRegisterCaseDocument> = {};

  if (payload.role === UserRole.ORGANIZATION) {
    filter.organizationAuthId = payload.authId;
    if (query.searchByEmployee) filter.authId = query.searchByEmployee;
  } else if (payload.role === UserRole.COMPANY_USER) {
    filter.$or = [{ authId: payload.authId }, { createdBy: payload.authId }, { assignUserId: payload.authId }];
  } else if (payload.role === UserRole.EMPLOYEE) {
    filter.$or = [{ authId: payload.authId }, { assignUserId: payload.authId }];
  } else if (payload.role === UserRole.ADMIN && query.organizationAuthId) {
    filter.organizationAuthId = query.organizationAuthId;
  }

  if (query.status) {
    if (query.status === 'draft') filter.isSaved = false;
    else filter.status = parseInt(query.status, 10);
  }
  if (query.caseId) filter.prefixCaseId = { $regex: query.caseId, $options: 'i' };
  if (query.keyword) filter.title = { $regex: query.keyword, $options: 'i' };

  const { data, total } = await caseRepository.findWithFilters(filter, page, limit);

  const authIds = [...new Set(data.map((d) => String(d.authId)))];
  const orgIds = [...new Set(data.map((d) => String(d.organizationAuthId)))];
  const assignIds = [...new Set(data.map((d) => String(d.assignUserId)).filter(Boolean))];

  const [profileList, orgProfileList, assignProfileList] = await Promise.all([
    profileRepository.findManyByAuthIds(authIds),
    profileRepository.findManyByAuthIds(orgIds),
    profileRepository.findManyByAuthIds(assignIds),
  ]);

  const profileMap = Object.fromEntries(profileList.map((p) => [String(p.authId), p]));
  const orgMap = Object.fromEntries(orgProfileList.map((p) => [String(p.authId), p]));
  const assignMap = Object.fromEntries(assignProfileList.map((p) => [String(p.authId), p]));

  return {
    data: data.map((d) => formatCaseResponse(d, profileMap, orgMap, assignMap)),
    total,
  };
}

export async function createCase(payload: JwtPayload, body: Record<string, unknown>) {
  const organizationAuthId = payload.role === UserRole.ADMIN
    ? String(body.organizationAuthId ?? '')
    : payload.role === UserRole.ORGANIZATION
      ? String(payload.authId)
      : String(payload.organizationAuthId);

  if (payload.role === UserRole.ADMIN && !organizationAuthId) {
    throw AppError.badRequest('Organisation ID required');
  }

  const orgProfile = await profileRepository.findByAuthId(organizationAuthId);
  const prefixCode = orgProfile?.prefix_code ?? '';

  const lastCase = await caseRepository.findLastByOrg(organizationAuthId);
  const lastNumber = lastCase?.prefixCaseNumber ?? 0;
  const prefixCaseNumber = lastNumber + 1;

  const newCase = await caseRepository.create({
    authId: new Types.ObjectId(String(body.authId ?? payload.authId)),
    createdBy: new Types.ObjectId(String(payload.authId)),
    organizationAuthId: new Types.ObjectId(organizationAuthId),
    caseAutoId: String(body.caseAutoId ?? ''),
    title: String(body.caseTitle),
    caseType: String(body.caseType ?? ''),
    secondaryReportThreat: String(body.secondaryReportThreat ?? ''),
    threatType: Array.isArray(body.threatType) ? (body.threatType as string[]) : [],
    currentStep: Number(body.currentStep ?? 1),
    prefixCaseNumber,
    prefixCaseId: `${prefixCode}${prefixCaseNumber}`,
    status: CaseStatus.NEW,
  });

  return { caseId: String(newCase._id) };
}

export async function addCaseNotes(payload: JwtPayload, body: Record<string, unknown>, files: Express.Multer.File[]) {
  const uploadFiles = files.map((f) => f.filename);
  await caseNotesRepository.create({
    authId: new Types.ObjectId(String(payload.authId)),
    caseId: new Types.ObjectId(String(body.caseId)),
    notes: String(body.notes),
    dateOfIncident: String(body.dateOfIncident ?? ''),
    notesSupportDocs: uploadFiles,
  });
}

export async function withdrawCase(caseId: string, remark: string): Promise<void> {
  const c = await caseRepository.findById(caseId);
  if (!c) throw AppError.notFound('Case not found');
  await caseRepository.updateById(caseId, { status: CaseStatus.WITHDRAWN, withdrawRemark: remark });
}

export async function moveToDraft(caseId: string): Promise<void> {
  await caseRepository.updateById(caseId, { isSaved: false });
}

export async function assignCompanyUser(caseId: string, assignUserId: string): Promise<void> {
  const c = await caseRepository.findById(caseId);
  if (!c) throw AppError.notFound('Case not found');

  const assignProfile = await profileRepository.findByAuthId(assignUserId);
  if (!assignProfile) throw AppError.notFound('User not found');

  await caseRepository.updateById(caseId, { assignUserId: new Types.ObjectId(assignUserId) });

  const caseDoc = await caseRepository.findById(caseId);
  if (caseDoc && assignProfile.email) {
    void sendCaseAssignedEmail(assignProfile.email, { caseTitle: caseDoc.title });
  }
}

export async function addInstigator(caseId: string, body: Record<string, unknown>, files: Express.Multer.File[]) {
  const c = await caseRepository.findById(caseId);
  if (!c) throw AppError.notFound('Case not found');
  const uploadFiles = files.map((f) => f.filename);
  const instigatorId = new Types.ObjectId();
  await caseRepository.pushToSubArray(caseId, 'instigator', {
    _id: instigatorId,
    name: body.instigatorName ?? '',
    contact: body.instigatorContact ?? '',
    dateOfBirth: body.instigatorDOB ?? '',
    address: body.instigatoraddress ?? '',
    socialInformation: body.instigatorSocialInformation ?? '',
    attachFile: uploadFiles,
  });
  return { instigatorId: String(instigatorId) };
}

export async function addVictim(caseId: string, body: Record<string, unknown>, files: Express.Multer.File[]) {
  const c = await caseRepository.findById(caseId);
  if (!c) throw AppError.notFound('Case not found');
  const uploadFiles = files.map((f) => f.filename);
  const victimId = new Types.ObjectId();
  await caseRepository.pushToSubArray(caseId, 'victim', {
    _id: victimId,
    name: body.victimName ?? '',
    contact: body.victimContact ?? '',
    dateOfBirth: body.victimDOB ?? '',
    address: body.victimaddress ?? '',
    socialInformation: body.victimSocialInformation ?? '',
    attachFile: uploadFiles,
  });
  return { victimId: String(victimId) };
}
