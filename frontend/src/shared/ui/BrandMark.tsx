import { Link } from 'react-router-dom';

import { routePaths } from '@/shared/config/routes';

type BrandMarkProps = {
  tone?: 'dark' | 'light';
};

export const BrandMark = ({ tone = 'dark' }: BrandMarkProps) => {
  const eyebrowClassName =
    tone === 'light' ? 'text-white/70' : 'text-brand-600';
  const titleClassName =
    tone === 'light' ? 'text-white' : 'text-slate-950';

  return (
    <Link className="inline-flex items-center gap-3" to={routePaths.home}>
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600 text-sm font-bold tracking-[0.18em] text-white shadow-lg shadow-brand-600/25">
        ML
      </span>

      <span className="flex flex-col">
        <span className={`text-sm font-semibold uppercase tracking-[0.24em] ${eyebrowClassName}`}>
          Mashona
        </span>
        <span className={`text-base font-semibold tracking-tight ${titleClassName}`}>
          Logistics Portal
        </span>
      </span>
    </Link>
  );
};
