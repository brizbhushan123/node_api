import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8082/api/v1';

const client = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const AUTH_PATHS = ['/auth/sign-in', '/auth/sign-up', '/auth/forgot-password', '/auth/verify-otp'];

client.interceptors.response.use(
  (res) => res,
  (error) => {
    const url: string = error.config?.url ?? '';
    const isAuthCall = AUTH_PATHS.some(p => url.includes(p));
    if (error.response?.status === 401 && !isAuthCall) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('authUser');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default client;
