import { apiClient } from '@/shared/lib/api/apiClient';
import type { ApiResponse } from '@/shared/types/api';

import type { DashboardPayload } from '../types/dashboard';

export const getDashboardData = async () => {
  const response = await apiClient.get<ApiResponse<DashboardPayload>>('/dashboard');

  return response.data.data;
};
