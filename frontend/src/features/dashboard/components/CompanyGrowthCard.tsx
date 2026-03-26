import { useId, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import type { DashboardGrowth } from '@/features/dashboard/types/dashboard';

type ChartRange = keyof DashboardGrowth;

const chartTabs: ChartRange[] = ['year', 'month', 'week'];

type CompanyGrowthCardProps = {
  growth: DashboardGrowth;
};

const CompanyGrowthCard = ({ growth }: CompanyGrowthCardProps) => {
  const [activeRange, setActiveRange] = useState<ChartRange>('year');
  const chartId = useId().replace(/:/g, '');
  const data = growth[activeRange];
  const max = activeRange === 'year' ? 1000 : 600;
  const ticks = activeRange === 'year' ? [200, 400, 600, 800, 1000] : [0, 150, 300, 450, 600];
  const chartStroke = 'rgba(90, 101, 171, 1)';

  return (
    <article className="rounded-[8px] border border-surface-200 bg-white p-3 shadow-[0_2px_6px_rgba(15,23,42,0.04)] sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <h3 className="pt-1 text-[13px] font-semibold text-ink-600">Company Growth</h3>

        <div className="inline-flex w-full rounded-[6px] border border-surface-200 bg-surface-50 p-[3px] sm:w-auto">
          {chartTabs.map((tab) => (
            <button
              key={tab}
              className={`flex-1 rounded-[4px] px-3 py-1.5 text-[10px] font-semibold capitalize transition sm:min-w-[47px] sm:flex-none ${activeRange === tab
                ? 'bg-white text-ink-400 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                : 'text-ink-100 hover:text-ink-300'
                }`}
              onClick={() => setActiveRange(tab)}
              type="button"
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 h-[220px] w-full px-6 sm:h-[245px] md:h-[270px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <defs>
              <filter id={`${chartId}-line-shadow`} height="200%" width="200%" x="-50%" y="-50%">
                <feDropShadow dx="0" dy="5" floodColor="#2c2f55" floodOpacity="0.16" stdDeviation="5" />
              </filter>
              <linearGradient id={`${chartId}-area-fill`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor={chartStroke} stopOpacity={0.18} />
                <stop offset="100%" stopColor={chartStroke} stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="#eef2f8" strokeDasharray="2 5" vertical={false} />
            <XAxis
              axisLine={true}
              dataKey="label"
              interval={0}
              tick={{ fill: 'rgba(0, 0, 0, 0.7)', fontSize: 11 }}
              tickLine={false}
              tickMargin={10}
            />
            <YAxis
              axisLine={false}
              domain={[0, max]}
              tick={{ fill: 'rgba(0, 0, 0, 0.7)', fontSize: 11 }}
              tickLine={false}
              tickMargin={8}
              ticks={ticks}
              width={30}
            />
            <Tooltip
              contentStyle={{
                border: '1px solid #edf1f8',
                borderRadius: '10px',
                boxShadow: '0 12px 30px rgba(15, 23, 42, 0.08)',
                color: '#31343b',
                fontSize: '12px',
              }}
              cursor={false}
              formatter={(value) => [String(value ?? ''), 'Volume']}
              labelStyle={{ color: '#8f94a3', marginBottom: '4px' }}
            />
            <Area
              activeDot={{ fill: 'rgba(90, 101, 171, 0.2)', r: 4, stroke: '#ffffff', strokeWidth: 2 }}
              connectNulls
              dataKey="value"
              fill={`url(#${chartId}-area-fill)`}
              fillOpacity={1}
              dot={false}
              filter={`url(#${chartId}-line-shadow)`}
              stroke={chartStroke}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.25}
              type="monotone"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
};

export default CompanyGrowthCard;
