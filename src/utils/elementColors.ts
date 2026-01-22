import { PalElement, ThemeColors } from '../types';

export const getElementColor = (element: PalElement, colors: ThemeColors): string => {
  const colorMap: Record<PalElement, keyof ThemeColors> = {
    neutral: 'elementNeutral',
    fire: 'elementFire',
    water: 'elementWater',
    grass: 'elementGrass',
    electric: 'elementElectric',
    ice: 'elementIce',
    ground: 'elementGround',
    dark: 'elementDark',
    dragon: 'elementDragon',
  };

  return colors[colorMap[element]];
};

export const getElementIcon = (element: PalElement): string => {
  const iconMap: Record<PalElement, string> = {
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

  return iconMap[element];
};

export const getRarityColor = (rarity: string): string => {
  const colorMap: Record<string, string> = {
    common: '#9CA3AF',
    uncommon: '#10B981',
    rare: '#3B82F6',
    epic: '#8B5CF6',
    legendary: '#F59E0B',
  };

  return colorMap[rarity] || colorMap.common;
};
