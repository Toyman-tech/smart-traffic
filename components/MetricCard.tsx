'use client';

import { LucideIcon, AlertTriangle } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  colorScheme?: 'cyan' | 'rose' | 'amber' | 'blue' | 'emerald';
  isAlert?: boolean;
  alertText?: string;
  subtitle?: string;
  isLoading?: boolean;
}

export function MetricCard({
  title,
  value,
  unit,
  icon: Icon,
  colorScheme = 'cyan',
  isAlert = false,
  alertText,
  subtitle,
  isLoading = false,
}: MetricCardProps) {
  // Theme color maps
  const colorStyles = {
    cyan: {
      border: 'hover:border-cyan-500/40',
      iconBg: 'bg-cyan-50 dark:bg-cyan-500/10 border-cyan-200 dark:border-cyan-500/30 text-cyan-600 dark:text-cyan-400',
      textAccent: 'text-cyan-600 dark:text-cyan-400',
    },
    rose: {
      border: 'hover:border-rose-500/40',
      iconBg: 'bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-400',
      textAccent: 'text-rose-600 dark:text-rose-400',
    },
    amber: {
      border: 'hover:border-amber-500/40',
      iconBg: 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30 text-amber-600 dark:text-amber-400',
      textAccent: 'text-amber-600 dark:text-amber-400',
    },
    blue: {
      border: 'hover:border-blue-500/40',
      iconBg: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400',
      textAccent: 'text-blue-600 dark:text-blue-400',
    },
    emerald: {
      border: 'hover:border-emerald-500/40',
      iconBg: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400',
      textAccent: 'text-emerald-600 dark:text-emerald-400',
    },
  };

  const scheme = colorStyles[colorScheme];

  if (isLoading) {
    return (
      <div className="glass-card rounded-2xl p-5 animate-pulse border border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-24"></div>
          <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
        </div>
        <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded w-20 mb-2"></div>
        <div className="h-3 bg-slate-200/60 dark:bg-slate-800/60 rounded w-32"></div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl p-5 relative overflow-hidden transition-all duration-300 ${
        isAlert
          ? 'glass-card-danger'
          : `glass-card ${scheme.border}`
      }`}
    >
      {/* Top row */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 transition-colors duration-200">
          {title}
        </span>
        <div className={`p-2.5 rounded-xl border ${isAlert ? 'bg-rose-500/20 border-rose-500/50 text-rose-600 dark:text-rose-400 animate-bounce' : scheme.iconBg}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {/* Value row */}
      <div className="flex items-baseline space-x-2 my-1">
        <span
          className={`text-3xl font-extrabold tracking-tight font-mono transition-colors duration-200 ${
            isAlert ? 'text-rose-600 dark:text-rose-400 drop-shadow-none dark:drop-shadow-[0_0_12px_rgba(244,63,94,0.6)]' : 'text-slate-900 dark:text-white'
          }`}
        >
          {value}
        </span>
        {unit && (
          <span className={`text-sm font-semibold transition-colors duration-200 ${isAlert ? 'text-rose-700 dark:text-rose-300' : 'text-slate-500 dark:text-slate-400'}`}>
            {unit}
          </span>
        )}
      </div>

      {/* Bottom Alert / Subtitle */}
      {isAlert && alertText ? (
        <div className="mt-2.5 flex items-center space-x-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2.5 py-1 rounded-lg border border-rose-200 dark:border-rose-800/60 transition-colors duration-200">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          <span>{alertText}</span>
        </div>
      ) : subtitle ? (
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 font-mono transition-colors duration-200">{subtitle}</p>
      ) : null}
    </div>
  );
}

