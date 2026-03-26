import { Navigate, Outlet } from 'react-router-dom';

import { useAuth } from '@/features/auth/context/useAuth';
import { routePaths } from '@/shared/config/routes';

const AuthGateFallback = () => (
  <div className="grid min-h-screen place-items-center bg-white px-6 text-sm font-medium text-ink-300">
    Loading...
  </div>
);

export const ProtectedRoute = () => {
  const { isAuthenticated, isReady } = useAuth();

  if (!isReady) {
    return <AuthGateFallback />;
  }

  if (!isAuthenticated) {
    return <Navigate replace to={routePaths.auth.login} />;
  }

  return <Outlet />;
};

export const PublicOnlyRoute = () => {
  const { isAuthenticated, isReady } = useAuth();

  if (!isReady) {
    return <AuthGateFallback />;
  }

  if (isAuthenticated) {
    return <Navigate replace to={routePaths.dashboard.home} />;
  }

  return <Outlet />;
};
