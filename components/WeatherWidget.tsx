'use client';

import { Thermometer, Droplets, CloudSun } from 'lucide-react';

interface WeatherWidgetProps {
  temperature?: number;
  humidity?: number;
  isLoading?: boolean;
}

export function WeatherWidget({ temperature = 25, humidity = 60, isLoading = false }: WeatherWidgetProps) {
  if (isLoading) {
    return (
      <div className="glass-card rounded-2xl p-5 animate-pulse h-48 border border-slate-200 dark:border-slate-800">
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-36 mb-4"></div>
        <div className="h-24 bg-slate-200/40 dark:bg-slate-800/40 rounded-xl"></div>
      </div>
    );
  }

  // Assess weather condition based on readings
  const getConditionText = (t: number, h: number) => {
    if (t > 30) return { label: 'Hot & Dry', color: 'text-amber-600 dark:text-amber-400' };
    if (h > 75) return { label: 'Humid / Rain Risk', color: 'text-blue-600 dark:text-blue-400' };
    return { label: 'Optimal Operational Range', color: 'text-emerald-600 dark:text-emerald-400' };
  };

  const condition = getConditionText(temperature, humidity);

  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800/80 flex flex-col justify-between transition-colors duration-200">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <CloudSun className="w-5 h-5 text-amber-500 dark:text-amber-400" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white tracking-wide transition-colors duration-200">Environment Telemetry</h4>
          </div>
          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors duration-200 ${condition.color}`}>
            {condition.label}
          </span>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 transition-colors duration-200">
          Local ambient atmospheric condition recorded by ESP32 sensors
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Temperature gauge */}
        <div className="bg-slate-100/50 dark:bg-slate-800/50 rounded-xl p-3.5 border border-slate-200 dark:border-slate-700/50 transition-colors duration-200">
          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 text-xs mb-1 transition-colors duration-200">
            <Thermometer className="w-4 h-4 text-amber-500 dark:text-amber-400" />
            <span>Temperature</span>
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white transition-colors duration-200">
            {temperature.toFixed(1)} <span className="text-sm font-normal text-amber-500 dark:text-amber-400">°C</span>
          </div>
          {/* Visual bar */}
          <div className="w-full bg-slate-200 dark:bg-slate-700/60 h-1.5 rounded-full mt-2.5 overflow-hidden transition-colors duration-200">
            <div
              className="bg-gradient-to-r from-amber-500 to-rose-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, Math.max(0, (temperature / 50) * 100))}%` }}
            />
          </div>
        </div>

        {/* Humidity gauge */}
        <div className="bg-slate-100/50 dark:bg-slate-800/50 rounded-xl p-3.5 border border-slate-200 dark:border-slate-700/50 transition-colors duration-200">
          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 text-xs mb-1 transition-colors duration-200">
            <Droplets className="w-4 h-4 text-blue-500 dark:text-blue-400" />
            <span>Humidity</span>
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white transition-colors duration-200">
            {humidity.toFixed(1)} <span className="text-sm font-normal text-blue-500 dark:text-blue-400">%</span>
          </div>
          {/* Visual bar */}
          <div className="w-full bg-slate-200 dark:bg-slate-700/60 h-1.5 rounded-full mt-2.5 overflow-hidden transition-colors duration-200">
            <div
              className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, Math.max(0, humidity))}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

