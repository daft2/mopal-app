/**
 * Database Service for SQLite operations
 * Provides offline-first data storage for the Palworld database
 */

import * as SQLite from 'expo-sqlite';
import {
  DATABASE_NAME,
  CREATE_TABLES_SQL,
  DROP_TABLES_SQL,
  PalRecord,
  PalTypeRecord,
  PalSuitabilityRecord,
  PalSkillRecord,
  PalDropRecord,
  PalAuraRecord,
  PalLocationRecord,
  BreedingComboRecord,
  AppMetadataRecord,
} from './schema';
import { Pal, PalElement, PalSkill, ItemDrop, MapLocation, WorkSuitability } from '../types';

class DatabaseService {
  private db: SQLite.SQLiteDatabase | null = null;
  private isInitialized = false;

  /**
   * Initialize the database connection and create tables
   */
  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      this.db = await SQLite.openDatabaseAsync(DATABASE_NAME);

      // Enable foreign keys
      await this.db.execAsync('PRAGMA foreign_keys = ON;');

      // Create tables
      await this.db.execAsync(CREATE_TABLES_SQL);

      this.isInitialized = true;
      console.log('Database initialized successfully');
    } catch (error) {
      console.error('Failed to initialize database:', error);
      throw error;
    }
  }

  /**
   * Get the database instance
   */
  getDb(): SQLite.SQLiteDatabase {
    if (!this.db) {
      throw new Error('Database not initialized. Call initialize() first.');
    }
    return this.db;
  }

  /**
   * Reset the database (drop and recreate all tables)
   */
  async resetDatabase(): Promise<void> {
    const db = this.getDb();
    await db.execAsync(DROP_TABLES_SQL);
    await db.execAsync(CREATE_TABLES_SQL);
    console.log('Database reset successfully');
  }

  /**
   * Close the database connection
   */
  async close(): Promise<void> {
    if (this.db) {
      await this.db.closeAsync();
      this.db = null;
      this.isInitialized = false;
    }
  }

  /**
   * Run operations within a transaction
   */
  async withTransaction<T>(operation: () => Promise<T>): Promise<T> {
    const db = this.getDb();
    await db.execAsync('BEGIN TRANSACTION');
    try {
      const result = await operation();
      await db.execAsync('COMMIT');
      return result;
    } catch (error) {
      await db.execAsync('ROLLBACK');
      throw error;
    }
  }

  // ==================== PAL OPERATIONS ====================

  /**
   * Insert or update a Pal record
   */
  async upsertPal(pal: PalRecord): Promise<number> {
    const db = this.getDb();

    const result = await db.runAsync(
      `INSERT OR REPLACE INTO pals (
        id, key, name, description, wiki_url, image_url, asset, genus,
        rarity, price, size, hp, attack, defense, speed, stamina, support, food,
        breeding_rank, breeding_order, breeding_child_eligible, breeding_male_probability,
        updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
      [
        pal.id, pal.key, pal.name, pal.description ?? null, pal.wiki_url ?? null, pal.image_url ?? null,
        pal.asset ?? null, pal.genus ?? null, pal.rarity, pal.price, pal.size ?? null,
        pal.hp, pal.attack, pal.defense, pal.speed, pal.stamina, pal.support, pal.food,
        pal.breeding_rank, pal.breeding_order, pal.breeding_child_eligible, pal.breeding_male_probability,
      ]
    );

    return result.lastInsertRowId;
  }

  /**
   * Get a Pal by ID with all related data
   */
  async getPalById(id: number): Promise<Pal | null> {
    const db = this.getDb();

    const palRow = await db.getFirstAsync<PalRecord>(
      'SELECT * FROM pals WHERE id = ?',
      [id]
    );

    if (!palRow) return null;

    return this.hydratePal(palRow);
  }

  /**
   * Get a Pal by key with all related data
   */
  async getPalByKey(key: string): Promise<Pal | null> {
    const db = this.getDb();

    const palRow = await db.getFirstAsync<PalRecord>(
      'SELECT * FROM pals WHERE key = ?',
      [key]
    );

    if (!palRow) return null;

    return this.hydratePal(palRow);
  }

  /**
   * Get all Pals with optional filters
   */
  async getAllPals(options?: {
    element?: string;
    rarity?: number;
    search?: string;
    workSkill?: string;
    workSkillLevel?: number;
    sortBy?: 'id' | 'name' | 'rarity';
    sortOrder?: 'asc' | 'desc';
    limit?: number;
    offset?: number;
  }): Promise<Pal[]> {
    const db = this.getDb();

    let query = 'SELECT DISTINCT p.* FROM pals p';
    const params: any[] = [];
    const conditions: string[] = [];
    const joins: string[] = [];

    if (options?.element && options.element !== 'all') {
      joins.push('LEFT JOIN pal_types pt ON p.id = pt.pal_id');
      conditions.push('pt.type = ?');
      params.push(options.element);
    }

    if (options?.workSkill && options.workSkill !== 'all') {
      joins.push('LEFT JOIN pal_suitability ps ON p.id = ps.pal_id');
      conditions.push('ps.type = ? AND ps.level >= ?');
      params.push(options.workSkill);
      params.push(options.workSkillLevel || 1);
    }

    if (options?.rarity && options.rarity > 0) {
      conditions.push('p.rarity = ?');
      params.push(options.rarity);
    }

    if (options?.search) {
      conditions.push('(p.name LIKE ? OR p.description LIKE ?)');
      const searchTerm = `%${options.search}%`;
      params.push(searchTerm, searchTerm);
    }

    if (joins.length > 0) {
      query += ' ' + joins.join(' ');
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    // Sorting
    const sortColumn = options?.sortBy === 'name' ? 'p.name' : options?.sortBy === 'rarity' ? 'p.rarity' : 'p.id';
    const sortOrder = options?.sortOrder === 'desc' ? 'DESC' : 'ASC';
    query += ` ORDER BY ${sortColumn} ${sortOrder}`;

    if (options?.limit) {
      query += ' LIMIT ?';
      params.push(options.limit);

      if (options?.offset) {
        query += ' OFFSET ?';
        params.push(options.offset);
      }
    }

    const rows = await db.getAllAsync<PalRecord>(query, params);

    // Process sequentially to avoid SQLite statement conflicts
    const pals: Pal[] = [];
    for (const row of rows) {
      const pal = await this.hydratePal(row);
      pals.push(pal);
    }
    return pals;
  }

  /**
   * Get total count of Pals
   */
  async getPalCount(): Promise<number> {
    const db = this.getDb();
    const result = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM pals');
    return result?.count || 0;
  }

  /**
   * Search Pals by name, description, or type
   */
  async searchPals(query: string): Promise<Pal[]> {
    return this.getAllPals({ search: query });
  }

  /**
   * Hydrate a Pal record with all related data
   */
  private async hydratePal(palRow: PalRecord): Promise<Pal> {
    const db = this.getDb();

    // Get types
    const types = await db.getAllAsync<PalTypeRecord>(
      'SELECT * FROM pal_types WHERE pal_id = ?',
      [palRow.id]
    );

    // Get suitability
    const suitability = await db.getAllAsync<PalSuitabilityRecord>(
      'SELECT * FROM pal_suitability WHERE pal_id = ?',
      [palRow.id]
    );

    // Get skills
    const skills = await db.getAllAsync<PalSkillRecord>(
      'SELECT * FROM pal_skills WHERE pal_id = ? ORDER BY level',
      [palRow.id]
    );

    // Get drops
    const drops = await db.getAllAsync<PalDropRecord>(
      'SELECT * FROM pal_drops WHERE pal_id = ?',
      [palRow.id]
    );

    // Get aura (partner skill)
    const aura = await db.getFirstAsync<PalAuraRecord>(
      'SELECT * FROM pal_auras WHERE pal_id = ?',
      [palRow.id]
    );

    // Get locations
    const locations = await db.getAllAsync<PalLocationRecord>(
      'SELECT * FROM pal_locations WHERE pal_id = ?',
      [palRow.id]
    );

    // Convert to Pal type
    const workSuitability: WorkSuitability = {
      kindling: 0, watering: 0, planting: 0, electricity: 0,
      handiwork: 0, gathering: 0, lumbering: 0, mining: 0,
      medicine: 0, cooling: 0, transporting: 0, farming: 0,
    };

    for (const suit of suitability) {
      if (suit.type in workSuitability) {
        workSuitability[suit.type as keyof WorkSuitability] = suit.level;
      }
    }

    const rarityMap: Record<number, 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'> = {
      1: 'common',
      2: 'uncommon',
      3: 'rare',
      4: 'epic',
      5: 'legendary',
    };

    return {
      id: palRow.key,
      paldexNumber: palRow.id,
      name: palRow.name,
      description: palRow.description || '',
      elements: types.map((t) => t.type as PalElement),
      stats: {
        hp: palRow.hp,
        attack: palRow.attack,
        defense: palRow.defense,
        stamina: palRow.stamina,
        support: palRow.support,
        speed: palRow.speed,
      },
      workSuitability,
      skills: skills.map((s): PalSkill => ({
        id: `${palRow.key}-skill-${s.level}`,
        name: s.skill_name,
        element: (s.skill_type || 'neutral') as PalElement,
        power: s.power,
        cooldown: s.cooldown,
        description: s.description || '',
      })),
      partnerSkill: {
        name: aura?.name || 'Unknown',
        description: aura?.description || '',
      },
      itemDrops: drops.map((d): ItemDrop => ({
        itemId: d.item_name.toLowerCase().replace(/\s+/g, '-'),
        itemName: d.item_name,
        dropRate: d.drop_rate,
        quantity: { min: d.min_quantity, max: d.max_quantity },
      })),
      mapLocations: locations.map((l): MapLocation => ({
        region: l.region,
        coordinates: { x: l.coord_x || 0, y: l.coord_y || 0 },
        spawnRate: l.spawn_rate as 'common' | 'uncommon' | 'rare',
        timeOfDay: l.time_of_day as 'day' | 'night' | 'any',
      })),
      breedingPower: palRow.breeding_rank,
      rarity: rarityMap[palRow.rarity] || 'common',
      imageUrl: palRow.image_url,
    };
  }

  // ==================== RELATED DATA OPERATIONS ====================

  /**
   * Insert Pal types
   */
  async insertPalTypes(palId: number, types: string[]): Promise<void> {
    const db = this.getDb();

    // Delete existing types
    await db.runAsync('DELETE FROM pal_types WHERE pal_id = ?', [palId]);

    // Insert new types
    for (const type of types) {
      await db.runAsync(
        'INSERT INTO pal_types (pal_id, type) VALUES (?, ?)',
        [palId, type]
      );
    }
  }

  /**
   * Insert Pal suitability
   */
  async insertPalSuitability(palId: number, suitability: PalSuitabilityRecord[]): Promise<void> {
    const db = this.getDb();

    await db.runAsync('DELETE FROM pal_suitability WHERE pal_id = ?', [palId]);

    for (const suit of suitability) {
      if (suit.level > 0) {
        await db.runAsync(
          'INSERT INTO pal_suitability (pal_id, type, level) VALUES (?, ?, ?)',
          [palId, suit.type, suit.level]
        );
      }
    }
  }

  /**
   * Insert Pal skills
   */
  async insertPalSkills(palId: number, skills: PalSkillRecord[]): Promise<void> {
    const db = this.getDb();

    await db.runAsync('DELETE FROM pal_skills WHERE pal_id = ?', [palId]);

    for (const skill of skills) {
      await db.runAsync(
        'INSERT INTO pal_skills (pal_id, skill_name, skill_type, level, power, cooldown, description) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [palId, skill.skill_name, skill.skill_type ?? null, skill.level, skill.power, skill.cooldown, skill.description ?? null]
      );
    }
  }

  /**
   * Insert Pal drops
   */
  async insertPalDrops(palId: number, drops: PalDropRecord[]): Promise<void> {
    const db = this.getDb();

    await db.runAsync('DELETE FROM pal_drops WHERE pal_id = ?', [palId]);

    for (const drop of drops) {
      await db.runAsync(
        'INSERT INTO pal_drops (pal_id, item_name, drop_rate, min_quantity, max_quantity) VALUES (?, ?, ?, ?, ?)',
        [palId, drop.item_name, drop.drop_rate, drop.min_quantity, drop.max_quantity]
      );
    }
  }

  /**
   * Insert Pal aura (partner skill)
   */
  async insertPalAura(palId: number, aura: PalAuraRecord): Promise<void> {
    const db = this.getDb();

    await db.runAsync('DELETE FROM pal_auras WHERE pal_id = ?', [palId]);

    await db.runAsync(
      'INSERT INTO pal_auras (pal_id, name, description, tech) VALUES (?, ?, ?, ?)',
      [palId, aura.name, aura.description ?? null, aura.tech ?? null]
    );
  }

  /**
   * Insert Pal locations
   */
  async insertPalLocations(palId: number, locations: PalLocationRecord[]): Promise<void> {
    const db = this.getDb();

    await db.runAsync('DELETE FROM pal_locations WHERE pal_id = ?', [palId]);

    for (const loc of locations) {
      await db.runAsync(
        'INSERT INTO pal_locations (pal_id, region, coord_x, coord_y, spawn_rate, time_of_day, level_min, level_max, is_boss) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [palId, loc.region, loc.coord_x ?? null, loc.coord_y ?? null, loc.spawn_rate, loc.time_of_day, loc.level_min ?? null, loc.level_max ?? null, loc.is_boss]
      );
    }
  }

  // ==================== BREEDING OPERATIONS ====================

  /**
   * Insert breeding combination
   */
  async insertBreedingCombo(combo: BreedingComboRecord): Promise<void> {
    const db = this.getDb();

    await db.runAsync(
      'INSERT OR REPLACE INTO breeding_combos (parent1_id, parent2_id, child_id, is_special) VALUES (?, ?, ?, ?)',
      [combo.parent1_id, combo.parent2_id, combo.child_id, combo.is_special]
    );
  }

  /**
   * Get breeding result for two parents
   */
  async getBreedingResult(parent1Id: number, parent2Id: number): Promise<Pal | null> {
    const db = this.getDb();

    // Check for special combo (order doesn't matter)
    const combo = await db.getFirstAsync<BreedingComboRecord>(
      `SELECT * FROM breeding_combos
       WHERE (parent1_id = ? AND parent2_id = ?) OR (parent1_id = ? AND parent2_id = ?)`,
      [parent1Id, parent2Id, parent2Id, parent1Id]
    );

    if (combo) {
      return this.getPalById(combo.child_id);
    }

    // Calculate based on breeding power
    const parent1 = await db.getFirstAsync<PalRecord>('SELECT * FROM pals WHERE id = ?', [parent1Id]);
    const parent2 = await db.getFirstAsync<PalRecord>('SELECT * FROM pals WHERE id = ?', [parent2Id]);

    if (!parent1 || !parent2) return null;

    // Formula: ⌊(ParentA Rank + ParentB Rank + 1) / 2⌋
    const childRank = Math.floor((parent1.breeding_rank + parent2.breeding_rank + 1) / 2);

    // Find closest Pal by breeding rank
    const child = await db.getFirstAsync<PalRecord>(
      `SELECT * FROM pals
       WHERE breeding_child_eligible = 1
       ORDER BY ABS(breeding_rank - ?)
       LIMIT 1`,
      [childRank]
    );

    if (!child) return null;

    return this.hydratePal(child);
  }

  /**
   * Get all breeding combinations that produce a specific Pal
   */
  async getBreedingCombosForPal(palId: number): Promise<Array<{ parent1: Pal; parent2: Pal }>> {
    const db = this.getDb();

    const combos = await db.getAllAsync<BreedingComboRecord>(
      'SELECT * FROM breeding_combos WHERE child_id = ?',
      [palId]
    );

    const results: Array<{ parent1: Pal; parent2: Pal }> = [];

    for (const combo of combos) {
      const parent1 = await this.getPalById(combo.parent1_id);
      const parent2 = await this.getPalById(combo.parent2_id);

      if (parent1 && parent2) {
        results.push({ parent1, parent2 });
      }
    }

    return results;
  }

  // ==================== ITEM OPERATIONS ====================

  /**
   * Get all unique items from drops
   */
  async getAllItems(options?: { search?: string }): Promise<Array<{ name: string; palCount: number }>> {
    const db = this.getDb();

    let query = `
      SELECT item_name as name, COUNT(DISTINCT pal_id) as palCount
      FROM pal_drops
    `;
    const params: any[] = [];

    if (options?.search) {
      query += ' WHERE item_name LIKE ?';
      params.push(`%${options.search}%`);
    }

    query += ' GROUP BY item_name ORDER BY item_name';

    const rows = await db.getAllAsync<{ name: string; palCount: number }>(query, params);
    return rows;
  }

  /**
   * Get all Pals that drop a specific item
   */
  async getPalsByItemDrop(itemName: string): Promise<Array<{ pal: Pal; dropRate: number; minQty: number; maxQty: number }>> {
    const db = this.getDb();

    const drops = await db.getAllAsync<PalDropRecord & { pal_name: string }>(
      `SELECT pd.*, p.name as pal_name
       FROM pal_drops pd
       JOIN pals p ON pd.pal_id = p.id
       WHERE pd.item_name = ?
       ORDER BY pd.drop_rate DESC`,
      [itemName]
    );

    const results: Array<{ pal: Pal; dropRate: number; minQty: number; maxQty: number }> = [];

    for (const drop of drops) {
      const pal = await this.getPalById(drop.pal_id);
      if (pal) {
        results.push({
          pal,
          dropRate: drop.drop_rate,
          minQty: drop.min_quantity,
          maxQty: drop.max_quantity,
        });
      }
    }

    return results;
  }

  /**
   * Get total count of unique items
   */
  async getItemCount(): Promise<number> {
    const db = this.getDb();
    const result = await db.getFirstAsync<{ count: number }>(
      'SELECT COUNT(DISTINCT item_name) as count FROM pal_drops'
    );
    return result?.count || 0;
  }

  // ==================== METADATA OPERATIONS ====================

  /**
   * Set app metadata
   */
  async setMetadata(key: string, value: string): Promise<void> {
    const db = this.getDb();

    await db.runAsync(
      'INSERT OR REPLACE INTO app_metadata (key, value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)',
      [key, value]
    );
  }

  /**
   * Get app metadata
   */
  async getMetadata(key: string): Promise<string | null> {
    const db = this.getDb();

    const result = await db.getFirstAsync<AppMetadataRecord>(
      'SELECT * FROM app_metadata WHERE key = ?',
      [key]
    );

    return result?.value || null;
  }

  /**
   * Check if database needs seeding
   */
  async needsSeeding(): Promise<boolean> {
    const count = await this.getPalCount();
    return count === 0;
  }
}

// Export singleton instance
export const databaseService = new DatabaseService();
export default databaseService;
