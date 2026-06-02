import client from './client';
import type { ApiResponse } from '../types';

export const dashboardApi = {
  userStats: () =>
    client.get<ApiResponse>('/dashboard/'),

  adminStats: () =>
    client.get<ApiResponse>('/dashboard/admin-stats'),

  caseStats: () =>
    client.get<ApiResponse>('/dashboard/case-stats'),
};
