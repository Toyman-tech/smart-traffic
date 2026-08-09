'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, History, Settings, Activity, Radio, Cpu, Menu, X, ShieldCheck } from 'lucide-react';

export function Sidebar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    {
      name: 'Real-Time Telemetry',
      href: '/',
      icon: LayoutDashboard,
      badge: 'LIVE',
      badgeColor: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30',
    },
    {
      name: 'Historical Logs',
      href: '/history',
      icon: History,
    },
    {
      name: 'System & Config',
      href: '/settings',
      icon: Settings,
    },
  ];

  return (
    <>
      {/* Mobile Top Navbar (Visible < md screens) */}
      <div className="md:hidden sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between transition-colors duration-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center shadow-md shadow-cyan-500/20">
            <Radio className="w-4 h-4 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="font-bold text-slate-900 dark:text-white tracking-wide text-sm leading-none transition-colors duration-200">ESP32 IoT</h1>
            <p className="text-[10px] text-cyan-600 dark:text-cyan-400 font-mono mt-0.5 transition-colors duration-200">Smart Traffic Monitor</p>
          </div>
        </div>

        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all"
          aria-label="Toggle Navigation Menu"
        >
          {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-[57px] z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 p-4 space-y-3 shadow-2xl animate-in slide-in-from-top-2 transition-colors duration-200">
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-500/20 dark:to-blue-500/10 text-cyan-600 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-500/30 shadow-sm dark:shadow-cyan-500/10'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-600 dark:text-cyan-400' : 'text-slate-400'}`} />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full border ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}

      {/* Desktop Sidebar (Visible >= md screens) */}
      <aside className="hidden md:flex w-64 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/80 dark:border-slate-800/80 min-h-screen flex-col justify-between p-4 sticky top-0 z-30 shrink-0 transition-colors duration-200">
        <div className="space-y-6">
          {/* Brand Header */}
          <div className="flex items-center space-x-3 px-3 py-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Radio className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <h1 className="font-bold text-slate-900 dark:text-white tracking-wide text-base leading-tight transition-colors duration-200">ESP32 IoT Node</h1>
              <p className="text-xs text-cyan-600 dark:text-cyan-400 font-mono flex items-center gap-1 mt-0.5 transition-colors duration-200">
                <Cpu className="w-3 h-3" /> Smart Monitor
              </p>
            </div>
          </div>
 
          {/* Divider */}
          <div className="h-px bg-slate-200 dark:bg-slate-800/80 my-2 transition-colors duration-200" />
 
          {/* Nav Links */}
          <nav className="space-y-1.5">
            <div className="px-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 transition-colors duration-200">
              Navigation
            </div>
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-500/20 dark:to-blue-500/10 text-cyan-600 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-500/30 shadow-sm dark:shadow-cyan-500/10'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-600 dark:text-cyan-400' : 'text-slate-400'}`} />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full border ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* System Status Card in Sidebar bottom */}
        <div className="glass-card rounded-xl p-3.5 border border-slate-200 dark:border-slate-800 text-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1.5 transition-colors duration-200">
              <Activity className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" /> Sensor Status
            </span>
            <span className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-mono transition-colors duration-200">
              <span className="pulse-green w-2 h-2"></span> Active
            </span>
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1 font-mono transition-colors duration-200">
            <div className="flex justify-between">
              <span>Protocol:</span>
              <span className="text-slate-700 dark:text-slate-200">WiFi / MQTT-HTTP</span>
            </div>
            <div className="flex justify-between">
              <span>Sampling:</span>
              <span className="text-slate-700 dark:text-slate-200">1000ms</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
