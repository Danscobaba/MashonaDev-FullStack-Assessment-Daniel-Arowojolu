import { useState } from 'react';
import {
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from '@/features/auth/context/useAuth';
import { routePaths } from '@/shared/config/routes';
import {
  dashboardPrimaryNavigation,
  dashboardSecondaryNavigation,
} from '@/shared/config/navigation';

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { logout, session } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const user = session?.user;
  const userInitials = `${user?.firstName?.[0] ?? 'F'}${user?.lastName?.[0] ?? 'L'}`;
  const dashboardNavigation = [
    ...dashboardPrimaryNavigation,
    ...dashboardSecondaryNavigation,
  ];
  const activeNavigationItem =
    [...dashboardNavigation]
      .sort((left, right) => right.to.length - left.to.length)
      .find((item) => pathname === item.to || pathname.startsWith(`${item.to}/`)) ??
    dashboardPrimaryNavigation[0];

  const renderNavigationItem = (item: (typeof dashboardNavigation)[number]) => {
    const Icon = item.icon;

    return (
      <NavLink
        key={item.label}
        className={({ isActive }) =>
          `flex items-center gap-3 no-underline rounded-[10px] px-4 py-3 text-[13px] font-medium transition ${isActive
            ? 'bg-primary text-white shadow-[0_12px_30px_rgba(44,47,85,0.18)]'
            : 'text-[#5c6070] hover:bg-[#f4f6fb] hover:text-[#2b2f3a]'
          }`
        }
        onClick={() => setIsSidebarOpen(false)}
        to={item.to}
      >
        {({ isActive }) => (
          <>
            <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-current'}`} />
            <span className={isActive ? 'text-white' : 'text-current'}>
              {item.label}
            </span>
          </>
        )}
      </NavLink>
    );
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white px-4 py-6">
      <nav className="space-y-2 pt-8">
        {dashboardPrimaryNavigation.map(renderNavigationItem)}
      </nav>

      <div className="mt-8 space-y-2 border-t border-[#f0f2f7] pt-6">
        {dashboardSecondaryNavigation.map(renderNavigationItem)}
      </div>

      <div className="mt-auto space-y-5 pt-6">
        <div className="flex items-center gap-3 border-t border-[#f0f2f7] pt-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[linear-gradient(180deg,#ffd8c5_0%,#f3a57d_100%)] text-[13px] font-semibold text-white">
            {userInitials}
          </div>

          <div>
            <p className="text-[12px] font-medium text-[#5c6070]">
              {user?.firstName ?? 'Firstname'}
            </p>
            <p className="text-[12px] font-medium text-[#5c6070]">
              {user?.lastName ?? 'Lastname'}
            </p>
          </div>
        </div>

        <button
          className="flex items-center gap-3 px-2 text-[13px] font-medium text-[#60667a] transition hover:text-[#2b2f3a]"
          onClick={() => {
            logout();
            navigate(routePaths.auth.login, { replace: true });
          }}
          type="button"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="hidden border-r border-[#ececf3] bg-white lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#ececf3] bg-white px-4 py-4 lg:hidden">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#afb5c4]">
              Mashona
            </p>
            <p className="text-[16px] font-semibold text-[#222222]">
              {activeNavigationItem.label}
            </p>
          </div>

          <button
            aria-label="Open navigation"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ececf3] text-[#2c2f55]"
            onClick={() => setIsSidebarOpen(true)}
            type="button"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        {isSidebarOpen ? (
          <div className="fixed inset-0 z-40 lg:hidden">
            <button
              aria-label="Close navigation overlay"
              className="absolute inset-0 bg-black/45"
              onClick={() => setIsSidebarOpen(false)}
              type="button"
            />
            <div className="relative h-full w-[280px] max-w-[85vw] bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#ececf3] px-4 py-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#afb5c4]">
                    Mashona
                  </p>
                  <p className="text-[16px] font-semibold text-[#222222]">Navigation</p>
                </div>

                <button
                  aria-label="Close navigation"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ececf3] text-[#2c2f55]"
                  onClick={() => setIsSidebarOpen(false)}
                  type="button"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {sidebarContent}
            </div>
          </div>
        ) : null}
        <div className="bg-gray-50">
          <Outlet />

        </div>

      </div>
    </div>
  );
};

export default DashboardLayout;
