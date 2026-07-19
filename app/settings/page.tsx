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
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
            <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" /> System & Telemetry Overview
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            ESP32 Node configuration, security protocols, and Firebase database schema
          </p>
        </div>

        {/* Configuration Status Hero */}
        <div className={`glass-card rounded-2xl p-5 sm:p-6 border ${isConfigured ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-amber-500/40 bg-amber-500/5'}`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3.5">
              <div className={`p-3 rounded-2xl border ${isConfigured ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' : 'bg-amber-500/20 border-amber-500/40 text-amber-400'}`}>
                {isConfigured ? <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" /> : <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8" />}
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {isConfigured ? 'Firebase Telemetry Active' : 'Demo Telemetry Stream'}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5 font-mono">
                  {isConfigured
                    ? 'Connected to Firebase Realtime Database & Firestore services.'
                    : 'Operating with simulated real-time ESP32 sensor telemetry.'}
                </p>
              </div>
            </div>

            <span className={`text-xs font-mono font-bold px-3 py-1.5 rounded-xl border ${isConfigured ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border-amber-500/40'}`}>
              {isConfigured ? 'SECURE LIVE STREAM' : 'DEMO MODE'}
            </span>
          </div>
        </div>

        {/* Security & Access Protection Card */}
        <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-3">
          <div className="flex items-center space-x-2.5 text-emerald-400 font-bold text-sm sm:text-base">
            <Lock className="w-5 h-5 text-emerald-400" />
            <span>Security & Credential Management</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300">
            For security compliance, all API keys, database tokens, and secret parameters are stored securely inside environment variables and server configuration. Credentials are masked from client UI views.
          </p>
          <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono bg-slate-900/90 p-3 rounded-xl border border-slate-800">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Status: Environment Secrets Loaded & Masked</span>
          </div>
        </div>

        {/* Database Schema & Integration Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Schema Card 1: RTDB */}
          <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-800/80">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold text-sm sm:text-base mb-3">
              <Database className="w-5 h-5" />
              <span>1. Realtime Database Path</span>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              Real-time telemetry payload node updated by ESP32 sensors.
            </p>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 space-y-2">
              <div className="text-emerald-400 font-bold">Path: /latest_reading</div>
              <pre className="text-cyan-300 overflow-x-auto">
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
          <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-800/80">
            <div className="flex items-center space-x-2 text-blue-400 font-bold text-sm sm:text-base mb-3">
              <Cpu className="w-5 h-5" />
              <span>2. Firestore Logs Collection</span>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              Historical records collection containing individual vehicle detections.
            </p>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 space-y-2">
              <div className="text-cyan-400 font-bold">Collection: car_logs</div>
              <pre className="text-blue-300 overflow-x-auto">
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
        <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-800/80 space-y-4">
          <div className="flex items-center space-x-2 text-white font-bold text-sm sm:text-base">
            <Server className="w-5 h-5 text-cyan-400" />
            <span>Hardware Node Specifications</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
            <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
              <div className="text-slate-400 mb-1">Microcontroller</div>
              <div className="font-bold text-white">ESP32 dual-core 240MHz</div>
            </div>
            <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
              <div className="text-slate-400 mb-1">Sensors</div>
              <div className="font-bold text-white">IR Radar + DHT22 Temp/Humidity</div>
            </div>
            <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
              <div className="text-slate-400 mb-1">Wireless Interface</div>
              <div className="font-bold text-white">802.11 b/g/n Wi-Fi 2.4GHz</div>
            </div>
            <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
              <div className="text-slate-400 mb-1">Polling Rate</div>
              <div className="font-bold text-emerald-400">1000ms Real-Time</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
