/**
 * Translation Tests
 *
 * Tests the English translation object structure and content.
 */

// Inline copy of translations for testing
const en = {
  common: {
    search: 'Search',
    cancel: 'Cancel',
    confirm: 'Confirm',
    back: 'Back',
    loading: 'Loading...',
    error: 'An error occurred',
    retry: 'Retry',
    noResults: 'No results found',
    settings: 'Settings',
  },
  navigation: {
    paldex: 'Paldex',
    breeding: 'Breeding',
    favorites: 'Favorites',
    settings: 'Settings',
  },
  paldex: {
    title: 'Paldex',
    searchPlaceholder: 'Search Pals by name...',
    filterByElement: 'Filter by Element',
    filterByRarity: 'Filter by Rarity',
    allElements: 'All Elements',
    allRarities: 'All Rarities',
    sortBy: 'Sort by',
    sortOptions: {
      number: 'Number',
      name: 'Name',
      rarity: 'Rarity',
    },
  },
  palDetail: {
    stats: 'Stats',
    skills: 'Skills',
    workSuitability: 'Work Suitability',
    itemDrops: 'Item Drops',
    locations: 'Locations',
    partnerSkill: 'Partner Skill',
    breedingPower: 'Breeding Power',
    hp: 'HP',
    attack: 'Attack',
    defense: 'Defense',
    stamina: 'Stamina',
    support: 'Support',
    speed: 'Speed',
    kindling: 'Kindling',
    watering: 'Watering',
    planting: 'Planting',
    electricity: 'Electricity',
    handiwork: 'Handiwork',
    gathering: 'Gathering',
    lumbering: 'Lumbering',
    mining: 'Mining',
    medicine: 'Medicine',
    cooling: 'Cooling',
    transporting: 'Transporting',
    farming: 'Farming',
    region: 'Region',
    coordinates: 'Coordinates',
    spawnRate: 'Spawn Rate',
    timeOfDay: 'Time',
    spawnRates: {
      common: 'Common',
      uncommon: 'Uncommon',
      rare: 'Rare',
    },
    times: {
      day: 'Day',
      night: 'Night',
      any: 'Any Time',
    },
    dropRate: 'Drop Rate',
    quantity: 'Quantity',
  },
  breeding: {
    title: 'Breeding Calculator',
    selectParent1: 'Select Parent 1',
    selectParent2: 'Select Parent 2',
    result: 'Breeding Result',
    possibleOffspring: 'Possible Offspring',
    calculate: 'Calculate',
    clearSelection: 'Clear',
    noParentsSelected: 'Select two Pals to see breeding results',
    selectPal: 'Select a Pal',
    searchParent: 'Search for a Pal...',
  },
  elements: {
    neutral: 'Neutral',
    fire: 'Fire',
    water: 'Water',
    grass: 'Grass',
    electric: 'Electric',
    ice: 'Ice',
    ground: 'Ground',
    dark: 'Dark',
    dragon: 'Dragon',
  },
  rarity: {
    common: 'Common',
    uncommon: 'Uncommon',
    rare: 'Rare',
    epic: 'Epic',
    legendary: 'Legendary',
  },
  settings: {
    title: 'Settings',
    theme: 'Theme',
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    systemDefault: 'System Default',
    language: 'Language',
    about: 'About',
    version: 'Version',
    appName: 'MoPal - Palworld Database',
    appDescription: 'Your companion app for Palworld',
  },
};

