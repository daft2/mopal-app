/**
 * Data Seeding Service
 * Seeds the SQLite database with initial Pal data
 */

import databaseService from './DatabaseService';
import { SEED_PALS, SEED_BREEDING_COMBOS } from './seedData';

class DataSeedService {
  /**
   * Seed the database with initial data
   */
  async seedDatabase(): Promise<void> {
    console.log('Starting database seeding...');

    try {
      // Seed Pals
      for (const palData of SEED_PALS) {
        await this.seedPal(palData);
      }

      // Seed breeding combinations
      for (const combo of SEED_BREEDING_COMBOS) {
        await databaseService.insertBreedingCombo(combo);
      }

      // Set metadata
      await databaseService.setMetadata('data_version', '1.0.0');
      await databaseService.setMetadata('last_seed_date', new Date().toISOString());
      await databaseService.setMetadata('pal_count', String(SEED_PALS.length));

      console.log(`Database seeded successfully with ${SEED_PALS.length} Pals`);
    } catch (error) {
      console.error('Failed to seed database:', error);
      throw error;
    }
  }

  /**
   * Seed a single Pal with all related data
   */
  private async seedPal(palData: typeof SEED_PALS[0]): Promise<void> {
    // Insert main Pal record
    await databaseService.upsertPal(palData.pal);

    // Insert related data
    await databaseService.insertPalTypes(palData.pal.id, palData.types);
    await databaseService.insertPalSuitability(palData.pal.id, palData.suitability);
    await databaseService.insertPalSkills(palData.pal.id, palData.skills);
    await databaseService.insertPalDrops(palData.pal.id, palData.drops);
    await databaseService.insertPalAura(palData.pal.id, palData.aura);
    await databaseService.insertPalLocations(palData.pal.id, palData.locations);
  }

  /**
   * Check if database needs initial seeding
   */
  async needsSeeding(): Promise<boolean> {
    return databaseService.needsSeeding();
  }

  /**
   * Get current data version
   */
  async getDataVersion(): Promise<string | null> {
    return databaseService.getMetadata('data_version');
  }
}

export const dataSeedService = new DataSeedService();
export default dataSeedService;
