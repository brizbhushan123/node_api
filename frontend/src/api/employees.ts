import client from './client';
import type { ApiResponse, Employee, PaginatedResponse } from '../types';

export const employeesApi = {
  list: (params?: { page?: number; limit?: number; search?: string }) =>
    client.get<ApiResponse<PaginatedResponse<Employee>>>('/employee', { params }),

  get: (id: string) =>
    client.get<ApiResponse<Employee>>(`/employee/${id}`),

  create: (data: Partial<Employee>) =>
    client.post<ApiResponse<Employee>>('/employee', data),

  update: (id: string, data: Partial<Employee>) =>
    client.put<ApiResponse<Employee>>(`/employee/${id}`, data),

  delete: (id: string) =>
    client.delete<ApiResponse>(`/employee/${id}`),
};
