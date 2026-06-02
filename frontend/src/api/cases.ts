import client from './client';
import type { ApiResponse, Case, PaginatedResponse } from '../types';

export const casesApi = {
  list: (params?: { page?: number; limit?: number; status?: string; priority?: string; search?: string }) =>
    client.get<ApiResponse<PaginatedResponse<Case>>>('/cases', { params }),

  get: (id: string) =>
    client.get<ApiResponse<Case>>(`/cases/${id}`),

  create: (data: Partial<Case>) =>
    client.post<ApiResponse<Case>>('/cases', data),

  update: (id: string, data: Partial<Case>) =>
    client.put<ApiResponse<Case>>(`/cases/${id}`, data),

  delete: (id: string) =>
    client.delete<ApiResponse>(`/cases/${id}`),

  addNote: (id: string, content: string) =>
    client.post<ApiResponse<Case>>(`/cases/${id}/notes`, { content }),
};
