import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import type { HourlyTrafficPoint, RoadImpactRecord } from '../../types/traffic';

interface VolumeTimelineChartProps {
  data: HourlyTrafficPoint[];
}

const tooltipStyle: React.CSSProperties = {
  backgroundColor: 'var(--color-bg-glass-strong)',
  borderColor: 'var(--color-border-subtle)',
  borderRadius: 'var(--radius-control)',
  fontSize: 12,
  color: 'var(--color-text-primary)',
};

export const VolumeTimelineChart: React.FC<VolumeTimelineChartProps> = ({ data }) => {
  return (
    <div className="p-card rounded-control bg-bg-surface/80 border border-border-subtle">
      <div className="mb-2">
        <h3 className="text-xs font-semibold text-text-primary">
          Traffic Volume (06:00 – 22:00)
        </h3>
        <p className="text-[11px] text-text-secondary mt-0.5">
          Baseline vs. proposed throughput
        </p>
      </div>

      <div className="h-[190px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="baseVolGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-text-muted)" stopOpacity={0.28} />
                <stop offset="95%" stopColor="var(--color-text-muted)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="modVolGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.32} />
                <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--color-border-subtle)" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="hour"
              stroke="var(--color-text-muted)"
              tick={{ fontSize: 10, fill: 'var(--color-text-secondary)' }}
              tickLine={false}
            />
            <YAxis
              stroke="var(--color-text-muted)"
              tick={{ fontSize: 10, fill: 'var(--color-text-secondary)' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${(Number(v) / 1000).toFixed(0)}k`}
            />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 6 }} />
            <Area
              type="monotone"
              dataKey="baselineVolume"
              name="Baseline"
              stroke="var(--color-text-secondary)"
              strokeWidth={1.75}
              strokeDasharray="4 3"
              fill="url(#baseVolGrad)"
            />
            <Area
              type="monotone"
              dataKey="modifiedVolume"
              name="Proposed"
              stroke="var(--color-accent)"
              strokeWidth={2}
              fill="url(#modVolGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

interface SpeedTransitComparisonChartProps {
  data: HourlyTrafficPoint[];
}

export const SpeedTransitComparisonChart: React.FC<SpeedTransitComparisonChartProps> = ({
  data,
}) => {
  return (
    <div className="p-card rounded-control bg-bg-surface/80 border border-border-subtle">
      <div className="mb-2">
        <h3 className="text-xs font-semibold text-text-primary">
          Bus Travel Time (8 km)
        </h3>
        <p className="text-[11px] text-text-secondary mt-0.5">
          Minutes across peak hours
        </p>
      </div>

      <div className="h-[190px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid stroke="var(--color-border-subtle)" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="hour"
              stroke="var(--color-text-muted)"
              tick={{ fontSize: 10, fill: 'var(--color-text-secondary)' }}
              tickLine={false}
            />
            <YAxis
              stroke="var(--color-text-muted)"
              tick={{ fontSize: 10, fill: 'var(--color-text-secondary)' }}
              tickLine={false}
              axisLine={false}
              unit="m"
            />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 6 }} />
            <Bar
              dataKey="baselineTransitTime"
              name="Baseline"
              fill="var(--color-text-muted)"
              radius={[2, 2, 0, 0]}
              maxBarSize={14}
            />
            <Bar
              dataKey="modifiedTransitTime"
              name="Proposed"
              fill="var(--color-accent)"
              radius={[2, 2, 0, 0]}
              maxBarSize={14}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

interface CongestionDistributionChartProps {
  roadImpacts: RoadImpactRecord[];
}

export const CongestionDistributionChart: React.FC<CongestionDistributionChartProps> = ({
  roadImpacts,
}) => {
  const bucketize = (scores: number[]) => ({
    low: scores.filter((s) => s > 0 && s < 45).length,
    medium: scores.filter((s) => s >= 45 && s < 72).length,
    high: scores.filter((s) => s >= 72).length,
    closed: scores.filter((s) => s === 0).length,
  });

  const baseBuckets = bucketize(roadImpacts.map((r) => r.baselineCongestion));
  const modBuckets = bucketize(roadImpacts.map((r) => r.modifiedCongestion));

  const chartData = [
    { category: 'Free', Baseline: baseBuckets.low, Proposed: modBuckets.low },
    { category: 'Moderate', Baseline: baseBuckets.medium, Proposed: modBuckets.medium },
    { category: 'Congested', Baseline: baseBuckets.high, Proposed: modBuckets.high },
    { category: 'Restricted', Baseline: baseBuckets.closed, Proposed: modBuckets.closed },
  ];

  return (
    <div className="p-card rounded-control bg-bg-surface/80 border border-border-subtle">
      <div className="mb-2">
        <h3 className="text-xs font-semibold text-text-primary">
          Congestion Distribution
        </h3>
        <p className="text-[11px] text-text-secondary mt-0.5">
          Corridors by load band
        </p>
      </div>

      <div className="h-[180px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid stroke="var(--color-border-subtle)" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="category"
              stroke="var(--color-text-muted)"
              tick={{ fontSize: 10, fill: 'var(--color-text-secondary)' }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              stroke="var(--color-text-muted)"
              tick={{ fontSize: 10, fill: 'var(--color-text-secondary)' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 6 }} />
            <Bar dataKey="Baseline" fill="var(--color-text-muted)" radius={[2, 2, 0, 0]} maxBarSize={24} />
            <Bar dataKey="Proposed" fill="var(--color-accent)" radius={[2, 2, 0, 0]} maxBarSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
