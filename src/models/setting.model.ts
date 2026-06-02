import mongoose, { Document, Schema, Model } from 'mongoose';

export interface ISetting {
  type: string;
  value: Record<string, unknown>;
  status: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ISettingDocument extends ISetting, Document {}

const settingSchema = new Schema<ISettingDocument>(
  {
    type: { type: String, required: true, index: true },
    value: { type: Schema.Types.Mixed, default: {} },
    status: { type: Number, default: 1 },
  },
  { timestamps: true, collection: 'setting' },
);

export const SettingModel: Model<ISettingDocument> = mongoose.model<ISettingDocument>('setting', settingSchema);
