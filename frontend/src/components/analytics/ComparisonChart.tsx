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

export const VolumeTimelineChart: React.FC<VolumeTimelineChartProps> = ({ data }) => {
  return (
    <div className="p-4 rounded-[6px] bg-[#121B25] border border-[#253341]">
      <div className="flex items-center justify-between mb-3">
        <div>
            <h3 className="text-[13px] font-semibold text-[#E7EDF4]">
            Corridor Traffic Volume Over Time (06:00 – 22:00 IST)
          </h3>
          <p className="text-[12px] text-[#91A0AF] mt-0.5">
            Aggregate network throughput comparing observed baseline against modified scenario
          </p>
        </div>
        <span className="text-[10px] font-mono text-[#6B7E91] uppercase">VEH / HR</span>
      </div>

      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
            <defs>
              <linearGradient id="baseVolGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#64748B" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#64748B" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="modVolGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.32} />
                <stop offset="95%" stopColor="#38BDF8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#263342" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="hour"
              stroke="#6B7E91"
              tick={{ fontSize: 11, fill: '#8A9AAA' }}
              tickLine={false}
            />
            <YAxis
              stroke="#6B7E91"
              tick={{ fontSize: 11, fill: '#8A9AAA' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${(Number(v) / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111820',
                borderColor: '#263342',
                borderRadius: 6,
                fontSize: 12,
                color: '#E8EDF3',
              }}
            />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
            <Area
              type="monotone"
              dataKey="baselineVolume"
              name="Baseline Volume"
              stroke="#8A9AAA"
              strokeWidth={1.75}
              strokeDasharray="4 3"
              fill="url(#baseVolGrad)"
            />
            <Area
              type="monotone"
              dataKey="modifiedVolume"
              name="Modified Scenario"
              stroke="#38BDF8"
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
    <div className="p-4 rounded-[6px] bg-[#121B25] border border-[#253341]">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-[13px] font-semibold text-[#E7EDF4]">
            Before vs. After: City Bus Travel Time (8 km Corridor)
          </h3>
          <p className="text-[12px] text-[#91A0AF] mt-0.5">
            Public bus travel duration across AM and PM demand peaks (lower is better)
          </p>
        </div>
        <span className="text-[10px] font-mono text-[#A78BFA] uppercase">MINUTES</span>
      </div>

      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
            <CartesianGrid stroke="#263342" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="hour"
              stroke="#6B7E91"
              tick={{ fontSize: 11, fill: '#8A9AAA' }}
              tickLine={false}
            />
            <YAxis
              stroke="#6B7E91"
              tick={{ fontSize: 11, fill: '#8A9AAA' }}
              tickLine={false}
              axisLine={false}
              unit="m"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111820',
                borderColor: '#263342',
                borderRadius: 6,
                fontSize: 12,
                color: '#E8EDF3',
              }}
            />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
            <Bar
              dataKey="baselineTransitTime"
              name="Baseline Bus Time"
              fill="#475569"
              radius={[2, 2, 0, 0]}
              maxBarSize={16}
            />
            <Bar
              dataKey="modifiedTransitTime"
              name="Modified Bus Time"
              fill="#A78BFA"
              radius={[2, 2, 0, 0]}
              maxBarSize={16}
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
    {
      category: 'Free Flow (<45%)',
      Baseline: baseBuckets.low,
      Modified: modBuckets.low,
    },
    {
      category: 'Moderate (45-72%)',
      Baseline: baseBuckets.medium,
      Modified: modBuckets.medium,
    },
    {
      category: 'Heavy (>72%)',
      Baseline: baseBuckets.high,
      Modified: modBuckets.high,
    },
    {
      category: 'Closed / Ped',
      Baseline: baseBuckets.closed,
      Modified: modBuckets.closed,
    },
  ];

  return (
    <div className="p-4 rounded-[6px] bg-[#121B25] border border-[#253341]">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-[13px] font-semibold text-[#E7EDF4]">
            Congestion Distribution by Road Segment
          </h3>
          <p className="text-[12px] text-[#91A0AF] mt-0.5">
            Count of monitored corridors in each Volume/Capacity band
          </p>
        </div>
        <span className="text-[10px] font-mono text-[#6B7E91] uppercase">CORRIDORS</span>
      </div>

      <div className="h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
            <CartesianGrid stroke="#263342" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="category"
              stroke="#6B7E91"
              tick={{ fontSize: 11, fill: '#8A9AAA' }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              stroke="#6B7E91"
              tick={{ fontSize: 11, fill: '#8A9AAA' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111820',
                borderColor: '#263342',
                borderRadius: 6,
                fontSize: 12,
                color: '#E8EDF3',
              }}
            />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 6 }} />
            <Bar dataKey="Baseline" fill="#475569" radius={[2, 2, 0, 0]} maxBarSize={28} />
            <Bar dataKey="Modified" fill="#38BDF8" radius={[2, 2, 0, 0]} maxBarSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
