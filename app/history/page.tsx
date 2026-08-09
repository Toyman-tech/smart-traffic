'use client';

import { Header } from '@/components/Header';
import { HistoryTable } from '@/components/HistoryTable';
import { useHistoricalLogs } from '@/hooks/useHistoricalLogs';
import { History, ShieldAlert, Car, TrendingUp } from 'lucide-react';

export default function HistoryPage() {
  const {
    logs,
    isLoading,
    error,
    hasMore,
    loadMore,
    refreshLogs,
    isDemoMode,
  } = useHistoricalLogs();

  const speedingCount = logs.filter((l) => l.speed > 60).length;
  const avgSpeed = logs.length > 0
    ? (logs.reduce((acc, l) => acc + l.speed, 0) / logs.length).toFixed(1)
    : '0';

  return (
    <div className="flex-1 flex flex-col pb-12 w-full min-w-0">
      {/* Header */}
      <Header isDemoMode={isDemoMode} />

      <main className="p-3 sm:p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full min-w-0">
        {/* Page Title & Summary Cards */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5 transition-colors duration-200">
              <History className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-600 dark:text-cyan-400" /> Historical Traffic & Weather Logs
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 transition-colors duration-200">
              Firestore document records from <code className="text-cyan-700 bg-slate-100 px-1 py-0.5 rounded dark:bg-transparent dark:text-cyan-300 font-mono">car_logs</code> collection ordered by timestamp desc
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:flex items-center gap-3 text-xs font-mono w-full sm:w-auto">
            <div className="glass-card px-3.5 py-2 rounded-xl flex items-center space-x-2 border border-cyan-200 bg-cyan-50/20 dark:border-cyan-500/20 dark:bg-cyan-500/5 transition-colors duration-200">
              <Car className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
              <div>
                <div className="text-slate-500 dark:text-slate-400 text-[10px] transition-colors duration-200">TOTAL RECORDED</div>
                <div className="font-bold text-slate-900 dark:text-white transition-colors duration-200">{logs.length} Vehicles</div>
              </div>
            </div>

            <div className="glass-card px-3.5 py-2 rounded-xl flex items-center space-x-2 border border-emerald-200 bg-emerald-50/20 dark:border-emerald-500/20 dark:bg-emerald-500/5 transition-colors duration-200">
              <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 animate-pulse" />
              <div>
                <div className="text-slate-500 dark:text-slate-400 text-[10px] transition-colors duration-200">AVG LOGGED SPEED</div>
                <div className="font-bold text-slate-900 dark:text-white transition-colors duration-200">{avgSpeed} km/h</div>
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 glass-card px-3.5 py-2 rounded-xl flex items-center space-x-2 border border-rose-200 bg-rose-50/30 dark:border-rose-500/30 dark:bg-rose-500/10 transition-colors duration-200">
              <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
              <div>
                <div className="text-rose-600 dark:text-rose-300 text-[10px] transition-colors duration-200">SPEED VIOLATIONS</div>
                <div className="font-bold text-rose-700 dark:text-rose-400 transition-colors duration-200">{speedingCount} Cases</div>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-4 text-xs text-rose-300 font-mono">
            <strong>Stream Warning:</strong> {error}
          </div>
        )}

        {/* History Table */}
        <HistoryTable
          logs={logs}
          isLoading={isLoading}
          hasMore={hasMore}
          onLoadMore={loadMore}
          onRefresh={refreshLogs}
          isDemoMode={isDemoMode}
        />
      </main>
    </div>
  );
}
