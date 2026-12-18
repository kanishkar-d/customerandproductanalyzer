'use client';

import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import type { DnaMetric } from '@/types/review';

export function ReviewDNAChart({ data }: { data: DnaMetric[] }) {
  return (
    <div className="h-[250px] sm:h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="76%" data={data}>
          <PolarGrid stroke="#c2b8a3" strokeDasharray="3 3" />
          <PolarAngleAxis
            dataKey="metric"
            tick={{
              fill: '#171512',
              fontSize: 11,
              fontWeight: 600,
              fontFamily: 'var(--font-mono), monospace',
            }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={false}
            axisLine={false}
          />
          <Radar
            name="Product DNA"
            dataKey="score"
            stroke="#9b2226"
            strokeWidth={2}
            fill="#1d3557"
            fillOpacity={0.28}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
