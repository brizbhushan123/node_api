import mongoose, { Document, Schema, Model, Types } from 'mongoose';
import { UserRole } from '../constants/roles';
import { AccountStatus } from '../constants/status';

export interface IProfile {
  authId: Types.ObjectId;
  email: string;
  firstName: string;
  lastName: string;
  organizationName?: string;
  organizationRole?: string;
  organizationCode?: string;
  prefix_code?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  latitude?: string;
  longitude?: string;
  loc?: { type: 'Point'; coordinates: number[] };
  phoneNumber?: string;
  profileImage?: string;
  gender?: string;
  dob?: string;
  stripeCustomerId?: string;
  deviceToken?: string;
  role: UserRole;
  status: AccountStatus;
  parentAuthId?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IProfileDocument extends IProfile, Document {}

const profileSchema = new Schema<IProfileDocument>(
  {
    authId: { type: Schema.Types.ObjectId, ref: 'auth', required: true, unique: true, index: true },
    email: { type: String, unique: true, lowercase: true, trim: true },
    firstName: { type: String, trim: true },
    lastName: { type: String, default: '', trim: true },
    organizationName: { type: String, trim: true },
    organizationRole: { type: String, trim: true },
    organizationCode: { type: String, trim: true },
    prefix_code: { type: String, trim: true },
    address: { type: String, default: '' },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    country: { type: String, default: '' },
    postalCode: { type: String, default: '' },
    latitude: { type: String, default: '' },
    longitude: { type: String, default: '' },
    loc: {
      type: { type: String, enum: ['Point'] },
      coordinates: { type: [Number] },
    },
    phoneNumber: { type: String, default: '' },
    profileImage: { type: String, default: '' },
    gender: { type: String, default: '' },
    dob: { type: String, default: '' },
    stripeCustomerId: { type: String, default: '' },
    deviceToken: { type: String, default: '' },
    role: { type: String, enum: Object.values(UserRole), required: true },
    status: { type: Number, enum: Object.values(AccountStatus).filter(v => typeof v === 'number'), default: AccountStatus.ACTIVE },
    parentAuthId: { type: Schema.Types.ObjectId, ref: 'auth' },
  },
  { timestamps: true, collection: 'profile' },
);

profileSchema.index({ organizationCode: 1 });
profileSchema.index({ parentAuthId: 1 });
profileSchema.index({ loc: '2dsphere' }, { sparse: true });

export const ProfileModel: Model<IProfileDocument> = mongoose.model<IProfileDocument>('profile', profileSchema);
