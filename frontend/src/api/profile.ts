import client from './client';
import type { ApiResponse } from '../types';

export const profileApi = {
  get: () =>
    client.get<ApiResponse>('/profile'),

  update: (data: Record<string, unknown>) =>
    client.put<ApiResponse>('/profile', data),

  updateAvatar: (file: File) => {
    const form = new FormData();
    form.append('profileImage', file);
    return client.put<ApiResponse>('/profile/picture', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Uses auth route — body: { oldPassword, newPassword }
  changePassword: (oldPassword: string, newPassword: string) =>
    client.post<ApiResponse>('/auth/change-password', { oldPassword, newPassword }),

  subscriptionInfo: () =>
    client.get<ApiResponse>('/profile/subscription-info'),
};
