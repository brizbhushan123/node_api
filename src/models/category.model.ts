import mongoose, { Document, Schema, Model } from 'mongoose';

export interface ICategory {
  name: string;
  slug: string;
  imageName?: string;
  remark?: string;
  status: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICategoryDocument extends ICategory, Document {}

const categorySchema = new Schema<ICategoryDocument>(
  {
    name: { type: String, required: true, trim: true, index: true },
    slug: { type: String, trim: true, lowercase: true },
    imageName: { type: String, default: '' },
    remark: { type: String, default: '' },
    status: { type: Number, default: 1 },
  },
  { timestamps: true, collection: 'category' },
);

export const CategoryModel: Model<ICategoryDocument> = mongoose.model<ICategoryDocument>('category', categorySchema);
