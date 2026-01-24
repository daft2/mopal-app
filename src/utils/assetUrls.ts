/**
 * Asset URLs for Palworld images
 * Images sourced from: https://github.com/mlg404/palworld-paldex-api
 */

const GITHUB_RAW_BASE = 'https://raw.githubusercontent.com/mlg404/palworld-paldex-api/main/public/images';

// Element type icons
export const elementIconUrls: Record<string, string> = {
  neutral: `${GITHUB_RAW_BASE}/elements/neutral.png`,
  fire: `${GITHUB_RAW_BASE}/elements/fire.png`,
  water: `${GITHUB_RAW_BASE}/elements/water.png`,
  grass: `${GITHUB_RAW_BASE}/elements/grass.png`,
  electric: `${GITHUB_RAW_BASE}/elements/electric.png`,
  ice: `${GITHUB_RAW_BASE}/elements/ice.png`,
  ground: `${GITHUB_RAW_BASE}/elements/ground.png`,
  dark: `${GITHUB_RAW_BASE}/elements/dark.png`,
  dragon: `${GITHUB_RAW_BASE}/elements/dragon.png`,
};

// Work suitability icons
export const workIconUrls: Record<string, string> = {
  kindling: `${GITHUB_RAW_BASE}/works/kindling.png`,
  watering: `${GITHUB_RAW_BASE}/works/watering.png`,
  planting: `${GITHUB_RAW_BASE}/works/planting.png`,
  electricity: `${GITHUB_RAW_BASE}/works/generating_electricity.png`,
  handiwork: `${GITHUB_RAW_BASE}/works/handiwork.png`,
  gathering: `${GITHUB_RAW_BASE}/works/gathering.png`,
  lumbering: `${GITHUB_RAW_BASE}/works/lumbering.png`,
  mining: `${GITHUB_RAW_BASE}/works/mining.png`,
  medicine: `${GITHUB_RAW_BASE}/works/medicine_production.png`,
  cooling: `${GITHUB_RAW_BASE}/works/cooling.png`,
  transporting: `${GITHUB_RAW_BASE}/works/transporting.png`,
  farming: `${GITHUB_RAW_BASE}/works/farming.png`,
};

// Fallback emojis for when images fail to load
export const elementEmojis: Record<string, string> = {
  neutral: '⚪',
  fire: '🔥',
  water: '💧',
  grass: '🌿',
  electric: '⚡',
  ice: '❄️',
  ground: '🏔️',
  dark: '🌑',
  dragon: '🐉',
};

export const workEmojis: Record<string, string> = {
  kindling: '🔥',
  watering: '💧',
  planting: '🌱',
  electricity: '⚡',
  handiwork: '🔧',
  gathering: '🧺',
  lumbering: '🪓',
  mining: '⛏️',
  medicine: '💊',
  cooling: '❄️',
  transporting: '📦',
  farming: '🌾',
};

// Get element icon URL
export const getElementIconUrl = (element: string): string => {
  return elementIconUrls[element.toLowerCase()] || elementIconUrls.neutral;
};

// Get work icon URL
export const getWorkIconUrl = (workType: string): string => {
  return workIconUrls[workType.toLowerCase()] || '';
};

// Get element emoji fallback
export const getElementEmoji = (element: string): string => {
  return elementEmojis[element.toLowerCase()] || '⚪';
};

// Get work emoji fallback
export const getWorkEmoji = (workType: string): string => {
  return workEmojis[workType.toLowerCase()] || '⚙️';
};
