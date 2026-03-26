import { apiClient } from '@/shared/lib/api/apiClient';
import type { ApiResponse } from '@/shared/types/api';

import type { AuthSession, AuthUser, LoginInput, RegisterInput } from '../types/auth';

export const registerUser = async (payload: RegisterInput) => {
  const response = await apiClient.post<ApiResponse<AuthSession>>('/auth/register', payload);

  return response.data.data;
};

export const loginUser = async (payload: LoginInput) => {
  const response = await apiClient.post<ApiResponse<AuthSession>>('/auth/login', payload);

  return response.data.data;
};

export const getAuthenticatedUser = async () => {
  const response = await apiClient.get<ApiResponse<AuthUser>>('/auth/me');

  return response.data.data;
};
