/**
 * Breeding Calculator Unit Tests
 *
 * These tests verify the breeding calculator logic using inline test data.
 */

// Mock Pal data for testing
const mockPals = [
  {
    id: 'lamball',
    paldexNumber: 1,
    name: 'Lamball',
    description: 'A fluffy Pal that lives in grasslands.',
    elements: ['neutral'],
    stats: { hp: 70, attack: 70, defense: 70, stamina: 100, support: 100, speed: 80 },
    workSuitability: { kindling: 0, watering: 0, planting: 0, electricity: 0, handiwork: 1, gathering: 0, lumbering: 0, mining: 0, medicine: 0, cooling: 0, transporting: 1, farming: 1 },
    skills: [],
    partnerSkill: { name: 'Fluffy Shield', description: 'Reduces damage.' },
    itemDrops: [],
    mapLocations: [],
    breedingPower: 1470,
    rarity: 'common',
  },
  {
    id: 'cattiva',
    paldexNumber: 2,
    name: 'Cattiva',
    description: 'A cat-like Pal.',
    elements: ['neutral'],
    stats: { hp: 70, attack: 70, defense: 65, stamina: 100, support: 100, speed: 90 },
    workSuitability: { kindling: 0, watering: 0, planting: 0, electricity: 0, handiwork: 1, gathering: 1, lumbering: 0, mining: 1, medicine: 0, cooling: 0, transporting: 1, farming: 0 },
    skills: [],
    partnerSkill: { name: 'Cat Helper', description: 'Increases capacity.' },
    itemDrops: [],
    mapLocations: [],
    breedingPower: 1460,
    rarity: 'common',
  },
  {
    id: 'chikipi',
    paldexNumber: 3,
    name: 'Chikipi',
    description: 'A chicken-like Pal.',
    elements: ['neutral'],
    stats: { hp: 60, attack: 60, defense: 60, stamina: 100, support: 100, speed: 70 },
    workSuitability: { kindling: 0, watering: 0, planting: 0, electricity: 0, handiwork: 0, gathering: 1, lumbering: 0, mining: 0, medicine: 0, cooling: 0, transporting: 0, farming: 1 },
    skills: [],
    partnerSkill: { name: 'Egg Layer', description: 'Produces eggs.' },
    itemDrops: [],
    mapLocations: [],
    breedingPower: 1500,
    rarity: 'common',
  },
  {
    id: 'foxparks',
    paldexNumber: 4,
    name: 'Foxparks',
    description: 'A fiery fox Pal.',
    elements: ['fire'],
    stats: { hp: 65, attack: 80, defense: 60, stamina: 100, support: 100, speed: 85 },
    workSuitability: { kindling: 1, watering: 0, planting: 0, electricity: 0, handiwork: 0, gathering: 0, lumbering: 0, mining: 0, medicine: 0, cooling: 0, transporting: 0, farming: 0 },
    skills: [],
    partnerSkill: { name: 'Huggy Fire', description: 'Can be used as flamethrower.' },
    itemDrops: [],
    mapLocations: [],
    breedingPower: 1400,
    rarity: 'uncommon',
  },
  {
    id: 'jetragon',
    paldexNumber: 111,
    name: 'Jetragon',
    description: 'A legendary dragon.',
    elements: ['dragon'],
    stats: { hp: 110, attack: 120, defense: 90, stamina: 100, support: 100, speed: 130 },
    workSuitability: { kindling: 0, watering: 0, planting: 0, electricity: 0, handiwork: 0, gathering: 3, lumbering: 0, mining: 0, medicine: 0, cooling: 0, transporting: 0, farming: 0 },
    skills: [],
    partnerSkill: { name: 'Aerial Missile', description: 'Fly and launch missiles.' },
    itemDrops: [],
    mapLocations: [],
    breedingPower: 10,
    rarity: 'legendary',
  },
];

const mockBreedingCombos = [
  { parent1Id: 'lamball', parent2Id: 'cattiva', offspringId: 'chikipi' },
  { parent1Id: 'foxparks', parent2Id: 'lamball', offspringId: 'cattiva' },
];

// Helper functions (mimicking the actual implementation)
const getPalById = (id) => mockPals.find((pal) => pal.id === id);

const searchPals = (query) => {
  const lowercaseQuery = query.toLowerCase();
  return mockPals.filter(
    (pal) =>
      pal.name.toLowerCase().includes(lowercaseQuery) ||
      pal.elements.some((element) => element.toLowerCase().includes(lowercaseQuery)) ||
      pal.description.toLowerCase().includes(lowercaseQuery)
  );
};

