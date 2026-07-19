'use client';

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import { SpeedHistoryPoint } from '@/lib/types';
import { Gauge, TrendingUp, AlertCircle } from 'lucide-react';

interface SpeedChartProps {
  data: SpeedHistoryPoint[];
  isLoading?: boolean;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const point: SpeedHistoryPoint = payload[0].payload;
    const speedVal = point.speed;
    const isOverLimit = speedVal > 60;

    return (
      <div className="glass-card rounded-xl p-3 border border-slate-700/80 shadow-2xl text-xs font-mono">
        <p className="text-slate-400 mb-1">Time: <span className="text-slate-200 font-bold">{label}</span></p>
        <div className="flex items-center space-x-2">
          <span className="text-slate-300">Speed:</span>
          <span className={`font-bold text-sm ${isOverLimit ? 'text-rose-400' : 'text-cyan-400'}`}>
            {speedVal.toFixed(1)} km/h
          </span>
        </div>
        {point.temperature !== undefined && (
          <div className="text-[11px] text-slate-400 mt-1">
            Temp: {point.temperature}°C | Humidity: {point.humidity}%
          </div>
        )}
        {isOverLimit && (
          <div className="mt-1.5 text-[10px] text-rose-400 font-bold flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> Speed Threshold Exceeded
          </div>
        )}
      </div>
    );
  }
  return null;
};

export function SpeedChart({ data, isLoading = false }: SpeedChartProps) {
  if (isLoading) {
    return (
      <div className="glass-card rounded-2xl p-6 h-80 animate-pulse flex flex-col justify-between">
        <div className="h-5 bg-slate-800 rounded w-48"></div>
        <div className="h-56 bg-slate-800/40 rounded-xl"></div>
      </div>
    );
  }

  const latestSpeed = data.length > 0 ? data[data.length - 1].speed : 0;
  const isHighSpeed = latestSpeed > 60;

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-800/80">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <Gauge className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              Live Vehicle Speed Telemetry (Last 10 Readings)
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time velocity tracking feed with 60 km/h automated threshold alert line
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs font-mono">
          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700/60 text-slate-300">
            <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
            <span>Avg: {(data.reduce((acc, d) => acc + d.speed, 0) / (data.length || 1)).toFixed(1)} km/h</span>
          </div>

          <div
            className={`px-3 py-1 rounded-lg border font-bold flex items-center gap-1.5 ${
              isHighSpeed
                ? 'bg-rose-500/20 text-rose-400 border-rose-500/40 animate-pulse'
                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
            }`}
          >
            <span>{latestSpeed.toFixed(1)} km/h</span>
          </div>
        </div>
      </div>

      {/* Chart container */}
      <div className="h-64 sm:h-72 w-full">
        {data.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-500 text-sm">
            Waiting for telemetry data...
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="speedGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" vertical={false} />

              <XAxis
                dataKey="time"
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                tickLine={false}
                axisLine={{ stroke: '#334155' }}
              />

              <YAxis
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                domain={[0, (dataMax: number) => Math.max(80, Math.ceil(dataMax + 10))]}
                tickLine={false}
                axisLine={{ stroke: '#334155' }}
                unit=" km/h"
              />

              <Tooltip content={<CustomTooltip />} />

              {/* Speed threshold line at 60 km/h */}
              <ReferenceLine
                y={60}
                stroke="#f43f5e"
                strokeDasharray="4 4"
                label={{
                  value: 'Threshold: 60 km/h',
                  fill: '#f43f5e',
                  fontSize: 11,
                  position: 'insideTopRight',
                  fontWeight: 600,
                }}
              />

              <Area
                type="monotone"
                dataKey="speed"
                stroke="#22d3ee"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#speedGradient)"
                activeDot={{ r: 6, fill: '#06b6d4', stroke: '#ffffff', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
