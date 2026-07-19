'use client';

import { useState, useEffect } from 'react';
import { Wifi, Clock, Sparkles } from 'lucide-react';

interface HeaderProps {
  isOnline?: boolean;
  isDemoMode?: boolean;
  onToggleDemo?: () => void;
}

export function Header({ isOnline = true, isDemoMode = false, onToggleDemo }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState<string>('');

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
    <header className="sticky top-0 z-20 bg-slate-900/80 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
      {/* Left side title & online badge */}
      <div className="flex flex-wrap items-center gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-tight">
            Traffic & Weather Monitoring Station
          </h2>
          <p className="text-[11px] sm:text-xs text-slate-400 font-mono">Node ID: ESP32-TW-0819 • Gate A</p>
        </div>

        {/* Live Status Indicator */}
        <div className="flex items-center space-x-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-medium">
          <span className="pulse-green"></span>
          <span>System Online</span>
        </div>
      </div>

      {/* Right side status / controls */}
      <div className="flex items-center space-x-3 text-xs">
        {/* Clock widget */}
        <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-slate-800/60 border border-slate-700/50 text-slate-300 font-mono text-[11px]">
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
          <span>{currentTime || '12:00:00'} UTC</span>
        </div>

        {/* Stream mode badge */}
        {onToggleDemo && (
          <button
            onClick={onToggleDemo}
            className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg font-semibold border transition-all text-[11px] ${
              isDemoMode
                ? 'bg-amber-500/10 border-amber-500/40 text-amber-300 hover:bg-amber-500/20'
                : 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20'
            }`}
            title="Toggle telemetry mode"
          >
            {isDemoMode ? (
              <>
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>Demo Data</span>
              </>
            ) : (
              <>
                <Wifi className="w-3 h-3 text-cyan-400" />
                <span>Live Data</span>
              </>
            )}
          </button>
        )}
      </div>
    </header>
  );
}
