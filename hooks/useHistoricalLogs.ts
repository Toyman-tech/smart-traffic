'use client';

import { useState, useEffect, useCallback } from 'react';
import { collection, query, orderBy, limit, getDocs, startAfter, QueryDocumentSnapshot, DocumentData } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { CarLog } from '@/lib/types';
import { generateMockHistoricalLogs } from '@/lib/mockData';

export interface UseHistoricalLogsReturn {
  logs: CarLog[];
  isLoading: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => void;
  refreshLogs: () => void;
  isDemoMode: boolean;
  page: number;
  totalPages: number;
  setPage: (page: number) => void;
  pageSize: number;
}

const PAGE_SIZE = 20;

export function useHistoricalLogs(isDemo: boolean = false): UseHistoricalLogsReturn {
  const [logs, setLogs] = useState<CarLog[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastDoc, setLastDoc] = useState<QueryDocumentSnapshot<DocumentData> | null>(null);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [allDemoLogs, setAllDemoLogs] = useState<CarLog[]>([]);

  const isDemoMode = isDemo || !isFirebaseConfigured();

  // Load initial historical logs
  const fetchLogs = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    if (isDemoMode) {
      // Generate demo dataset once
      const mockLogs = generateMockHistoricalLogs(50);
      setAllDemoLogs(mockLogs);
      setLogs(mockLogs.slice(0, PAGE_SIZE));
      setHasMore(mockLogs.length > PAGE_SIZE);
      setIsLoading(false);
      return;
    }

    try {
      const carLogsRef = collection(db, 'car_logs');
      const q = query(carLogsRef, orderBy('timestamp', 'desc'), limit(PAGE_SIZE));
      
      const querySnapshot = await getDocs(q);
      const fetchedLogs: CarLog[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        fetchedLogs.push({
          id: doc.id,
          carID: Number(data.carID) || 0,
          speed: Number(data.speed) || 0,
          temperature: Number(data.temperature) || 0,
          humidity: Number(data.humidity) || 0,
          timestamp: String(data.timestamp || ''),
        });
      });

      setLogs(fetchedLogs);
      setLastDoc(querySnapshot.docs[querySnapshot.docs.length - 1] || null);
      setHasMore(querySnapshot.docs.length >= PAGE_SIZE);
    } catch (err: any) {
      console.error('Error fetching Firestore logs:', err);
      setError(err.message || 'Failed to fetch historical car logs from Firestore');
      // Fallback to mock data if Firestore fails
      const mockLogs = generateMockHistoricalLogs(40);
      setAllDemoLogs(mockLogs);
      setLogs(mockLogs.slice(0, PAGE_SIZE));
    } finally {
      setIsLoading(false);
    }
  }, [isDemoMode]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  // Handle Load More
  const loadMore = async () => {
    if (!hasMore || isLoading) return;

    if (isDemoMode) {
      const nextLogs = allDemoLogs.slice(0, logs.length + PAGE_SIZE);
      setLogs(nextLogs);
      setHasMore(nextLogs.length < allDemoLogs.length);
      return;
    }

    if (!lastDoc) return;

    setIsLoading(true);
    try {
      const carLogsRef = collection(db, 'car_logs');
      const q = query(
        carLogsRef, 
        orderBy('timestamp', 'desc'), 
        startAfter(lastDoc), 
        limit(PAGE_SIZE)
      );

      const querySnapshot = await getDocs(q);
      const fetchedLogs: CarLog[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        fetchedLogs.push({
          id: doc.id,
          carID: Number(data.carID) || 0,
          speed: Number(data.speed) || 0,
          temperature: Number(data.temperature) || 0,
          humidity: Number(data.humidity) || 0,
          timestamp: String(data.timestamp || ''),
        });
      });

      setLogs((prev) => [...prev, ...fetchedLogs]);
      setLastDoc(querySnapshot.docs[querySnapshot.docs.length - 1] || null);
      setHasMore(querySnapshot.docs.length >= PAGE_SIZE);
    } catch (err: any) {
      console.error('Error loading more logs:', err);
      setError(err.message || 'Failed to load more logs');
    } finally {
      setIsLoading(false);
    }
  };

  const totalLogsCount = isDemoMode ? allDemoLogs.length : logs.length;
  const totalPages = Math.ceil(totalLogsCount / PAGE_SIZE) || 1;

  return {
    logs,
    isLoading,
    error,
    hasMore,
    loadMore,
    refreshLogs: fetchLogs,
    isDemoMode,
    page,
    totalPages,
    setPage,
    pageSize: PAGE_SIZE,
  };
}
