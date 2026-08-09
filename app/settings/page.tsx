'use client';

import { Header } from '@/components/Header';
import { isFirebaseConfigured } from '@/lib/firebase';
import { Settings, Cpu, Database, CheckCircle2, ShieldCheck, Lock, Activity, Radio, Server } from 'lucide-react';

export default function SettingsPage() {
  const isConfigured = isFirebaseConfigured();

  return (
    <div className="flex-1 flex flex-col pb-12">
      <Header />

      <main className="p-4 sm:p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5 transition-colors duration-200">
            <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-600 dark:text-cyan-400" /> System & Telemetry Overview
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 transition-colors duration-200">
            ESP32 Node configuration, security protocols, and Firebase database schema
          </p>
        </div>

        {/* Configuration Status Hero */}
        <div className={`glass-card rounded-2xl p-5 sm:p-6 border transition-colors duration-200 ${isConfigured ? 'border-emerald-250 dark:border-emerald-500/40 bg-emerald-50/30 dark:bg-emerald-500/5' : 'border-amber-250 dark:border-amber-500/40 bg-amber-50/30 dark:bg-amber-500/5'}`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3.5">
              <div className={`p-3 rounded-2xl border transition-colors duration-200 ${isConfigured ? 'bg-emerald-100 border-emerald-250 text-emerald-700 dark:bg-emerald-500/20 dark:border-emerald-500/40 dark:text-emerald-400' : 'bg-amber-100 border-amber-250 text-amber-700 dark:bg-amber-500/20 dark:border-amber-500/40 dark:text-amber-450'}`}>
                {isConfigured ? <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" /> : <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8" />}
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white transition-colors duration-200">
                  {isConfigured ? 'Firebase Telemetry Active' : 'Demo Telemetry Stream'}
                </h3>
                <p className="text-xs text-slate-650 dark:text-slate-300 mt-0.5 font-mono transition-colors duration-200">
                  {isConfigured
                    ? 'Connected to Firebase Realtime Database & Firestore services.'
                    : 'Operating with simulated real-time ESP32 sensor telemetry.'}
                </p>
              </div>
            </div>

            <span className={`text-xs font-mono font-bold px-3 py-1.5 rounded-xl border transition-colors duration-200 ${isConfigured ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/40' : 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/40'}`}>
              {isConfigured ? 'SECURE LIVE STREAM' : 'DEMO MODE'}
            </span>
          </div>
        </div>

        {/* Security & Access Protection Card */}
        <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 space-y-3 transition-colors duration-200">
          <div className="flex items-center space-x-2.5 text-emerald-600 dark:text-emerald-400 font-bold text-sm sm:text-base transition-colors duration-200">
            <Lock className="w-5 h-5" />
            <span>Security & Credential Management</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 transition-colors duration-200">
            For security compliance, all API keys, database tokens, and secret parameters are stored securely inside environment variables and server configuration. Credentials are masked from client UI views.
          </p>
          <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400 font-mono bg-slate-50 dark:bg-slate-900/90 p-3 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors duration-200">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>Status: Environment Secrets Loaded & Masked</span>
          </div>
        </div>

        {/* Database Schema & Integration Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Schema Card 1: RTDB */}
          <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
            <div className="flex items-center space-x-2 text-cyan-600 dark:text-cyan-400 font-bold text-sm sm:text-base mb-3 transition-colors duration-200">
              <Database className="w-5 h-5" />
              <span>1. Realtime Database Path</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 transition-colors duration-200">
              Real-time telemetry payload node updated by ESP32 sensors.
            </p>

            <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 space-y-2 transition-colors duration-200">
              <div className="text-emerald-600 dark:text-emerald-400 font-bold">Path: /latest_reading</div>
              <pre className="text-cyan-700 dark:text-cyan-300 overflow-x-auto">
{`{
  "carCount": 15,
  "speed": 45.5,
  "temperature": 28.0,
  "humidity": 65.0,
  "timestamp": "2026-07-19 12:00:28"
}`}
              </pre>
            </div>
          </div>

          {/* Schema Card 2: Firestore */}
          <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
            <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-bold text-sm sm:text-base mb-3 transition-colors duration-200">
              <Cpu className="w-5 h-5" />
              <span>2. Firestore Logs Collection</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 transition-colors duration-200">
              Historical records collection containing individual vehicle detections.
            </p>

            <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 space-y-2 transition-colors duration-200">
              <div className="text-cyan-600 dark:text-cyan-400 font-bold">Collection: car_logs</div>
              <pre className="text-blue-700 dark:text-blue-300 overflow-x-auto">
{`{
  "carID": 101,
  "speed": 62.3,
  "temperature": 27.5,
  "humidity": 60.0,
  "timestamp": "2026-07-19 12:00:28"
}`}
              </pre>
            </div>
          </div>
        </div>

        {/* Hardware Node Specifications */}
        <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800/80 space-y-4 transition-colors duration-200">
          <div className="flex items-center space-x-2 text-slate-900 dark:text-white font-bold text-sm sm:text-base transition-colors duration-200">
            <Server className="w-5 h-5 text-cyan-605 dark:text-cyan-400" />
            <span>Hardware Node Specifications</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
            <div className="bg-slate-100/50 dark:bg-slate-900/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors duration-200">
              <div className="text-slate-500 dark:text-slate-400 mb-1 transition-colors duration-200">Microcontroller</div>
              <div className="font-bold text-slate-800 dark:text-white transition-colors duration-200">ESP32 dual-core 240MHz</div>
            </div>
            <div className="bg-slate-100/50 dark:bg-slate-900/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors duration-200">
              <div className="text-slate-500 dark:text-slate-400 mb-1 transition-colors duration-200">Sensors</div>
              <div className="font-bold text-slate-800 dark:text-white transition-colors duration-200">IR Radar + DHT22 Temp/Humidity</div>
            </div>
            <div className="bg-slate-100/50 dark:bg-slate-900/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors duration-200">
              <div className="text-slate-500 dark:text-slate-400 mb-1 transition-colors duration-200">Wireless Interface</div>
              <div className="font-bold text-slate-800 dark:text-white transition-colors duration-200">802.11 b/g/n Wi-Fi 2.4GHz</div>
            </div>
            <div className="bg-slate-100/50 dark:bg-slate-900/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors duration-200">
              <div className="text-slate-500 dark:text-slate-400 mb-1 transition-colors duration-200">Polling Rate</div>
              <div className="font-bold text-emerald-600 dark:text-emerald-400 transition-colors duration-200">1000ms Real-Time</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
