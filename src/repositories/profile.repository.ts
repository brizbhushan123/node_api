import { ProfileModel, IProfileDocument } from '../models/profile.model';
import { BaseRepository } from './base.repository';
import { FilterQuery } from 'mongoose';

export class ProfileRepository extends BaseRepository<IProfileDocument> {
  constructor() {
    super(ProfileModel);
  }

  async findByAuthId(authId: string): Promise<IProfileDocument | null> {
    return ProfileModel.findOne({ authId }).lean() as Promise<IProfileDocument | null>;
  }

  async findByOrgCode(code: string): Promise<IProfileDocument | null> {
    return ProfileModel.findOne({ organizationCode: code, role: 'organization' }).lean() as Promise<IProfileDocument | null>;
  }

  async countByCondition(filter: FilterQuery<IProfileDocument>): Promise<number> {
    return ProfileModel.countDocuments(filter);
  }

  async findManyByAuthIds(authIds: unknown[]): Promise<IProfileDocument[]> {
    return ProfileModel.find({ authId: { $in: authIds } }).lean<IProfileDocument[]>();
  }
}

export const profileRepository = new ProfileRepository();
