'use client';

import { useState } from 'react';
import { CarLog } from '@/lib/types';
import { Search, AlertTriangle, RefreshCw, ChevronLeft, ChevronRight, Download, Filter } from 'lucide-react';

interface HistoryTableProps {
  logs: CarLog[];
  isLoading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  onRefresh: () => void;
  isDemoMode: boolean;
}

export function HistoryTable({
  logs,
  isLoading,
  hasMore,
  onLoadMore,
  onRefresh,
  isDemoMode,
}: HistoryTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSpeedingOnly, setFilterSpeedingOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Filter logs
  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      searchQuery === '' ||
      log.carID.toString().includes(searchQuery) ||
      log.timestamp.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSpeedFilter = !filterSpeedingOnly || log.speed > 60;

    return matchesSearch && matchesSpeedFilter;
  });

  // Calculate local page slice
  const totalFilteredPages = Math.ceil(filteredLogs.length / rowsPerPage) || 1;
  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  return (
    <div className="glass-card rounded-2xl border border-slate-200 dark:border-slate-800/80 overflow-hidden transition-colors duration-200">
      {/* Table Toolbar */}
      <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="w-4 h-4 text-slate-500 dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Car ID or timestamp..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 rounded-xl text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/60 transition-all font-mono"
          />
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-3">
          {/* Speeding filter checkbox */}
          <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/60 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700/60 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors duration-200">
            <input
              type="checkbox"
              checked={filterSpeedingOnly}
              onChange={(e) => {
                setFilterSpeedingOnly(e.target.checked);
                setCurrentPage(1);
              }}
              className="rounded border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-rose-500 focus:ring-rose-500 focus:ring-offset-slate-900"
            />
            <Filter className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" />
            <span>Speed &gt; 60 km/h</span>
          </label>

          {/* Refresh button */}
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="p-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-xl transition duration-200 disabled:opacity-50"
            title="Refresh logs from Firestore"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-cyan-600 dark:text-cyan-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider font-mono transition-colors duration-200">
              <th className="py-3.5 px-4 sm:px-6">Car ID</th>
              <th className="py-3.5 px-4 sm:px-6">Timestamp</th>
              <th className="py-3.5 px-4 sm:px-6">Recorded Speed</th>
              <th className="py-3.5 px-4 sm:px-6">Temperature</th>
              <th className="py-3.5 px-4 sm:px-6">Humidity</th>
              <th className="py-3.5 px-4 sm:px-6">Status Badge</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60 text-sm font-mono transition-colors duration-200">
            {isLoading && logs.length === 0 ? (
              // Skeleton rows
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td className="py-4 px-6"><div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-16"></div></td>
                  <td className="py-4 px-6"><div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-32"></div></td>
                  <td className="py-4 px-6"><div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-20"></div></td>
                  <td className="py-4 px-6"><div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-16"></div></td>
                  <td className="py-4 px-6"><div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-16"></div></td>
                  <td className="py-4 px-6"><div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-24"></div></td>
                </tr>
              ))
            ) : paginatedLogs.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center text-slate-400 dark:text-slate-500 font-sans">
                  No car telemetry logs found matching filter criteria.
                </td>
              </tr>
            ) : (
              paginatedLogs.map((log) => {
                const isSpeeding = log.speed > 60;
                return (
                  <tr
                    key={log.id}
                    className={`transition-colors duration-150 ${
                      isSpeeding ? 'bg-rose-50/45 hover:bg-rose-100/45 dark:bg-rose-950/20 dark:hover:bg-rose-950/30' : 'hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    {/* Car ID */}
                    <td className="py-3.5 px-4 sm:px-6 font-bold text-slate-900 dark:text-white flex items-center gap-2 transition-colors duration-200">
                      <span className="w-2 h-2 rounded-full bg-cyan-550 dark:bg-cyan-400"></span>
                      #CAR-{log.carID}
                    </td>

                    {/* Timestamp */}
                    <td className="py-3.5 px-4 sm:px-6 text-slate-600 dark:text-slate-300 text-xs transition-colors duration-200">
                      {log.timestamp}
                    </td>

                    {/* Speed */}
                    <td className="py-3.5 px-4 sm:px-6 font-bold">
                      <span className={isSpeeding ? 'text-rose-600 dark:text-rose-400 text-base transition-colors duration-200' : 'text-slate-700 dark:text-slate-200 transition-colors duration-200'}>
                        {log.speed.toFixed(1)} km/h
                      </span>
                    </td>

                    {/* Temperature */}
                    <td className="py-3.5 px-4 sm:px-6 text-amber-600 dark:text-amber-300 transition-colors duration-200">
                      {log.temperature.toFixed(1)} °C
                    </td>

                    {/* Humidity */}
                    <td className="py-3.5 px-4 sm:px-6 text-blue-600 dark:text-blue-300 transition-colors duration-200">
                      {log.humidity.toFixed(1)} %
                    </td>

                    {/* Status Badge */}
                    <td className="py-3.5 px-4 sm:px-6">
                      {isSpeeding ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-500/20 border border-rose-200 dark:border-rose-500/40 text-rose-600 dark:text-rose-400 transition-colors duration-200">
                          <AlertTriangle className="w-3 h-3" /> SPEED ALERT
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 transition-colors duration-200">
                          Normal Flow
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-4 bg-slate-100/60 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 transition-colors duration-200">
        <div>
          Showing <span className="font-bold text-slate-850 dark:text-white">{filteredLogs.length > 0 ? (currentPage - 1) * rowsPerPage + 1 : 0}</span> to{' '}
          <span className="font-bold text-slate-850 dark:text-white">
            {Math.min(currentPage * rowsPerPage, filteredLogs.length)}
          </span>{' '}
          of <span className="font-bold text-slate-850 dark:text-white">{filteredLogs.length}</span> entries (Total Loaded: {logs.length})
        </div>

        <div className="flex items-center space-x-3">
          {hasMore && (
            <button
              onClick={onLoadMore}
              disabled={isLoading}
              className="px-3.5 py-1.5 rounded-lg bg-cyan-50 hover:bg-cyan-100 text-cyan-700 border border-cyan-200 dark:bg-cyan-500/10 dark:hover:bg-cyan-500/20 dark:text-cyan-300 dark:border-cyan-500/30 text-xs font-semibold transition duration-200 disabled:opacity-50"
            >
              {isLoading ? 'Loading...' : 'Load More from Firestore (+20)'}
            </button>
          )}

          <div className="flex items-center space-x-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-transparent disabled:opacity-40 hover:bg-slate-200 dark:hover:bg-slate-700 transition duration-200"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-transparent rounded-lg text-slate-700 dark:text-slate-200 font-mono font-bold transition-all duration-200">
              {currentPage} / {totalFilteredPages}
            </span>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalFilteredPages, p + 1))}
              disabled={currentPage >= totalFilteredPages}
              className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-transparent disabled:opacity-40 hover:bg-slate-200 dark:hover:bg-slate-700 transition duration-200"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
