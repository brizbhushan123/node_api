import client from './client';
import type { ApiResponse, Mileage, PaginatedResponse } from '../types';

export const mileageApi = {
  list: (params?: { page?: number; limit?: number }) =>
    client.get<ApiResponse<PaginatedResponse<Mileage>>>('/mileage', { params }),

  get: (id: string) =>
    client.get<ApiResponse<Mileage>>(`/mileage/${id}`),

  create: (data: Partial<Mileage>) =>
    client.post<ApiResponse<Mileage>>('/mileage', data),

  update: (id: string, data: Partial<Mileage>) =>
    client.put<ApiResponse<Mileage>>(`/mileage/${id}`, data),

  delete: (id: string) =>
    client.delete<ApiResponse>(`/mileage/${id}`),
};
