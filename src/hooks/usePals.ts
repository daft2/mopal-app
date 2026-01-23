/**
 * Pals Hook
 * Provides Pal data with caching and filtering
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useDatabase } from './useDatabase';
import { Pal, PalElement } from '../types';

interface UsePalsOptions {
  element?: string;
  rarity?: string;
  search?: string;
  limit?: number;
}

interface UsePalsReturn {
  pals: Pal[];
  isLoading: boolean;
  error: string | null;
  totalCount: number;
  refresh: () => Promise<void>;
  loadMore: () => Promise<void>;
  hasMore: boolean;
}

export function usePals(options: UsePalsOptions = {}): UsePalsReturn {
  const { isReady, getAllPals, getPalCount, error: dbError } = useDatabase();
  const [pals, setPals] = useState<Pal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [offset, setOffset] = useState(0);

  const limit = options.limit || 20;

  // Convert rarity string to number
  const rarityMap: Record<string, number> = {
    common: 1,
    uncommon: 2,
    rare: 3,
    epic: 4,
    legendary: 5,
  };

  const rarityNumber = options.rarity && options.rarity !== 'all'
    ? rarityMap[options.rarity] || 0
    : 0;

  // Fetch pals
  const fetchPals = useCallback(async (resetOffset = false) => {
    if (!isReady) return;

    setIsLoading(true);

    try {
      const currentOffset = resetOffset ? 0 : offset;

      const fetchedPals = await getAllPals({
        element: options.element !== 'all' ? options.element : undefined,
        rarity: rarityNumber || undefined,
        search: options.search || undefined,
        limit,
        offset: currentOffset,
      });

      if (resetOffset) {
        setPals(fetchedPals);
        setOffset(limit);
      } else {
        setPals((prev) => [...prev, ...fetchedPals]);
        setOffset((prev) => prev + limit);
      }

      // Get total count for this filter
      const count = await getPalCount();
      setTotalCount(count);
    } catch (err) {
      console.error('Failed to fetch pals:', err);
    } finally {
      setIsLoading(false);
    }
  }, [isReady, getAllPals, getPalCount, options.element, options.search, rarityNumber, limit, offset]);

  // Initial fetch and refetch on filter change
  useEffect(() => {
    if (isReady) {
      setOffset(0);
      fetchPals(true);
    }
  }, [isReady, options.element, options.rarity, options.search]);

  // Refresh function
  const refresh = useCallback(async () => {
    setOffset(0);
    await fetchPals(true);
  }, [fetchPals]);

  // Load more function
  const loadMore = useCallback(async () => {
    if (!isLoading && pals.length < totalCount) {
      await fetchPals(false);
    }
  }, [fetchPals, isLoading, pals.length, totalCount]);

  const hasMore = useMemo(() => pals.length < totalCount, [pals.length, totalCount]);

  return {
    pals,
    isLoading,
    error: dbError,
    totalCount,
    refresh,
    loadMore,
    hasMore,
  };
}

export default usePals;
