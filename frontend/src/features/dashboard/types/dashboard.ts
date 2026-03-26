import type { AuthUser } from '@/features/auth/types/auth';

import type { DashboardShipment } from './shipment';

export type DashboardMetricKey = 'totalExports' | 'totalImports' | 'totalShipments';

export type DashboardOverviewStat = {
  changePercentage: number;
  comparisonValue: number;
  key: DashboardMetricKey;
  label: string;
  value: number;
};

export type DashboardOverview = {
  stats: DashboardOverviewStat[];
  walletBalance: number;
  walletBalanceDisplay: string;
};

export type DashboardGrowthPoint = {
  label: string;
  value: number | null;
};

export type DashboardGrowth = {
  month: DashboardGrowthPoint[];
  week: DashboardGrowthPoint[];
  year: DashboardGrowthPoint[];
};

export type DashboardPayload = {
  growth: DashboardGrowth;
  overview: DashboardOverview;
  shipments: DashboardShipment[];
  user: AuthUser;
};
