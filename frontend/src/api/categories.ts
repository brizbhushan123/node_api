import client from './client';
import type { ApiResponse } from '../types';

export interface Category {
  _id: string;
  name: string;
  slug: string;
  imageName: string;
  remark: string;
  status: number;
  createdAt: string;
  updatedAt: string;
}

export const categoriesApi = {
  list: () =>
    client.get<ApiResponse<Category[]>>('/catalog/categories'),

  create: (data: { name: string; description?: string; type?: string }) =>
    client.post<ApiResponse<Category>>('/catalog/categories', data),

  update: (data: Partial<Category>) =>
    client.put<ApiResponse<Category>>('/catalog/categories', data),

  delete: (id: string) =>
    client.delete<ApiResponse>(`/catalog/categories/${id}`),
};
