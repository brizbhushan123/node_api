import { RegisterCaseModel, IRegisterCaseDocument } from '../models/register-case.model';
import { RegisterCaseNotesModel, IRegisterCaseNotesDocument } from '../models/register-case-notes.model';
import { BaseRepository } from './base.repository';
import { FilterQuery, Types } from 'mongoose';

export class CaseRepository extends BaseRepository<IRegisterCaseDocument> {
  constructor() {
    super(RegisterCaseModel);
  }

  async findLastByOrg(organizationAuthId: string): Promise<IRegisterCaseDocument | null> {
    return RegisterCaseModel.findOne({ organizationAuthId })
      .sort({ _id: -1 })
      .lean() as Promise<IRegisterCaseDocument | null>;
  }

  async pushToSubArray(
    caseId: string,
    arrayField: string,
    item: Record<string, unknown>,
  ): Promise<void> {
    await RegisterCaseModel.updateOne({ _id: caseId }, { $push: { [arrayField]: item } });
  }

  async updateSubDocument(
    caseId: string,
    arrayField: string,
    subId: string,
    update: Record<string, unknown>,
  ): Promise<void> {
    const setObj = Object.fromEntries(
      Object.entries(update).map(([k, v]) => [`${arrayField}.$.${k}`, v]),
    );
    await RegisterCaseModel.updateOne(
      { _id: caseId, [`${arrayField}._id`]: new Types.ObjectId(subId) },
      { $set: setObj },
    );
  }

  async findWithFilters(
    filter: FilterQuery<IRegisterCaseDocument>,
    page: number,
    limit: number,
  ): Promise<{ data: IRegisterCaseDocument[]; total: number }> {
    return this.paginate(filter, page, limit, { createdAt: -1 });
  }
}

export class CaseNotesRepository extends BaseRepository<IRegisterCaseNotesDocument> {
  constructor() {
    super(RegisterCaseNotesModel);
  }
}

export const caseRepository = new CaseRepository();
export const caseNotesRepository = new CaseNotesRepository();
