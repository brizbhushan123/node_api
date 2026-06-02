import { CategoryModel } from '../models/category.model';
import { ThreatTypeModel } from '../models/threat-type.model';
import { AppError } from '../utils/app-error';
import { slugify } from '../utils/slug';

export async function getCategories() {
  return CategoryModel.find({ status: 1 }).lean();
}

export async function createCategory(name: string, remark?: string, imageName?: string) {
  return CategoryModel.create({ name, slug: slugify(name), remark, imageName });
}

export async function updateCategory(id: string, body: Record<string, unknown>) {
  const cat = await CategoryModel.findByIdAndUpdate(id, body, { new: true });
  if (!cat) throw AppError.notFound('Category not found');
  return cat;
}

export async function deleteCategory(id: string) {
  const result = await CategoryModel.findByIdAndDelete(id);
  if (!result) throw AppError.notFound('Category not found');
}

export async function getThreatTypes() {
  return ThreatTypeModel.find({ status: 1 }).lean();
}

export async function createThreatType(name: string, remark?: string, imageName?: string) {
  return ThreatTypeModel.create({ name, slug: slugify(name), remark, imageName });
}

export async function updateThreatType(id: string, body: Record<string, unknown>) {
  const t = await ThreatTypeModel.findByIdAndUpdate(id, body, { new: true });
  if (!t) throw AppError.notFound('Threat type not found');
  return t;
}

export async function deleteThreatType(id: string) {
  const result = await ThreatTypeModel.findByIdAndDelete(id);
  if (!result) throw AppError.notFound('Threat type not found');
}
