import { Pal, BreedingResult, BreedingCombo } from '../types';
import { pals, breedingCombos, getPalById } from '../data/pals';

/**
 * Calculate the breeding power average between two Pals
 */
export const calculateBreedingPowerAverage = (parent1: Pal, parent2: Pal): number => {
  return Math.floor((parent1.breedingPower + parent2.breedingPower) / 2);
};

/**
 * Find the closest Pal based on breeding power
 */
export const findClosestPalByBreedingPower = (targetPower: number): Pal => {
  let closestPal = pals[0];
  let closestDiff = Math.abs(pals[0].breedingPower - targetPower);

  for (const pal of pals) {
    const diff = Math.abs(pal.breedingPower - targetPower);
    if (diff < closestDiff) {
      closestDiff = diff;
      closestPal = pal;
    }
  }

  return closestPal;
};

/**
 * Check if there's a special breeding combo for two parents
 */
export const findSpecialCombo = (parent1Id: string, parent2Id: string): BreedingCombo | undefined => {
  return breedingCombos.find(
    (combo) =>
      (combo.parent1Id === parent1Id && combo.parent2Id === parent2Id) ||
      (combo.parent1Id === parent2Id && combo.parent2Id === parent1Id)
  );
};

/**
 * Calculate the breeding result between two Pals
 */
export const calculateBreedingResult = (parent1: Pal, parent2: Pal): BreedingResult | null => {
  if (!parent1 || !parent2) {
    return null;
  }

  // Check for special combo first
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

  // Calculate based on breeding power average
  const averagePower = calculateBreedingPowerAverage(parent1, parent2);
  const offspring = findClosestPalByBreedingPower(averagePower);

  return {
    parent1,
    parent2,
    offspring,
    probability: calculateBreedingProbability(averagePower, offspring.breedingPower),
  };
};

/**
 * Calculate breeding probability based on power difference
 */
export const calculateBreedingProbability = (
  targetPower: number,
  actualPower: number
): number => {
  const diff = Math.abs(targetPower - actualPower);
  // Higher probability for closer matches
  const probability = Math.max(50, 100 - diff * 0.1);
  return Math.round(probability);
};

/**
 * Find all possible ways to breed a specific Pal
 */
export const findBreedingCombosForPal = (targetPalId: string): Array<{ parent1: Pal; parent2: Pal }> => {
  const results: Array<{ parent1: Pal; parent2: Pal }> = [];
  const targetPal = getPalById(targetPalId);

  if (!targetPal) {
    return results;
  }

  // Check special combos first
  for (const combo of breedingCombos) {
    if (combo.offspringId === targetPalId) {
      const parent1 = getPalById(combo.parent1Id);
      const parent2 = getPalById(combo.parent2Id);
      if (parent1 && parent2) {
        results.push({ parent1, parent2 });
      }
    }
  }

  // Find pairs that could produce this Pal based on breeding power
  const targetPower = targetPal.breedingPower;
  const tolerance = 50; // Allow some tolerance in breeding power match

  for (let i = 0; i < pals.length; i++) {
    for (let j = i + 1; j < pals.length; j++) {
      const parent1 = pals[i];
      const parent2 = pals[j];
      const avgPower = calculateBreedingPowerAverage(parent1, parent2);

      if (Math.abs(avgPower - targetPower) <= tolerance) {
        // Check if this combo isn't already in special combos
        const isSpecial = breedingCombos.some(
          (combo) =>
            (combo.parent1Id === parent1.id && combo.parent2Id === parent2.id) ||
            (combo.parent1Id === parent2.id && combo.parent2Id === parent1.id)
        );

        if (!isSpecial) {
          results.push({ parent1, parent2 });
        }
      }
    }
  }

  // Limit results to avoid overwhelming the UI
  return results.slice(0, 10);
};

/**
 * Get all possible offspring for a specific Pal
 */
export const getPossibleOffspring = (palId: string): Pal[] => {
  const parent = getPalById(palId);
  if (!parent) return [];

  const offspringSet = new Set<string>();
  const offspring: Pal[] = [];

  // Check special combos
  for (const combo of breedingCombos) {
    if (combo.parent1Id === palId || combo.parent2Id === palId) {
      offspringSet.add(combo.offspringId);
    }
  }

  // Calculate offspring with other Pals
  for (const otherPal of pals) {
    if (otherPal.id !== palId) {
      const result = calculateBreedingResult(parent, otherPal);
      if (result && !offspringSet.has(result.offspring.id)) {
        offspringSet.add(result.offspring.id);
      }
    }
  }

  // Convert to Pal objects
  for (const id of offspringSet) {
    const pal = getPalById(id);
    if (pal) {
      offspring.push(pal);
    }
  }

  return offspring;
};
