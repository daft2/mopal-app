/**
 * Database Hook
 * Provides database functionality to React components
 */

import { useState, useEffect, useCallback } from 'react';
import { databaseService, dataSeedService, apiSyncService } from '../database';
import { Pal } from '../types';

interface UseDatabaseReturn {
  isReady: boolean;
  isLoading: boolean;
  error: string | null;
  // Pal operations
  getAllPals: (options?: {
    element?: string;
    rarity?: number;
    search?: string;
    workSkill?: string;
    workSkillLevel?: number;
    sortBy?: 'id' | 'name' | 'rarity';
    sortOrder?: 'asc' | 'desc';
    limit?: number;
    offset?: number;
  }) => Promise<Pal[]>;
  getPalById: (id: number) => Promise<Pal | null>;
  getPalByKey: (key: string) => Promise<Pal | null>;
  searchPals: (query: string) => Promise<Pal[]>;
  getPalCount: () => Promise<number>;
  // Breeding operations
  getBreedingResult: (parent1Id: number, parent2Id: number) => Promise<Pal | null>;
  getBreedingCombosForPal: (palId: number) => Promise<Array<{ parent1: Pal; parent2: Pal }>>;
  // Item operations
  getAllItems: (options?: { search?: string }) => Promise<Array<{ name: string; palCount: number }>>;
  getPalsByItemDrop: (itemName: string) => Promise<Array<{ pal: Pal; dropRate: number; minQty: number; maxQty: number }>>;
  getItemCount: () => Promise<number>;
  // Sync operations
  syncFromApi: () => Promise<{ success: boolean; palsUpdated: number; error?: string }>;
  getLastSyncDate: () => Promise<string | null>;
  needsSync: () => Promise<boolean>;
}

export function useDatabase(): UseDatabaseReturn {
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize database on mount
  useEffect(() => {
    const initDatabase = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Initialize database
        await databaseService.initialize();

        // Check if seeding is needed
        const needsSeeding = await dataSeedService.needsSeeding();
        if (needsSeeding) {
          console.log('Database needs seeding...');
          await dataSeedService.seedDatabase();
        }

        setIsReady(true);
      } catch (err) {
        console.error('Database initialization failed:', err);
        setError(err instanceof Error ? err.message : 'Failed to initialize database');
      } finally {
        setIsLoading(false);
      }
    };

    initDatabase();

    // Cleanup on unmount
    return () => {
      // Note: We don't close the database here as it might be used by other components
    };
  }, []);

  // Pal operations
  const getAllPals = useCallback(async (options?: {
    element?: string;
    rarity?: number;
    search?: string;
    workSkill?: string;
    workSkillLevel?: number;
    sortBy?: 'id' | 'name' | 'rarity';
    sortOrder?: 'asc' | 'desc';
    limit?: number;
    offset?: number;
  }): Promise<Pal[]> => {
    if (!isReady) return [];
    return databaseService.getAllPals(options);
  }, [isReady]);

  const getPalById = useCallback(async (id: number): Promise<Pal | null> => {
    if (!isReady) return null;
    return databaseService.getPalById(id);
  }, [isReady]);

  const getPalByKey = useCallback(async (key: string): Promise<Pal | null> => {
    if (!isReady) return null;
    return databaseService.getPalByKey(key);
  }, [isReady]);

  const searchPals = useCallback(async (query: string): Promise<Pal[]> => {
    if (!isReady) return [];
    return databaseService.searchPals(query);
  }, [isReady]);

  const getPalCount = useCallback(async (): Promise<number> => {
    if (!isReady) return 0;
    return databaseService.getPalCount();
  }, [isReady]);

  // Breeding operations
  const getBreedingResult = useCallback(async (parent1Id: number, parent2Id: number): Promise<Pal | null> => {
    if (!isReady) return null;
    return databaseService.getBreedingResult(parent1Id, parent2Id);
  }, [isReady]);

  const getBreedingCombosForPal = useCallback(async (palId: number): Promise<Array<{ parent1: Pal; parent2: Pal }>> => {
    if (!isReady) return [];
    return databaseService.getBreedingCombosForPal(palId);
  }, [isReady]);

  // Item operations
  const getAllItems = useCallback(async (options?: { search?: string }): Promise<Array<{ name: string; palCount: number }>> => {
    if (!isReady) return [];
    return databaseService.getAllItems(options);
  }, [isReady]);

  const getPalsByItemDrop = useCallback(async (itemName: string): Promise<Array<{ pal: Pal; dropRate: number; minQty: number; maxQty: number }>> => {
    if (!isReady) return [];
    return databaseService.getPalsByItemDrop(itemName);
  }, [isReady]);

  const getItemCount = useCallback(async (): Promise<number> => {
    if (!isReady) return 0;
    return databaseService.getItemCount();
  }, [isReady]);

  // Sync operations
  const syncFromApi = useCallback(async (): Promise<{ success: boolean; palsUpdated: number; error?: string }> => {
    if (!isReady) {
      return { success: false, palsUpdated: 0, error: 'Database not ready' };
    }
    return apiSyncService.syncFromApi();
  }, [isReady]);

  const getLastSyncDate = useCallback(async (): Promise<string | null> => {
    if (!isReady) return null;
    return apiSyncService.getLastSyncDate();
  }, [isReady]);

  const needsSync = useCallback(async (): Promise<boolean> => {
    if (!isReady) return false;
    return apiSyncService.needsSync();
  }, [isReady]);

  return {
    isReady,
    isLoading,
    error,
    getAllPals,
    getPalById,
    getPalByKey,
    searchPals,
    getPalCount,
    getBreedingResult,
    getBreedingCombosForPal,
    getAllItems,
    getPalsByItemDrop,
    getItemCount,
    syncFromApi,
    getLastSyncDate,
    needsSync,
  };
}

export default useDatabase;
