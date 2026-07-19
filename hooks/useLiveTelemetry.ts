'use client';

import { useState, useEffect, useRef } from 'react';
import { ref, onValue, off } from 'firebase/database';
import { rtdb, isFirebaseConfigured } from '@/lib/firebase';
import { TelemetryReading, SpeedHistoryPoint } from '@/lib/types';
import { generateMockReading } from '@/lib/mockData';

export interface UseLiveTelemetryReturn {
  latestReading: TelemetryReading | null;
  speedHistory: SpeedHistoryPoint[];
  isLoading: boolean;
  error: string | null;
  isDemoMode: boolean;
  toggleDemoMode: () => void;
  isOnline: boolean;
}

export function useLiveTelemetry(): UseLiveTelemetryReturn {
  const [latestReading, setLatestReading] = useState<TelemetryReading | null>(null);
  const [speedHistory, setSpeedHistory] = useState<SpeedHistoryPoint[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(!isFirebaseConfigured());
  const [isOnline, setIsOnline] = useState<boolean>(false);

  const mockTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Helper to push new speed point to rolling 10-item buffer
  const updateSpeedHistory = (reading: TelemetryReading) => {
    // extract HH:mm:ss for chart x-axis display
    const timeLabel = reading.timestamp.split(' ')[1] || reading.timestamp;
    
    setSpeedHistory((prev) => {
      const newPoint: SpeedHistoryPoint = {
        time: timeLabel,
        speed: reading.speed,
        temperature: reading.temperature,
        humidity: reading.humidity,
        carCount: reading.carCount,
      };
      const updated = [...prev, newPoint];
      // Keep only last 10 readings as required by prompt
      return updated.slice(-10);
    });
  };

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    // DEMO / MOCK MODE
    if (isDemoMode) {
      const initial = generateMockReading(15);
      setLatestReading(initial);
      updateSpeedHistory(initial);
      setIsOnline(true);
      setIsLoading(false);

      mockTimerRef.current = setInterval(() => {
        setLatestReading((prev) => {
          const next = generateMockReading(prev?.carCount || 15);
          updateSpeedHistory(next);
          return next;
        });
      }, 3000); // simulate update every 3s

      return () => {
        if (mockTimerRef.current) clearInterval(mockTimerRef.current);
      };
    }

    // LIVE FIREBASE RTDB LISTENERS
    if (!isFirebaseConfigured()) {
      setError('Firebase credentials not set in environment. Falling back to Demo Mode.');
      setIsDemoMode(true);
      setIsLoading(false);
      return;
    }

    try {
      const latestReadingRef = ref(rtdb, 'latest_reading');

      const unsubscribe = onValue(
        latestReadingRef,
        (snapshot) => {
          setIsLoading(false);
          if (snapshot.exists()) {
            const data = snapshot.val() as TelemetryReading;
            setLatestReading(data);
            updateSpeedHistory(data);
            setIsOnline(true);
            setError(null);
          } else {
            setError('No data found at /latest_reading in RTDB');
            setIsOnline(false);
          }
        },
        (err) => {
          console.error('Firebase RTDB Error:', err);
          setError(`Firebase RTDB listener error: ${err.message}`);
          setIsLoading(false);
          setIsOnline(false);
        }
      );

      return () => {
        off(latestReadingRef);
        unsubscribe();
      };
    } catch (e: any) {
      console.error('Firebase initialization error:', e);
      setError(e.message || 'Error connecting to Firebase Realtime Database');
      setIsLoading(false);
      setIsOnline(false);
    }
  }, [isDemoMode]);

  const toggleDemoMode = () => {
    setIsDemoMode((prev) => !prev);
  };

  return {
    latestReading,
    speedHistory,
    isLoading,
    error,
    isDemoMode,
    toggleDemoMode,
    isOnline,
  };
}
