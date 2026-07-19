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
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
              <History className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" /> Historical Traffic & Weather Logs
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Firestore document records from <code className="text-cyan-300 font-mono">car_logs</code> collection ordered by timestamp desc
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:flex items-center gap-3 text-xs font-mono w-full sm:w-auto">
            <div className="glass-card px-3.5 py-2 rounded-xl flex items-center space-x-2 border border-slate-800">
              <Car className="w-4 h-4 text-cyan-400 shrink-0" />
              <div>
                <div className="text-slate-400 text-[10px]">TOTAL RECORDED</div>
                <div className="font-bold text-white">{logs.length} Vehicles</div>
              </div>
            </div>

            <div className="glass-card px-3.5 py-2 rounded-xl flex items-center space-x-2 border border-slate-800">
              <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <div className="text-slate-400 text-[10px]">AVG LOGGED SPEED</div>
                <div className="font-bold text-white">{avgSpeed} km/h</div>
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 glass-card px-3.5 py-2 rounded-xl flex items-center space-x-2 border border-rose-500/30 bg-rose-500/10">
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
              <div>
                <div className="text-rose-300 text-[10px]">SPEED VIOLATIONS</div>
                <div className="font-bold text-rose-400">{speedingCount} Cases</div>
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
