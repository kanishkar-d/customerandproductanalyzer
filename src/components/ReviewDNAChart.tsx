"use client"

import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface DNAMetric {
  metric: string;
  score: number;
}

export function ReviewDNAChart({ data }: { data: DNAMetric[] }) {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#2e2e42" />
          <PolarAngleAxis 
            dataKey="metric" 
            tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 500 }}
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
            stroke="#8A63FF"
            fill="#8A63FF"
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}