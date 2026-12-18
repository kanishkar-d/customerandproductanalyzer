'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import type { SentimentBucket } from '@/types/review';

const DEFAULT_DATA: SentimentBucket[] = [
  { name: 'Very Pos', value: 45, color: '#1d3557' },
  { name: 'Positive', value: 25, color: '#457b9d' },
  { name: 'Neutral', value: 10, color: '#787064' },
  { name: 'Negative', value: 15, color: '#c1666b' },
  { name: 'Very Neg', value: 5, color: '#9b2226' },
];

export function SentimentDistribution({
  data = DEFAULT_DATA,
}: {
  data?: SentimentBucket[];
}) {
  return (
    <div className="h-[195px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cec5b2" />
          <XAxis
            dataKey="name"
            axisLine={{ stroke: '#171512' }}
            tickLine={false}
            tick={{
              fill: '#171512',
              fontSize: 10,
              fontFamily: 'var(--font-mono), monospace',
            }}
          />
          <YAxis hide />
          <Tooltip
            cursor={{ fill: 'rgba(23,21,18,0.06)' }}
            formatter={(value: number) => [`${value}%`, 'Share']}
            contentStyle={{
              backgroundColor: '#f4efe2',
              borderColor: '#171512',
              borderRadius: '0px',
              color: '#171512',
              fontSize: '12px',
              fontFamily: 'var(--font-mono), monospace',
            }}
          />
          <Bar dataKey="value" radius={[0, 0, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${entry.name}-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
