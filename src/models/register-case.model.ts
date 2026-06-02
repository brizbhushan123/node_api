import mongoose, { Document, Schema, Model, Types } from 'mongoose';
import { CaseStatus } from '../constants/status';

export interface ICasePerson {
  _id?: Types.ObjectId;
  name: string;
  contact: string;
  dateOfBirth?: string;
  address?: string;
  socialInformation?: string;
  attachFile: string[];
}

export interface ICaseResource {
  _id?: Types.ObjectId;
  name: string;
  contact: string[];
  discussionSummary?: string;
  attachFile: string[];
}

export interface IDateOfIncident {
  date?: string;
  description?: string;
}

export interface IRegisterCase {
  authId: Types.ObjectId;
  organizationAuthId: Types.ObjectId;
  createdBy: Types.ObjectId;
  assignUserId?: Types.ObjectId;
  caseAutoId?: string;
  prefixCaseNumber?: number;
  prefixCaseId?: string;
  title: string;
  caseType?: string;
  secondaryReportThreat?: string;
  currentStep: number;
  threatType: string[];
  howThreaten?: string;
  modeOfThreat: string[];
  descriptionOfIncident?: string;
  dateOfIncident: IDateOfIncident[];
  incidentLocation?: string;
  incidentPersonName?: string;
  incidentPersonEmail?: string;
  incidentPersonNumber?: string;
  incidentDepartmentDescription?: string;
  incidentSupportDocs: string[];
  companySupportDocs: string[];
  initialThreatLevel: number;
  instigator: ICasePerson[];
  victim: ICasePerson[];
  others: ICasePerson[];
  resource: ICaseResource[];
  physicalAssault?: string;
  physicalAssaultDescription?: string;
  lawEnforcement?: string;
  lawEnforcementDescription?: string;
  protectionOrder?: string;
  protectionOrderDescription?: string;
  historyViolence?: string;
  historyViolenceDescription?: string;
  historyWeapon?: string;
  historyWeaponDescription?: string;
  historyAlcohol?: string;
  historyAlcoholDescription?: string;
  influence?: string;
  influenceDescription?: string;
  gang?: string;
  gangDescription?: string;
  specializedTraining?: string;
  financialProblem?: string;
  employmentIssue?: string;
  otherThreatDescription?: string;
  pastSuicidal?: string;
  financial?: boolean;
  personal?: boolean;
  workPerformance?: boolean;
  intimateRelationship?: boolean;
  nonIntimateRelationship?: boolean;
  stalking?: boolean;
  grievanceDescription?: string;
  priprIncident?: string;
  stableLiving?: string;
  employmentConcern?: string;
  currentSecurity?: string;
  securityTraining?: string;
  assignmentProgram?: string;
  supportSystem?: string;
  mentalHealth?: string;
  victimDescription?: string;
  mentalHealthProvider?: string;
  psychologist?: string;
  instigatorSuffer?: string;
  violentThoughts?: string;
  otherMentalHealth?: string;
  diagnosisPsychologist?: string;
  otherMentalHealthDescription?: string;
  mentalHealthRate: number;
  isSaved: boolean;
  isAnonymous?: boolean;
  isAllowThreatManagement?: boolean;
  status: CaseStatus;
  withdrawRemark?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IRegisterCaseDocument extends IRegisterCase, Document {}

const dateOfIncidentSchema = new Schema<IDateOfIncident>(
  { date: { type: String, default: '' }, description: { type: String, default: '' } },
  { _id: false },
);

const personSchema = new Schema<ICasePerson>(
  {
    name: { type: String, default: '' },
    contact: { type: String, default: '' },
    dateOfBirth: { type: String, default: '' },
    address: { type: String, default: '' },
    socialInformation: { type: String, default: '' },
    attachFile: { type: [String], default: [] },
  },
  { _id: true },
);

const resourceSchema = new Schema<ICaseResource>(
  {
    name: { type: String, default: '' },
    contact: { type: [String], default: [] },
    discussionSummary: { type: String, default: '' },
    attachFile: { type: [String], default: [] },
  },
  { _id: true },
);

const caseSchema = new Schema<IRegisterCaseDocument>(
  {
    authId: { type: Schema.Types.ObjectId, ref: 'auth', required: true, index: true },
    organizationAuthId: { type: Schema.Types.ObjectId, ref: 'auth', required: true, index: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'auth' },
    assignUserId: { type: Schema.Types.ObjectId, ref: 'auth' },
    caseAutoId: { type: String, default: '' },
    prefixCaseNumber: { type: Number },
    prefixCaseId: { type: String, index: true },
    title: { type: String, required: true, trim: true },
    caseType: { type: String, default: '' },
    secondaryReportThreat: { type: String, default: '' },
    currentStep: { type: Number, default: 1 },
    threatType: { type: [String], default: [] },
    howThreaten: { type: String, default: '' },
    modeOfThreat: { type: [String], default: [] },
    descriptionOfIncident: { type: String, default: '' },
    dateOfIncident: { type: [dateOfIncidentSchema], default: [] },
    incidentLocation: { type: String, default: '' },
    incidentPersonName: { type: String, default: '' },
    incidentPersonEmail: { type: String, default: '' },
    incidentPersonNumber: { type: String, default: '' },
    incidentDepartmentDescription: { type: String, default: '' },
    incidentSupportDocs: { type: [String], default: [] },
    companySupportDocs: { type: [String], default: [] },
    initialThreatLevel: { type: Number, default: 0 },
    instigator: { type: [personSchema], default: [] },
    victim: { type: [personSchema], default: [] },
    others: { type: [personSchema], default: [] },
    resource: { type: [resourceSchema], default: [] },
    physicalAssault: { type: String, default: '' },
    physicalAssaultDescription: { type: String, default: '' },
    lawEnforcement: { type: String, default: '' },
    lawEnforcementDescription: { type: String, default: '' },
    protectionOrder: { type: String, default: '' },
    protectionOrderDescription: { type: String, default: '' },
    historyViolence: { type: String, default: '' },
    historyViolenceDescription: { type: String, default: '' },
    historyWeapon: { type: String, default: '' },
    historyWeaponDescription: { type: String, default: '' },
    historyAlcohol: { type: String, default: '' },
    historyAlcoholDescription: { type: String, default: '' },
    influence: { type: String, default: '' },
    influenceDescription: { type: String, default: '' },
    gang: { type: String, default: '' },
    gangDescription: { type: String, default: '' },
    specializedTraining: { type: String, default: '' },
    financialProblem: { type: String, default: '' },
    employmentIssue: { type: String, default: '' },
    otherThreatDescription: { type: String, default: '' },
    pastSuicidal: { type: String, default: '' },
    financial: { type: Boolean, default: false },
    personal: { type: Boolean, default: false },
    workPerformance: { type: Boolean, default: false },
    intimateRelationship: { type: Boolean, default: false },
    nonIntimateRelationship: { type: Boolean, default: false },
    stalking: { type: Boolean, default: false },
    grievanceDescription: { type: String, default: '' },
    priprIncident: { type: String, default: '' },
    stableLiving: { type: String, default: '' },
    employmentConcern: { type: String, default: '' },
    currentSecurity: { type: String, default: '' },
    securityTraining: { type: String, default: '' },
    assignmentProgram: { type: String, default: '' },
    supportSystem: { type: String, default: '' },
    mentalHealth: { type: String, default: '' },
    victimDescription: { type: String, default: '' },
    mentalHealthProvider: { type: String, default: '' },
    psychologist: { type: String, default: '' },
    instigatorSuffer: { type: String, default: '' },
    violentThoughts: { type: String, default: '' },
    otherMentalHealth: { type: String, default: '' },
    diagnosisPsychologist: { type: String, default: '' },
    otherMentalHealthDescription: { type: String, default: '' },
    mentalHealthRate: { type: Number, default: 1 },
    isSaved: { type: Boolean, default: false },
    isAnonymous: { type: Boolean, default: false },
    isAllowThreatManagement: { type: Boolean, default: false },
    status: { type: Number, enum: Object.values(CaseStatus).filter(v => typeof v === 'number'), default: CaseStatus.NEW },
    withdrawRemark: { type: String, default: '' },
  },
  { timestamps: true, collection: 'register_case' },
);

caseSchema.index({ authId: 1, status: 1 });
caseSchema.index({ prefixCaseId: 'text', title: 'text' });

export const RegisterCaseModel: Model<IRegisterCaseDocument> = mongoose.model<IRegisterCaseDocument>(
  'register_case',
  caseSchema,
);
