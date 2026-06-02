import client from './client';
import type { ApiResponse } from '../types';

export interface SignInResponse {
  accessToken: string;
  refreshToken: string;
  firstName: string;
  lastName: string;
  role: string;
  authId: string;
  isProfileCompleted: boolean;
  organizationName: string;
  profileId: string;
  profilePic: string;
}

export interface SignUpPayload {
  firstName: string;
  lastName?: string;
  email: string;
  password: string;
  role?: 'employee' | 'company_user' | 'organization';
  organizationCode: string;
  organizationName?: string;
  phoneNumber?: string;
}

export const authApi = {
  signIn: (email: string, password: string) =>
    client.post<ApiResponse<SignInResponse>>('/auth/sign-in', { email, password }),

  signUp: (data: SignUpPayload) =>
    client.post<ApiResponse<SignInResponse>>('/auth/sign-up', data),

  forgotPassword: (email: string) =>
    client.post<ApiResponse>('/auth/forgot-password', { email }),

  setupNewPassword: (token: string, newPassword: string) =>
    client.post<ApiResponse>('/auth/setup-new-password', { token, newPassword }),

  verifyOtp: (email: string, otp: string) =>
    client.post<ApiResponse<SignInResponse>>('/auth/verify-otp', { email, otp }),

  logout: () =>
    client.get<ApiResponse>('/profile/logout'),

  getProfile: () =>
    client.get<ApiResponse>('/profile'),
};
