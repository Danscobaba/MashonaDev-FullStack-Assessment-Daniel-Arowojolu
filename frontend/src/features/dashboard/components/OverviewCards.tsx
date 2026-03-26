import { ArrowDown, ArrowUp, Truck, Wallet } from 'lucide-react';

import type {
  DashboardMetricKey,
  DashboardOverview,
} from '@/features/dashboard/types/dashboard';
import { Button } from '@/shared/ui/Button';

type OverviewCardsProps = {
  overview: DashboardOverview;
};

const statCardMeta: Record<
  DashboardMetricKey,
  {
    icon: typeof Truck;
    iconClassName: string;
  }
> = {
  totalExports: {
    icon: ArrowUp,
    iconClassName: 'bg-[#e9fbeb] text-[#7ed985]',
  },
  totalImports: {
    icon: ArrowDown,
    iconClassName: 'bg-[#e7faff] text-[#8fd8f2]',
  },
  totalShipments: {
    icon: Truck,
    iconClassName: 'bg-[#fff5dc] text-[#e8c56a]',
  },
};

const OverviewCards = ({ overview }: OverviewCardsProps) => {
  return (
    <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr_1fr_1fr]">
      <article className="rounded-[12px] bg-dashboard-700 p-5 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium text-white/70">Your Balance</p>
            <p className="mt-3 text-[1.9rem] font-semibold tracking-[-0.03em]">
              {overview.walletBalanceDisplay}
            </p>
          </div>

          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/16">
            <Wallet className="h-5 w-5 text-white" />
          </span>
        </div>

        <Button
          className="mt-4 h-8 rounded-[9px] bg-white px-3 py-2 text-sm font-medium text-primary shadow-none hover:bg-surface-50"
          type="button"
        >
          Fund Wallet
        </Button>
      </article>

      {overview.stats.map((card) => {
        const meta = statCardMeta[card.key];
        const Icon = meta.icon;

        return (
          <div
            key={card.label}
            className="rounded-[12px] bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <span className={`flex h-10 w-10 items-center justify-center rounded-full ${meta.iconClassName}`}>
                <Icon className="h-5 w-5" />
              </span>
            </div>

            <p className="mt-4 text-[11px] font-medium text-[#a8afc2]">{card.label}</p>
            <div className="mt-2 flex items-end gap-2">
              <span className="text-[1.95rem] font-semibold leading-none text-[#31343b]">
                {card.value}
              </span>
              <span className="pb-1 text-[11px] font-semibold text-[#83ce8b]">
                + {card.changePercentage}%
              </span>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Vs last month <span className="font-semibold text-black">{card.comparisonValue}</span>
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default OverviewCards;
