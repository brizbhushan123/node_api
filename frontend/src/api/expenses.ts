import client from './client';
import type { ApiResponse, Expense, PaginatedResponse } from '../types';

export const expensesApi = {
  list: (params?: { page?: number; limit?: number; status?: string }) =>
    client.get<ApiResponse<PaginatedResponse<Expense>>>('/expense', { params }),

  get: (id: string) =>
    client.get<ApiResponse<Expense>>(`/expense/${id}`),

  create: (data: FormData) =>
    client.post<ApiResponse<Expense>>('/expense', data, { headers: { 'Content-Type': 'multipart/form-data' } }),

  update: (id: string, data: Partial<Expense>) =>
    client.put<ApiResponse<Expense>>(`/expense/${id}`, data),

  delete: (id: string) =>
    client.delete<ApiResponse>(`/expense/${id}`),
};
