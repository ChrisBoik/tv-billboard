"use client";

import { useState, useEffect, useCallback } from "react";
import type {
  Employee,
  Bulletin,
  StockData,
  ForexData,
  NewsItem,
} from "@/lib/billboard-types";
import {
  fetchStocks,
  fetchForex,
  fetchNews,
  fetchBirthdays,
  fetchBulletins,
} from "@/lib/api";

interface SlideData {
  employees: Employee[];
  bulletins: Bulletin[];
  stocks: StockData[];
  forex: ForexData[];
  news: NewsItem[];
}

interface UseSlideDataReturn extends SlideData {
  isLoading: boolean;
  error: string | null;
  refresh: () => void;
}

const REFRESH_INTERVAL = 5 * 60 * 1000; // 5 minutes

/**
 * Hook to fetch all slide data via useEffect.
 *
 * - Fetches all data sources on mount
 * - Automatically refreshes every 5 minutes
 * - Provides manual refresh function
 * - Falls back to empty arrays on error
 *
 * Usage in billboard-dashboard:
 *   const { employees, stocks, forex, news, bulletins, isLoading } = useSlideData();
 */
export function useSlideData(): UseSlideDataReturn {
  const [data, setData] = useState<SlideData>({
    employees: [],
    bulletins: [],
    stocks: [],
    forex: [],
    news: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      setError(null);
      const [employees, bulletins, stocks, forex, news] = await Promise.all([
        fetchBirthdays(),
        fetchBulletins(),
        fetchStocks(),
        fetchForex(),
        fetchNews(),
      ]);
      setData({ employees, bulletins, stocks, forex, news });
    } catch (err) {
      console.error("[useSlideData] Failed to fetch data:", err);
      setError(err instanceof Error ? err.message : "Failed to fetch data");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    loadData();
  }, [loadData]);

  // Auto-refresh interval
  useEffect(() => {
    const interval = setInterval(loadData, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [loadData]);

  return {
    ...data,
    isLoading,
    error,
    refresh: loadData,
  };
}
