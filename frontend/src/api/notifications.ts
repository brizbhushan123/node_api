import client from './client';
import type { ApiResponse, Notification, PaginatedResponse } from '../types';

export const notificationsApi = {
  list: (params?: { page?: number; limit?: number; isRead?: boolean }) =>
    client.get<ApiResponse<PaginatedResponse<Notification>>>('/notification', { params }),

  markRead: (id: string) =>
    client.patch<ApiResponse>(`/notification/${id}/read`),

  markAllRead: () =>
    client.patch<ApiResponse>('/notification/read-all'),

  delete: (id: string) =>
    client.delete<ApiResponse>(`/notification/${id}`),
};
