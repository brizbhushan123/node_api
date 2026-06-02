import mongoose, { Document, Schema, Model } from 'mongoose';

export interface IThreatType {
  name: string;
  slug: string;
  imageName?: string;
  remark?: string;
  status: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IThreatTypeDocument extends IThreatType, Document {}

const threatTypeSchema = new Schema<IThreatTypeDocument>(
  {
    name: { type: String, required: true, trim: true, index: true },
    slug: { type: String, trim: true, lowercase: true },
    imageName: { type: String, default: '' },
    remark: { type: String, default: '' },
    status: { type: Number, default: 1 },
  },
  { timestamps: true, collection: 'threat_type' },
);

export const ThreatTypeModel: Model<IThreatTypeDocument> = mongoose.model<IThreatTypeDocument>(
  'threat_type',
  threatTypeSchema,
);