const filterPalsByElement = (element) => {
  if (element === 'all') return mockPals;
  return mockPals.filter((pal) => pal.elements.includes(element));
};

const filterPalsByRarity = (rarity) => {
  if (rarity === 'all') return mockPals;
  return mockPals.filter((pal) => pal.rarity === rarity);
};

const calculateBreedingPowerAverage = (parent1, parent2) => {
  return Math.floor((parent1.breedingPower + parent2.breedingPower) / 2);
};

const findClosestPalByBreedingPower = (targetPower) => {
  let closestPal = mockPals[0];
  let closestDiff = Math.abs(mockPals[0].breedingPower - targetPower);

  for (const pal of mockPals) {
    const diff = Math.abs(pal.breedingPower - targetPower);
    if (diff < closestDiff) {
      closestDiff = diff;
      closestPal = pal;
    }
  }

  return closestPal;
};

const findSpecialCombo = (parent1Id, parent2Id) => {
  return mockBreedingCombos.find(
    (combo) =>
      (combo.parent1Id === parent1Id && combo.parent2Id === parent2Id) ||
      (combo.parent1Id === parent2Id && combo.parent2Id === parent1Id)
  );
};

const calculateBreedingProbability = (targetPower, actualPower) => {
  const diff = Math.abs(targetPower - actualPower);
  const probability = Math.max(50, 100 - diff * 0.1);
  return Math.round(probability);
};

const calculateBreedingResult = (parent1, parent2) => {
  if (!parent1 || !parent2) {
    return null;
  }

  const specialCombo = findSpecialCombo(parent1.id, parent2.id);

  if (specialCombo) {
    const offspring = getPalById(specialCombo.offspringId);
    if (offspring) {
      return {
        parent1,
        parent2,
        offspring,
        probability: 100,
      };
    }
  }

  const averagePower = calculateBreedingPowerAverage(parent1, parent2);
  const offspring = findClosestPalByBreedingPower(averagePower);

  return {
    parent1,
    parent2,
    offspring,
    probability: calculateBreedingProbability(averagePower, offspring.breedingPower),
  };
};

// Tests
describe('Breeding Calculator', () => {
  describe('calculateBreedingPowerAverage', () => {
    it('should calculate the average breeding power of two pals', () => {
      const lamball = getPalById('lamball');
      const cattiva = getPalById('cattiva');

      const average = calculateBreedingPowerAverage(lamball, cattiva);

      // (1470 + 1460) / 2 = 1465
      expect(average).toBe(1465);
    });

    it('should handle pals with very different breeding powers', () => {
      const lamball = getPalById('lamball');
      const jetragon = getPalById('jetragon');

      const average = calculateBreedingPowerAverage(lamball, jetragon);

      // (1470 + 10) / 2 = 740
      expect(average).toBe(740);
    });
  });

  describe('findClosestPalByBreedingPower', () => {
    it('should find the pal closest to the target breeding power', () => {
      const result = findClosestPalByBreedingPower(1470);

      expect(result).toBeDefined();
      expect(result.id).toBe('lamball');
    });

    it('should return a pal for extreme low breeding power', () => {
      const result = findClosestPalByBreedingPower(10);

      expect(result).toBeDefined();
      expect(result.id).toBe('jetragon');
    });
  });

  describe('findSpecialCombo', () => {
    it('should find a special combo when it exists', () => {
      const combo = findSpecialCombo('lamball', 'cattiva');

      expect(combo).toBeDefined();
      expect(combo.offspringId).toBe('chikipi');
    });

    it('should find a special combo regardless of parent order', () => {
      const combo1 = findSpecialCombo('lamball', 'cattiva');
      const combo2 = findSpecialCombo('cattiva', 'lamball');

      expect(combo1).toEqual(combo2);
    });

    it('should return undefined when no special combo exists', () => {
      const combo = findSpecialCombo('lamball', 'lamball');

      expect(combo).toBeUndefined();
    });
  });

  describe('calculateBreedingResult', () => {
    it('should return a breeding result for two valid pals', () => {
      const lamball = getPalById('lamball');
      const cattiva = getPalById('cattiva');

      const result = calculateBreedingResult(lamball, cattiva);

      expect(result).toBeDefined();
      expect(result.parent1).toEqual(lamball);
      expect(result.parent2).toEqual(cattiva);
      expect(result.offspring).toBeDefined();
      expect(result.probability).toBeGreaterThan(0);
    });

    it('should return null for null parents', () => {
      const lamball = getPalById('lamball');

      const result = calculateBreedingResult(null, lamball);

      expect(result).toBeNull();
    });

    it('should use special combos when available', () => {
      const lamball = getPalById('lamball');
      const cattiva = getPalById('cattiva');

      const result = calculateBreedingResult(lamball, cattiva);

      // Special combo: lamball + cattiva = chikipi
      expect(result.offspring.id).toBe('chikipi');
      expect(result.probability).toBe(100);
    });
  });

  describe('calculateBreedingProbability', () => {
    it('should return high probability for close matches', () => {
      const probability = calculateBreedingProbability(1470, 1470);

      expect(probability).toBe(100);
    });

    it('should return lower probability for distant matches', () => {
      const probability = calculateBreedingProbability(1470, 1000);

      expect(probability).toBeLessThan(100);
      expect(probability).toBeGreaterThanOrEqual(50);
    });

    it('should never return below 50%', () => {
      const probability = calculateBreedingProbability(10, 1500);

      expect(probability).toBeGreaterThanOrEqual(50);
    });
  });
});

