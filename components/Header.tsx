'use client';

import { useState, useEffect } from 'react';
import { Wifi, Clock, Sparkles, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

interface HeaderProps {
  isOnline?: boolean;
  isDemoMode?: boolean;
  onToggleDemo?: () => void;
}

export function Header({ isOnline = true, isDemoMode = false, onToggleDemo }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState<string>('');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 transition-colors duration-200">
      {/* Left side title & online badge */}
      <div className="flex flex-wrap items-center gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
            Traffic & Weather Monitoring Station
          </h2>
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-mono">Node ID: ESP32-TW-0819 • Gate A</p>
        </div>

        {/* Live Status Indicator */}
        <div className="flex items-center space-x-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-[11px] font-medium">
          <span className="pulse-green"></span>
          <span>System Online</span>
        </div>
      </div>

      {/* Right side status / controls */}
      <div className="flex items-center space-x-3 text-xs">
        {/* Clock widget */}
        <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 dark:bg-slate-800/60 dark:border-slate-700/50 dark:text-slate-300 font-mono text-[11px] transition-colors duration-200">
          <Clock className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
          <span>{currentTime || '12:00:00'} UTC</span>
        </div>

        {/* Stream mode badge */}
        {onToggleDemo && (
          <button
            onClick={onToggleDemo}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-semibold border transition-all text-[11px] ${
              isDemoMode
                ? 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100 dark:bg-amber-500/10 dark:border-amber-500/40 dark:text-amber-300 dark:hover:bg-amber-500/20'
                : 'bg-cyan-50 border-cyan-200 text-cyan-700 hover:bg-cyan-100 dark:bg-cyan-500/10 dark:border-cyan-500/40 dark:text-cyan-300 dark:hover:bg-cyan-500/20'
            }`}
            title="Toggle telemetry mode"
          >
            {isDemoMode ? (
              <>
                <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>Demo Data</span>
              </>
            ) : (
              <>
                <Wifi className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>Live Data</span>
              </>
            )}
          </button>
        )}

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="flex items-center justify-center p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700/50 dark:text-slate-300 dark:hover:bg-slate-800 transition-all duration-200"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-3.5 h-3.5 text-amber-500 hover:text-amber-400" />
          ) : (
            <Moon className="w-3.5 h-3.5 text-indigo-600 hover:text-indigo-500" />
          )}
        </button>
      </div>
    </header>
  );
}

