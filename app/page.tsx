'use client';

import { Header } from '@/components/Header';
import { MetricCard } from '@/components/MetricCard';
import { SpeedChart } from '@/components/SpeedChart';
import { WeatherWidget } from '@/components/WeatherWidget';
import { useLiveTelemetry } from '@/hooks/useLiveTelemetry';
import { Car, Gauge, Thermometer, Droplets, AlertTriangle, ShieldCheck, Cpu } from 'lucide-react';

export default function DashboardPage() {
  const {
    latestReading,
    speedHistory,
    isLoading,
    error,
    isDemoMode,
    toggleDemoMode,
    isOnline,
  } = useLiveTelemetry();

  const currentSpeed = latestReading?.speed || 0;
  const isSpeeding = currentSpeed > 60;

  return (
    <div className="flex-1 flex flex-col pb-12 w-full min-w-0">
      {/* Top Navigation Header */}
      <Header
        isOnline={isOnline}
        isDemoMode={isDemoMode}
        onToggleDemo={toggleDemoMode}
      />

      {/* Main Content Body */}
      <main className="p-3 sm:p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full min-w-0">
        {/* Speed Danger Alert Banner when speed > 60 kph */}
        {isSpeeding && (
          <div className="glass-card-danger rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 text-rose-700 dark:text-rose-300 transition-colors duration-200">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 sm:p-3 bg-rose-100 dark:bg-rose-500/30 rounded-xl border border-rose-200 dark:border-rose-500/60 animate-bounce shrink-0 transition-colors duration-200">
                <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-rose-600 dark:text-rose-400" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base tracking-wide flex items-center gap-2 transition-colors duration-200">
                  HIGH SPEED ALERT DETECTED
                </h4>
                <p className="text-xs text-rose-600 dark:text-rose-200 mt-0.5 font-mono transition-colors duration-200">
                  Vehicle velocity of <span className="font-bold underline">{currentSpeed.toFixed(1)} km/h</span> exceeds 60 km/h safety limit at {latestReading?.timestamp || 'now'}.
                </p>
              </div>
            </div>
            <div className="px-3 py-1 rounded-lg bg-rose-100 dark:bg-rose-500/20 border border-rose-200 dark:border-rose-500/40 text-xs font-mono font-bold text-rose-700 dark:text-rose-300 transition-colors duration-200">
              THRESHOLD LIMIT: 60 KM/H
            </div>
          </div>
        )}

        {/* Connection Notice if Demo Mode */}
        {isDemoMode && (
          <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 rounded-2xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-800 dark:text-amber-200 transition-colors duration-200">
            <div className="flex items-center space-x-2.5">
              <span className="w-2 h-2 rounded-full bg-amber-500 dark:bg-amber-400 animate-ping shrink-0"></span>
              <span>
                <strong>Demo Mode Active:</strong> Simulating real-time ESP32 sensor telemetry feed.
              </span>
            </div>
            <button
              onClick={toggleDemoMode}
              className="text-amber-700 dark:text-amber-300 hover:text-amber-900 font-bold hover:underline font-mono transition-colors duration-200"
            >
              Toggle Connection Mode
            </button>
          </div>
        )}

        {error && !isDemoMode && (
          <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 rounded-2xl p-4 text-xs text-rose-600 dark:text-rose-300 font-mono transition-colors duration-200">
            <strong>Stream Warning:</strong> {error}
          </div>
        )}

        {/* Top Row: 4 Hero Metric Widgets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Card 1: Total Cars */}
          <MetricCard
            title="Total Cars"
            value={latestReading?.carCount ?? '--'}
            unit="vehicles"
            icon={Car}
            colorScheme="cyan"
            subtitle="Cumulative count today"
            isLoading={isLoading}
          />

          {/* Card 2: Latest Speed */}
          <MetricCard
            title="Latest Speed"
            value={latestReading ? latestReading.speed.toFixed(1) : '--'}
            unit="km/h"
            icon={Gauge}
            colorScheme={isSpeeding ? 'rose' : 'emerald'}
            isAlert={isSpeeding}
            alertText={isSpeeding ? 'SPEED OVER 60 KM/H LIMIT!' : undefined}
            subtitle={!isSpeeding ? 'Normal traffic pace' : undefined}
            isLoading={isLoading}
          />

          {/* Card 3: Temperature */}
          <MetricCard
            title="Temperature"
            value={latestReading ? latestReading.temperature.toFixed(1) : '--'}
            unit="°C"
            icon={Thermometer}
            colorScheme="amber"
            subtitle="ESP32 DHT22 Ambient sensor"
            isLoading={isLoading}
          />

          {/* Card 4: Humidity */}
          <MetricCard
            title="Humidity"
            value={latestReading ? latestReading.humidity.toFixed(1) : '--'}
            unit="%"
            icon={Droplets}
            colorScheme="blue"
            subtitle="Relative humidity level"
            isLoading={isLoading}
          />
        </div>

        {/* Middle Section: Speed Telemetry Recharts Line Chart */}
        <SpeedChart data={speedHistory} isLoading={isLoading} />

        {/* Bottom Grid: Weather Gauge & Hardware Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weather Widget (2 Cols) */}
          <div className="lg:col-span-2">
            <WeatherWidget
              temperature={latestReading?.temperature}
              humidity={latestReading?.humidity}
              isLoading={isLoading}
            />
          </div>

          {/* Hardware Info Card (1 Col) */}
          <div className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800/80 flex flex-col justify-between text-xs space-y-4 transition-colors duration-200">
            <div>
              <div className="flex items-center space-x-2 text-cyan-600 dark:text-cyan-400 font-bold text-sm mb-2 transition-colors duration-200">
                <Cpu className="w-4 h-4" />
                <span>Node Telemetry Info</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 transition-colors duration-200">
                ESP32 dual-core microcontroller connected to Firebase RTDB node <code className="text-cyan-700 bg-slate-100 px-1 py-0.5 rounded dark:bg-transparent dark:text-cyan-300 font-mono">/latest_reading</code>.
              </p>
            </div>

            <div className="space-y-2 bg-slate-100/50 dark:bg-slate-900/80 p-3 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-[11px] transition-colors duration-200">
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-1 text-slate-500 dark:text-slate-400 transition-colors duration-200">
                <span>RTDB Target:</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">/latest_reading</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-1 text-slate-500 dark:text-slate-400 transition-colors duration-200">
                <span>Firestore Collection:</span>
                <span className="text-cyan-600 dark:text-cyan-400 font-bold">car_logs</span>
              </div>
              <div className="flex justify-between text-slate-500 dark:text-slate-400 transition-colors duration-200">
                <span>Last Pulse:</span>
                <span className="text-slate-700 dark:text-slate-200">{latestReading?.timestamp || 'Waiting...'}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
              <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold transition-colors duration-200">
                <ShieldCheck className="w-3.5 h-3.5" /> Encrypted Protocol
              </span>
              <span className="font-mono text-slate-500">v1.4.0</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
