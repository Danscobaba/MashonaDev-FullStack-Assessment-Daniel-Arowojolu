import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { useAuth } from '@/features/auth/context/useAuth';
import { getDashboardData } from '@/features/dashboard/api/dashboardApi';
import DashboardHero from '@/features/dashboard/components/DashboardHero';
import CompanyGrowthCard from '@/features/dashboard/components/CompanyGrowthCard';
import OverviewCards from '@/features/dashboard/components/OverviewCards';
import ShipmentCard from '@/features/dashboard/components/ShipmentCard';
import type { DashboardPayload } from '@/features/dashboard/types/dashboard';
import { getApiErrorMessage, isApiStatus } from '@/shared/lib/api/getApiErrorMessage';
import { Button } from '@/shared/ui/Button';

const DashboardPage = () => {
  const [dashboardData, setDashboardData] = useState<DashboardPayload | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { logout, setSession, session } = useAuth();
  const token = session?.token;

  useEffect(() => {
    if (!token) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    const loadDashboard = async () => {
      try {
        const payload = await getDashboardData();

        if (!isMounted) {
          return;
        }

        setDashboardData(payload);
        setSession({
          token,
          user: payload.user,
        });
        setErrorMessage(null);
      } catch (error) {
        if (!isMounted) {
          return;
        }

        const message = getApiErrorMessage(error, 'Unable to load dashboard data right now.');

        if (isApiStatus(error, 401)) {
          logout();
          return;
        }

        setErrorMessage(message);
        toast.error(message);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void loadDashboard();

    return () => {
      isMounted = false;
    };
  }, [logout, setSession, token]);

  return (
    <div className="min-h-screen">
      <header className="border-b border-surface-200 bg-white px-4 py-5 sm:px-6 lg:px-8 xl:px-10">
        <h1 className="text-[20px] font-semibold tracking-[-0.03em] text-ink-700">
          Invite &amp; Earn
        </h1>
        <p className="mt-1 text-[11px] leading-5 text-[#a7adbb]">
          Keep track of your addresses, location updates, Edit, Delete, Update and see all your saved addresses.
        </p>
      </header>

      <main className=" px-4 py-4 sm:px-6 sm:py-5 lg:px-8 xl:px-10 xl:pb-8">
        <DashboardHero />

        <section className="mt-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-[20px] font-medium tracking-[-0.03em] text-gray-700">
              Overview
            </h2>

            <label className="inline-flex w-full items-center justify-between rounded-[8px] border border-white/10 bg-white px-3 py-2 text-[12px] font-medium text-[#5c6070] sm:w-auto">
              <select
                aria-label="Overview range"
                className="ml-2 bg-transparent text-[12px] font-medium text-[#5c6070] outline-none"
                defaultValue="This Month"
              >
                <option>This Month</option>
                <option>Last Month</option>
                <option>This Year</option>
              </select>
            </label>
          </div>

          <div className="mt-4">
            {dashboardData ? (
              <OverviewCards overview={dashboardData.overview} />
            ) : (
              <div className="rounded-[12px] bg-white p-6 text-sm text-ink-300 shadow-card">
                {isLoading ? 'Loading overview...' : errorMessage ?? 'No overview data available.'}
              </div>
            )}
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-[20px] font-medium tracking-[-0.03em] text-white/75">
              Recent shipment
            </h2>

            <Button className="h-8 rounded-[8px] bg-white px-4 text-[11px] text-[#5c6070] shadow-none hover:bg-surface-50" type="button">
              See All
            </Button>
          </div>

          <div className="mt-4">
            {dashboardData ? (
              <CompanyGrowthCard growth={dashboardData.growth} />
            ) : (
              <div className="rounded-[12px] bg-white p-6 text-sm text-ink-300 shadow-card">
                {isLoading ? 'Loading company growth...' : errorMessage ?? 'No growth data available.'}
              </div>
            )}
          </div>

          <div className="mt-4 space-y-4">
            {dashboardData?.shipments.map((shipment) => (
              <ShipmentCard key={`${shipment.trackingId}-${shipment.status}`} shipment={shipment} />
            ))}

            {!dashboardData && !isLoading ? (
              <div className="rounded-[12px] bg-white p-6 text-sm text-ink-300 shadow-card">
                {errorMessage ?? 'No shipment data available.'}
              </div>
            ) : null}
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
