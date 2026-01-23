/**
 * API Sync Service
 * Syncs data from the Palworld Paldex API for online updates
 * API Source: https://github.com/mlg404/palworld-paldex-api
 */

import databaseService from './DatabaseService';
import { PalRecord, PalSuitabilityRecord, PalSkillRecord, PalDropRecord, PalAuraRecord, PalLocationRecord } from './schema';

// API Configuration - Using raw GitHub JSON for reliability
const API_JSON_URL = 'https://raw.githubusercontent.com/mlg404/palworld-paldex-api/main/src/pals.json';

// API Response is a direct array of Pals from GitHub raw JSON

interface ApiPal {
  id: number;
  key: string;
  image: string;
  name: string;
  wiki: string;
  types: string[];
  imageWiki: string;
  suitability: Array<{
    type: string;
    image: string;
    level: number;
  }>;
  drops: string[];
  aura: {
    name: string;
    description: string;
    tech: string | null;
  };
  description: string;
  skills: Array<{
    level: number;
    name: string;
    type: string;
    cooldown: number;
    power: number;
    description: string;
  }>;
  stats: {
    hp: number;
    attack: number;
    defense: number;
    speed: number;
    stamina: number;
    support: number;
  };
  asset: string;
  genus: string;
  rarity: number;
  price: number;
  size: string;
  breeding: {
    rank: number;
    order: number;
    child_eligible: boolean;
    male_probability: number;
  };
}

class ApiSyncService {
  private isOnline = true;

  /**
   * Check if the device is online
   */
  async checkOnlineStatus(): Promise<boolean> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const response = await fetch(API_JSON_URL, {
        method: 'HEAD',
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      this.isOnline = response.ok;
      return this.isOnline;
    } catch {
      this.isOnline = false;
      return false;
    }
  }

  /**
   * Fetch all Pals from the GitHub raw JSON
   */
  async fetchAllPals(): Promise<ApiPal[]> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout

      const response = await fetch(API_JSON_URL, {
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data: ApiPal[] = await response.json();
      console.log(`Fetched ${data.length} Pals from API`);
      return data;
    } catch (error) {
      console.error('Failed to fetch Pals:', error);
      throw error;
    }
  }

  /**
   * Sync data from the API to the local database
   */
  async syncFromApi(): Promise<{ success: boolean; palsUpdated: number; error?: string }> {
    try {
      const isOnline = await this.checkOnlineStatus();

      if (!isOnline) {
        return {
          success: false,
          palsUpdated: 0,
          error: 'No internet connection. Using offline data.',
        };
      }

      console.log('Starting API sync...');
      const apiPals = await this.fetchAllPals();

      if (apiPals.length === 0) {
        return {
          success: false,
          palsUpdated: 0,
          error: 'No data received from API.',
        };
      }

      let palsUpdated = 0;

      // Process in batches with transaction to avoid database locking
      const batchSize = 10;
      for (let i = 0; i < apiPals.length; i += batchSize) {
        const batch = apiPals.slice(i, i + batchSize);

        try {
          await databaseService.withTransaction(async () => {
            for (const apiPal of batch) {
              await this.syncPal(apiPal);
              palsUpdated++;
            }
          });
          console.log(`Synced batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(apiPals.length / batchSize)}`);
        } catch (error) {
          console.error(`Failed to sync batch starting at ${i}:`, error);
        }

        // Small delay between batches to prevent locking
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      // Update sync metadata
      await databaseService.setMetadata('last_sync_date', new Date().toISOString());
      await databaseService.setMetadata('api_pal_count', String(palsUpdated));

      console.log(`API sync completed. ${palsUpdated} Pals updated.`);

      return {
        success: true,
        palsUpdated,
      };
    } catch (error) {
      console.error('API sync failed:', error);
      return {
        success: false,
        palsUpdated: 0,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  /**
   * Sync a single Pal from API data
   */
  private async syncPal(apiPal: ApiPal): Promise<void> {
    // Convert API data to database format
    const palRecord: PalRecord = {
      id: apiPal.id,
      key: apiPal.key,
      name: apiPal.name,
      description: apiPal.description,
      wiki_url: apiPal.wiki,
      image_url: apiPal.imageWiki || apiPal.image,
      asset: apiPal.asset,
      genus: apiPal.genus,
      rarity: apiPal.rarity,
      price: apiPal.price,
      size: apiPal.size,
      hp: apiPal.stats.hp,
      attack: apiPal.stats.attack,
      defense: apiPal.stats.defense,
      speed: apiPal.stats.speed,
      stamina: apiPal.stats.stamina,
      support: apiPal.stats.support,
      food: 3, // Default, not in API
      breeding_rank: apiPal.breeding.rank,
      breeding_order: apiPal.breeding.order,
      breeding_child_eligible: apiPal.breeding.child_eligible ? 1 : 0,
      breeding_male_probability: apiPal.breeding.male_probability,
    };

    // Insert Pal
    await databaseService.upsertPal(palRecord);

    // Insert types
    await databaseService.insertPalTypes(apiPal.id, apiPal.types);

    // Insert suitability
    const suitability: PalSuitabilityRecord[] = apiPal.suitability.map((s) => ({
      pal_id: apiPal.id,
      type: s.type.toLowerCase(),
      level: s.level,
    }));
    await databaseService.insertPalSuitability(apiPal.id, suitability);

    // Insert skills
    const skills: PalSkillRecord[] = apiPal.skills.map((s) => ({
      pal_id: apiPal.id,
      skill_name: s.name,
      skill_type: s.type.toLowerCase(),
      level: s.level,
      power: s.power,
      cooldown: s.cooldown,
      description: s.description,
    }));
    await databaseService.insertPalSkills(apiPal.id, skills);

    // Insert drops
    const drops: PalDropRecord[] = apiPal.drops.map((itemName) => ({
      pal_id: apiPal.id,
      item_name: itemName,
      drop_rate: 100, // Default, not in API
      min_quantity: 1,
      max_quantity: 2,
    }));
    await databaseService.insertPalDrops(apiPal.id, drops);

    // Insert aura
    const aura: PalAuraRecord = {
      pal_id: apiPal.id,
      name: apiPal.aura.name,
      description: apiPal.aura.description,
      tech: apiPal.aura.tech || undefined,
    };
    await databaseService.insertPalAura(apiPal.id, aura);
  }

  /**
   * Get last sync date
   */
  async getLastSyncDate(): Promise<string | null> {
    return databaseService.getMetadata('last_sync_date');
  }

  /**
   * Check if sync is needed (older than 24 hours)
   */
  async needsSync(): Promise<boolean> {
    const lastSync = await this.getLastSyncDate();

    if (!lastSync) return true;

    const lastSyncDate = new Date(lastSync);
    const now = new Date();
    const hoursSinceSync = (now.getTime() - lastSyncDate.getTime()) / (1000 * 60 * 60);

    return hoursSinceSync > 24;
  }
}

export const apiSyncService = new ApiSyncService();
export default apiSyncService;