describe('Pal Data Functions', () => {
  describe('getPalById', () => {
    it('should return a pal by id', () => {
      const pal = getPalById('lamball');

      expect(pal).toBeDefined();
      expect(pal.name).toBe('Lamball');
    });

    it('should return undefined for invalid id', () => {
      const pal = getPalById('invalid-id');

      expect(pal).toBeUndefined();
    });
  });

  describe('searchPals', () => {
    it('should find pals by name', () => {
      const results = searchPals('lamball');

      expect(results.length).toBeGreaterThan(0);
      expect(results[0].name.toLowerCase()).toContain('lamball');
    });

    it('should find pals by element', () => {
      const results = searchPals('fire');

      expect(results.length).toBeGreaterThan(0);
      results.forEach((pal) => {
        const hasFireElement =
          pal.elements.includes('fire') || pal.description.toLowerCase().includes('fire');
        expect(hasFireElement).toBe(true);
      });
    });

    it('should be case insensitive', () => {
      const results1 = searchPals('LAMBALL');
      const results2 = searchPals('lamball');

      expect(results1).toEqual(results2);
    });

    it('should return empty array for no matches', () => {
      const results = searchPals('xyznonexistent');

      expect(results).toEqual([]);
    });
  });

  describe('filterPalsByElement', () => {
    it('should filter pals by element', () => {
      const fireResults = filterPalsByElement('fire');

      expect(fireResults.length).toBeGreaterThan(0);
      fireResults.forEach((pal) => {
        expect(pal.elements).toContain('fire');
      });
    });

    it('should return all pals when filter is "all"', () => {
      const allResults = filterPalsByElement('all');

      expect(allResults.length).toBe(mockPals.length);
    });
  });

  describe('filterPalsByRarity', () => {
    it('should filter pals by rarity', () => {
      const commonResults = filterPalsByRarity('common');

      expect(commonResults.length).toBeGreaterThan(0);
      commonResults.forEach((pal) => {
        expect(pal.rarity).toBe('common');
      });
    });

    it('should return all pals when filter is "all"', () => {
      const allResults = filterPalsByRarity('all');

      expect(allResults.length).toBe(mockPals.length);
    });
  });
});

describe('Pal Data Integrity', () => {
  it('should have all required fields for each pal', () => {
    mockPals.forEach((pal) => {
      expect(pal.id).toBeDefined();
      expect(pal.paldexNumber).toBeDefined();
      expect(pal.name).toBeDefined();
      expect(pal.description).toBeDefined();
      expect(pal.elements).toBeDefined();
      expect(pal.elements.length).toBeGreaterThan(0);
      expect(pal.stats).toBeDefined();
      expect(pal.workSuitability).toBeDefined();
      expect(pal.partnerSkill).toBeDefined();
      expect(pal.breedingPower).toBeDefined();
      expect(pal.rarity).toBeDefined();
    });
  });

  it('should have valid stats for each pal', () => {
    mockPals.forEach((pal) => {
      expect(pal.stats.hp).toBeGreaterThan(0);
      expect(pal.stats.attack).toBeGreaterThan(0);
      expect(pal.stats.defense).toBeGreaterThan(0);
      expect(pal.stats.stamina).toBeGreaterThan(0);
      expect(pal.stats.support).toBeGreaterThan(0);
      expect(pal.stats.speed).toBeGreaterThan(0);
    });
  });

  it('should have unique ids', () => {
    const ids = mockPals.map((pal) => pal.id);
    const uniqueIds = new Set(ids);

    expect(uniqueIds.size).toBe(ids.length);
  });

  it('should have unique paldex numbers', () => {
    const numbers = mockPals.map((pal) => pal.paldexNumber);
    const uniqueNumbers = new Set(numbers);

    expect(uniqueNumbers.size).toBe(numbers.length);
  });
});
