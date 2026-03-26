import { Navigate, useRoutes, type RouteObject } from 'react-router-dom';

import { ProtectedRoute, PublicOnlyRoute } from '@/features/auth/components/ProtectedRoute';
import { LoginPage, RegisterPage } from '@/features/auth/pages';
import { DashboardPage, DashboardSectionPage } from '@/features/dashboard/pages';
import { routePaths, routeSegments } from '@/shared/config/routes';
import DashboardLayout from '@/shared/layouts/DashboardLayout';
import UserLayout from '@/shared/layouts/UserLayout';
import NotFoundPage from '@/shared/pages/NotFoundPage';

const routes: RouteObject[] = [
  {
    path: routePaths.home,
    element: <PublicOnlyRoute />,
    children: [
      {
        element: <UserLayout />,
        children: [
          {
            index: true,
            element: <Navigate replace to={routePaths.auth.login} />,
          },
          {
            path: routeSegments.auth.login,
            element: <LoginPage />,
          },
          {
            path: routeSegments.auth.register,
            element: <RegisterPage />,
          },
        ],
      },
    ],
  },
  {
    path: routeSegments.dashboard.home,
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
          {
            path: routeSegments.dashboard.shipments,
            element: (
              <DashboardSectionPage
                description="Track every shipment, review delivery progress, and organize movement history from one place."
                title="Shipments"
              />
            ),
          },
          {
            path: routeSegments.dashboard.services,
            element: (
              <DashboardSectionPage
                description="List service offerings, explain delivery options, and keep logistics products easy to browse."
                title="Our Services"
              />
            ),
          },
          {
            path: routeSegments.dashboard.notifications,
            element: (
              <DashboardSectionPage
                description="Review alerts, delivery updates, and account activity in a dedicated notifications view."
                title="Notifications"
              />
            ),
          },
          {
            path: routeSegments.dashboard.wallet,
            element: (
              <DashboardSectionPage
                description="Manage balances, funding activity, and payment history for operations and customers."
                title="Wallet"
              />
            ),
          },
          {
            path: routeSegments.dashboard.addresses,
            element: (
              <DashboardSectionPage
                description="Store, edit, and organize sender and receiver addresses for faster shipment creation."
                title="My Addresses"
              />
            ),
          },
          {
            path: routeSegments.dashboard.invite,
            element: (
              <DashboardSectionPage
                description="Share referral links, track rewards, and manage growth campaigns for your logistics network."
                title="Invite & Earn"
              />
            ),
          },
          {
            path: routeSegments.dashboard.help,
            element: (
              <DashboardSectionPage
                description="Provide support resources, help articles, and guidance for customers and internal users."
                title="Help Center"
              />
            ),
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

export const AppRouter = () => useRoutes(routes);
