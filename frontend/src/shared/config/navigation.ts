import type { LucideIcon } from 'lucide-react';
import {
  Bell,
  CircleHelp,
  Gift,
  Globe,
  LayoutGrid,
  MapPinned,
  Ship,
  Wallet,
} from 'lucide-react';

import { routePaths } from '@/shared/config/routes';

type DashboardNavigationItem = {
  icon: LucideIcon;
  label: string;
  to: string;
};

export const dashboardPrimaryNavigation: DashboardNavigationItem[] = [
  {
    icon: LayoutGrid,
    label: 'Dashboard',
    to: routePaths.dashboard.home,
  },
  {
    icon: Ship,
    label: 'Shipments',
    to: routePaths.dashboard.shipments,
  },
  {
    icon: Globe,
    label: 'Our Services',
    to: routePaths.dashboard.services,
  },
  {
    icon: Bell,
    label: 'Notifications',
    to: routePaths.dashboard.notifications,
  },
  {
    icon: Wallet,
    label: 'Wallet',
    to: routePaths.dashboard.wallet,
  },
  {
    icon: MapPinned,
    label: 'My Addresses',
    to: routePaths.dashboard.addresses,
  },
];

export const dashboardSecondaryNavigation: DashboardNavigationItem[] = [
  {
    icon: Gift,
    label: 'Invite & Earn',
    to: routePaths.dashboard.invite,
  },
  {
    icon: CircleHelp,
    label: 'Help Center',
    to: routePaths.dashboard.help,
  },
];
