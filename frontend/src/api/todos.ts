import client from './client';
import type { ApiResponse, Todo, PaginatedResponse } from '../types';

export const todosApi = {
  list: (params?: { page?: number; limit?: number; status?: string; priority?: string }) =>
    client.get<ApiResponse<PaginatedResponse<Todo>>>('/todo', { params }),

  get: (id: string) =>
    client.get<ApiResponse<Todo>>(`/todo/${id}`),

  create: (data: Partial<Todo>) =>
    client.post<ApiResponse<Todo>>('/todo', data),

  update: (id: string, data: Partial<Todo>) =>
    client.put<ApiResponse<Todo>>(`/todo/${id}`, data),

  delete: (id: string) =>
    client.delete<ApiResponse>(`/todo/${id}`),
};
