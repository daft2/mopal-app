/**
 * SQLite Database Schema for Palworld Database
 * Based on the Palworld Paldex API data structure
 */

export const DATABASE_NAME = 'mopal.db';
export const DATABASE_VERSION = 1;

// SQL statements for creating tables
export const CREATE_TABLES_SQL = `
-- Pals main table
CREATE TABLE IF NOT EXISTS pals (
  id INTEGER PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  wiki_url TEXT,
  image_url TEXT,
  asset TEXT,
  genus TEXT,
  rarity INTEGER DEFAULT 1,
  price INTEGER DEFAULT 0,
  size TEXT,
  hp INTEGER DEFAULT 0,
  attack INTEGER DEFAULT 0,
  defense INTEGER DEFAULT 0,
  speed INTEGER DEFAULT 0,
  stamina INTEGER DEFAULT 100,
  support INTEGER DEFAULT 100,
  food INTEGER DEFAULT 0,
  breeding_rank INTEGER DEFAULT 0,
  breeding_order INTEGER DEFAULT 0,
  breeding_child_eligible INTEGER DEFAULT 1,
  breeding_male_probability REAL DEFAULT 0.5,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Pal types/elements table
CREATE TABLE IF NOT EXISTS pal_types (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pal_id INTEGER NOT NULL,
  type TEXT NOT NULL,
  FOREIGN KEY (pal_id) REFERENCES pals(id) ON DELETE CASCADE
);

-- Pal work suitability table
CREATE TABLE IF NOT EXISTS pal_suitability (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pal_id INTEGER NOT NULL,
  type TEXT NOT NULL,
  level INTEGER DEFAULT 0,
  FOREIGN KEY (pal_id) REFERENCES pals(id) ON DELETE CASCADE
);

-- Pal skills table
CREATE TABLE IF NOT EXISTS pal_skills (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pal_id INTEGER NOT NULL,
  skill_name TEXT NOT NULL,
  skill_type TEXT,
  level INTEGER DEFAULT 1,
  power INTEGER DEFAULT 0,
  cooldown INTEGER DEFAULT 0,
  description TEXT,
  FOREIGN KEY (pal_id) REFERENCES pals(id) ON DELETE CASCADE
);

-- Pal drops table
CREATE TABLE IF NOT EXISTS pal_drops (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pal_id INTEGER NOT NULL,
  item_name TEXT NOT NULL,
  drop_rate REAL DEFAULT 100,
  min_quantity INTEGER DEFAULT 1,
  max_quantity INTEGER DEFAULT 1,
  FOREIGN KEY (pal_id) REFERENCES pals(id) ON DELETE CASCADE
);

-- Pal partner skill (aura) table
CREATE TABLE IF NOT EXISTS pal_auras (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pal_id INTEGER UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  tech TEXT,
  FOREIGN KEY (pal_id) REFERENCES pals(id) ON DELETE CASCADE
);

-- Pal spawn locations table
CREATE TABLE IF NOT EXISTS pal_locations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pal_id INTEGER NOT NULL,
  region TEXT NOT NULL,
  coord_x REAL,
  coord_y REAL,
  spawn_rate TEXT DEFAULT 'common',
  time_of_day TEXT DEFAULT 'any',
  level_min INTEGER,
  level_max INTEGER,
  is_boss INTEGER DEFAULT 0,
  FOREIGN KEY (pal_id) REFERENCES pals(id) ON DELETE CASCADE
);

-- Breeding combinations table
CREATE TABLE IF NOT EXISTS breeding_combos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  parent1_id INTEGER NOT NULL,
  parent2_id INTEGER NOT NULL,
  child_id INTEGER NOT NULL,
  is_special INTEGER DEFAULT 0,
  FOREIGN KEY (parent1_id) REFERENCES pals(id) ON DELETE CASCADE,
  FOREIGN KEY (parent2_id) REFERENCES pals(id) ON DELETE CASCADE,
  FOREIGN KEY (child_id) REFERENCES pals(id) ON DELETE CASCADE,
  UNIQUE(parent1_id, parent2_id)
);

-- Items table
CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  key TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT,
  rarity INTEGER DEFAULT 1,
  image_url TEXT
);

-- App metadata table (for sync status, version, etc.)
CREATE TABLE IF NOT EXISTS app_metadata (
  key TEXT PRIMARY KEY,
  value TEXT,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_pals_name ON pals(name);
CREATE INDEX IF NOT EXISTS idx_pals_key ON pals(key);
CREATE INDEX IF NOT EXISTS idx_pals_rarity ON pals(rarity);
CREATE INDEX IF NOT EXISTS idx_pal_types_type ON pal_types(type);
CREATE INDEX IF NOT EXISTS idx_pal_suitability_type ON pal_suitability(type);
CREATE INDEX IF NOT EXISTS idx_breeding_combos_parents ON breeding_combos(parent1_id, parent2_id);
CREATE INDEX IF NOT EXISTS idx_breeding_combos_child ON breeding_combos(child_id);
`;

// SQL for dropping all tables (useful for reset)
export const DROP_TABLES_SQL = `
DROP TABLE IF EXISTS breeding_combos;
DROP TABLE IF EXISTS pal_locations;
DROP TABLE IF EXISTS pal_auras;
DROP TABLE IF EXISTS pal_drops;
DROP TABLE IF EXISTS pal_skills;
DROP TABLE IF EXISTS pal_suitability;
DROP TABLE IF EXISTS pal_types;
DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS app_metadata;
DROP TABLE IF EXISTS pals;
`;

// Types for database records
export interface PalRecord {
  id: number;
  key: string;
  name: string;
  description?: string;
  wiki_url?: string;
  image_url?: string;
  asset?: string;
  genus?: string;
  rarity: number;
  price: number;
  size?: string;
  hp: number;
  attack: number;
  defense: number;
  speed: number;
  stamina: number;
  support: number;
  food: number;
  breeding_rank: number;
  breeding_order: number;
  breeding_child_eligible: number;
  breeding_male_probability: number;
}

export interface PalTypeRecord {
  id?: number;
  pal_id: number;
  type: string;
}

export interface PalSuitabilityRecord {
  id?: number;
  pal_id: number;
  type: string;
  level: number;
}

export interface PalSkillRecord {
  id?: number;
  pal_id: number;
  skill_name: string;
  skill_type?: string;
  level: number;
  power: number;
  cooldown: number;
  description?: string;
}

export interface PalDropRecord {
  id?: number;
  pal_id: number;
  item_name: string;
  drop_rate: number;
  min_quantity: number;
  max_quantity: number;
}

export interface PalAuraRecord {
  id?: number;
  pal_id: number;
  name: string;
  description?: string;
  tech?: string;
}

export interface PalLocationRecord {
  id?: number;
  pal_id: number;
  region: string;
  coord_x?: number;
  coord_y?: number;
  spawn_rate: string;
  time_of_day: string;
  level_min?: number;
  level_max?: number;
  is_boss: number;
}

export interface BreedingComboRecord {
  id?: number;
  parent1_id: number;
  parent2_id: number;
  child_id: number;
  is_special: number;
}

export interface ItemRecord {
  id?: number;
  key: string;
  name: string;
  description?: string;
  category?: string;
  rarity: number;
  image_url?: string;
}

export interface AppMetadataRecord {
  key: string;
  value: string;
  updated_at?: string;
}
