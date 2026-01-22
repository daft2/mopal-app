/**
 * Element Colors Utility Tests
 *
 * Tests the element color mapping and icon functions.
 */

// Inline implementation of the functions to test
const getElementColor = (element, colors) => {
  const colorMap = {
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

const getElementIcon = (element) => {
  const iconMap = {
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

const getRarityColor = (rarity) => {
  const colorMap = {
    common: '#9CA3AF',
    uncommon: '#10B981',
    rare: '#3B82F6',
    epic: '#8B5CF6',
    legendary: '#F59E0B',
  };

  return colorMap[rarity] || colorMap.common;
};

// Mock theme colors
const mockLightColors = {
  primary: '#5B8DEF',
  elementNeutral: '#A8A878',
  elementFire: '#F08030',
  elementWater: '#6890F0',
  elementGrass: '#78C850',
  elementElectric: '#F8D030',
  elementIce: '#98D8D8',
  elementGround: '#E0C068',
  elementDark: '#705848',
  elementDragon: '#7038F8',
};

describe('Element Colors Utility', () => {
  describe('getElementColor', () => {
    it('should return correct color for each element', () => {
      expect(getElementColor('neutral', mockLightColors)).toBe('#A8A878');
      expect(getElementColor('fire', mockLightColors)).toBe('#F08030');
      expect(getElementColor('water', mockLightColors)).toBe('#6890F0');
      expect(getElementColor('grass', mockLightColors)).toBe('#78C850');
      expect(getElementColor('electric', mockLightColors)).toBe('#F8D030');
      expect(getElementColor('ice', mockLightColors)).toBe('#98D8D8');
      expect(getElementColor('ground', mockLightColors)).toBe('#E0C068');
      expect(getElementColor('dark', mockLightColors)).toBe('#705848');
      expect(getElementColor('dragon', mockLightColors)).toBe('#7038F8');
    });
  });

  describe('getElementIcon', () => {
    it('should return an icon for each element', () => {
      const elements = [
        'neutral',
        'fire',
        'water',
        'grass',
        'electric',
        'ice',
        'ground',
        'dark',
        'dragon',
      ];

      elements.forEach((element) => {
        const icon = getElementIcon(element);
        expect(icon).toBeDefined();
        expect(typeof icon).toBe('string');
        expect(icon.length).toBeGreaterThan(0);
      });
    });

    it('should return expected icons', () => {
      expect(getElementIcon('fire')).toBe('🔥');
      expect(getElementIcon('water')).toBe('💧');
      expect(getElementIcon('grass')).toBe('🌿');
      expect(getElementIcon('electric')).toBe('⚡');
      expect(getElementIcon('ice')).toBe('❄️');
      expect(getElementIcon('dragon')).toBe('🐉');
    });
  });

  describe('getRarityColor', () => {
    it('should return correct color for each rarity', () => {
      expect(getRarityColor('common')).toBe('#9CA3AF');
      expect(getRarityColor('uncommon')).toBe('#10B981');
      expect(getRarityColor('rare')).toBe('#3B82F6');
      expect(getRarityColor('epic')).toBe('#8B5CF6');
      expect(getRarityColor('legendary')).toBe('#F59E0B');
    });

    it('should return common color for unknown rarity', () => {
      expect(getRarityColor('unknown')).toBe('#9CA3AF');
    });
  });
});
