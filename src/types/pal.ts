// Pal type definitions for Palworld database

export type PalElement =
  | 'neutral'
  | 'fire'
  | 'water'
  | 'grass'
  | 'electric'
  | 'ice'
  | 'ground'
  | 'dark'
  | 'dragon';

export type WorkSuitability = {
  kindling: number;
  watering: number;
  planting: number;
  electricity: number;
  handiwork: number;
  gathering: number;
  lumbering: number;
  mining: number;
  medicine: number;
  cooling: number;
  transporting: number;
  farming: number;
};

export type PalStats = {
  hp: number;
  attack: number;
  defense: number;
  stamina: number;
  support: number;
  speed: number;
};

export type PalSkill = {
  id: string;
  name: string;
  element: PalElement;
  power: number;
  cooldown: number;
  description: string;
};

export type ItemDrop = {
  itemId: string;
  itemName: string;
  dropRate: number;
  quantity: {
    min: number;
    max: number;
  };
};

export type MapLocation = {
  region: string;
  coordinates: {
    x: number;
    y: number;
  };
  spawnRate: 'common' | 'uncommon' | 'rare';
  timeOfDay?: 'day' | 'night' | 'any';
};

export type Pal = {
  id: string;
  paldexNumber: number;
  name: string;
  description: string;
  elements: PalElement[];
  stats: PalStats;
  workSuitability: WorkSuitability;
  skills: PalSkill[];
  partnerSkill: {
    name: string;
    description: string;
  };
  itemDrops: ItemDrop[];
  mapLocations: MapLocation[];
  breedingPower: number;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  imageUrl?: string;
};

export type BreedingResult = {
  parent1: Pal;
  parent2: Pal;
  offspring: Pal;
  probability: number;
};

export type BreedingCombo = {
  parent1Id: string;
  parent2Id: string;
  offspringId: string;
};