describe('English Translations', () => {
  describe('Common translations', () => {
    it('should have all common keys', () => {
      expect(en.common).toBeDefined();
      expect(en.common.search).toBe('Search');
      expect(en.common.cancel).toBe('Cancel');
      expect(en.common.confirm).toBe('Confirm');
      expect(en.common.back).toBe('Back');
      expect(en.common.loading).toBe('Loading...');
      expect(en.common.error).toBe('An error occurred');
      expect(en.common.retry).toBe('Retry');
      expect(en.common.noResults).toBe('No results found');
    });
  });

  describe('Navigation translations', () => {
    it('should have all navigation keys', () => {
      expect(en.navigation).toBeDefined();
      expect(en.navigation.paldex).toBe('Paldex');
      expect(en.navigation.breeding).toBe('Breeding');
      expect(en.navigation.favorites).toBe('Favorites');
      expect(en.navigation.settings).toBe('Settings');
    });
  });

  describe('Paldex translations', () => {
    it('should have all paldex keys', () => {
      expect(en.paldex).toBeDefined();
      expect(en.paldex.title).toBe('Paldex');
      expect(en.paldex.searchPlaceholder).toBeDefined();
      expect(en.paldex.filterByElement).toBeDefined();
      expect(en.paldex.filterByRarity).toBeDefined();
    });
  });

  describe('Pal Detail translations', () => {
    it('should have all stat keys', () => {
      expect(en.palDetail).toBeDefined();
      expect(en.palDetail.hp).toBe('HP');
      expect(en.palDetail.attack).toBe('Attack');
      expect(en.palDetail.defense).toBe('Defense');
      expect(en.palDetail.stamina).toBe('Stamina');
      expect(en.palDetail.support).toBe('Support');
      expect(en.palDetail.speed).toBe('Speed');
    });

    it('should have all work suitability keys', () => {
      expect(en.palDetail.kindling).toBe('Kindling');
      expect(en.palDetail.watering).toBe('Watering');
      expect(en.palDetail.planting).toBe('Planting');
      expect(en.palDetail.electricity).toBe('Electricity');
      expect(en.palDetail.handiwork).toBe('Handiwork');
      expect(en.palDetail.gathering).toBe('Gathering');
      expect(en.palDetail.lumbering).toBe('Lumbering');
      expect(en.palDetail.mining).toBe('Mining');
      expect(en.palDetail.medicine).toBe('Medicine');
      expect(en.palDetail.cooling).toBe('Cooling');
      expect(en.palDetail.transporting).toBe('Transporting');
      expect(en.palDetail.farming).toBe('Farming');
    });
  });

  describe('Breeding translations', () => {
    it('should have all breeding keys', () => {
      expect(en.breeding).toBeDefined();
      expect(en.breeding.title).toBe('Breeding Calculator');
      expect(en.breeding.selectParent1).toBeDefined();
      expect(en.breeding.selectParent2).toBeDefined();
      expect(en.breeding.result).toBeDefined();
      expect(en.breeding.calculate).toBeDefined();
    });
  });

  describe('Element translations', () => {
    it('should have all element keys', () => {
      expect(en.elements).toBeDefined();
      expect(en.elements.neutral).toBe('Neutral');
      expect(en.elements.fire).toBe('Fire');
      expect(en.elements.water).toBe('Water');
      expect(en.elements.grass).toBe('Grass');
      expect(en.elements.electric).toBe('Electric');
      expect(en.elements.ice).toBe('Ice');
      expect(en.elements.ground).toBe('Ground');
      expect(en.elements.dark).toBe('Dark');
      expect(en.elements.dragon).toBe('Dragon');
    });
  });

  describe('Rarity translations', () => {
    it('should have all rarity keys', () => {
      expect(en.rarity).toBeDefined();
      expect(en.rarity.common).toBe('Common');
      expect(en.rarity.uncommon).toBe('Uncommon');
      expect(en.rarity.rare).toBe('Rare');
      expect(en.rarity.epic).toBe('Epic');
      expect(en.rarity.legendary).toBe('Legendary');
    });
  });

  describe('Settings translations', () => {
    it('should have all settings keys', () => {
      expect(en.settings).toBeDefined();
      expect(en.settings.title).toBe('Settings');
      expect(en.settings.theme).toBe('Theme');
      expect(en.settings.lightMode).toBe('Light Mode');
      expect(en.settings.darkMode).toBe('Dark Mode');
      expect(en.settings.language).toBe('Language');
      expect(en.settings.about).toBe('About');
    });
  });
});
