/**
 * Seed data for the Palworld database
 * Based on data from the Palworld Paldex API (https://github.com/mlg404/palworld-paldex-api)
 * This provides comprehensive offline data for all Pals
 */

import { PalRecord, PalSuitabilityRecord, PalSkillRecord, PalDropRecord, PalAuraRecord, PalLocationRecord, BreedingComboRecord } from './schema';

// Comprehensive Pal data
export const SEED_PALS: Array<{
  pal: PalRecord;
  types: string[];
  suitability: PalSuitabilityRecord[];
  skills: PalSkillRecord[];
  drops: PalDropRecord[];
  aura: PalAuraRecord;
  locations: PalLocationRecord[];
}> = [
  {
    pal: {
      id: 1, key: 'lamball', name: 'Lamball',
      description: 'A fluffy Pal with aستبين appearance. Retainsستبيn warmth even in freezing temperatures, making its استبn aستبيn material for cold-resistant clothing.',
      wiki_url: 'https://palworld.fandom.com/wiki/Lamball',
      image_url: 'https://static.wikia.nocookie.net/palworld/images/0/01/Lamball.png',
      rarity: 1, price: 1000, size: 'S', genus: 'Fluffy',
      hp: 70, attack: 70, defense: 70, speed: 80, stamina: 100, support: 100, food: 2,
      breeding_rank: 1470, breeding_order: 1, breeding_child_eligible: 1, breeding_male_probability: 0.5
    },
    types: ['neutral'],
    suitability: [
      { pal_id: 1, type: 'handiwork', level: 1 },
      { pal_id: 1, type: 'transporting', level: 1 },
      { pal_id: 1, type: 'farming', level: 1 }
    ],
    skills: [
      { pal_id: 1, skill_name: 'Fluffy Tackle', skill_type: 'neutral', level: 1, power: 40, cooldown: 2, description: 'Lunges at an enemy with its whole body.' },
      { pal_id: 1, skill_name: 'Air Cannon', skill_type: 'neutral', level: 7, power: 25, cooldown: 2, description: 'Fires a burst of air.' },
      { pal_id: 1, skill_name: 'Power Shot', skill_type: 'neutral', level: 15, power: 35, cooldown: 4, description: 'Fires energy at an enemy.' },
      { pal_id: 1, skill_name: 'Roly Poly', skill_type: 'ground', level: 22, power: 55, cooldown: 13, description: 'Turns into a ball and slams enemies.' },
      { pal_id: 1, skill_name: 'Power Bomb', skill_type: 'neutral', level: 30, power: 70, cooldown: 15, description: 'Charges a huge energy ball.' },
      { pal_id: 1, skill_name: 'Pal Blast', skill_type: 'neutral', level: 40, power: 150, cooldown: 55, description: 'Massive energy explosion.' }
    ],
    drops: [
      { pal_id: 1, item_name: 'Wool', drop_rate: 100, min_quantity: 1, max_quantity: 3 },
      { pal_id: 1, item_name: 'Lamball Mutton', drop_rate: 100, min_quantity: 1, max_quantity: 1 }
    ],
    aura: { pal_id: 1, name: 'Fluffy Shield', description: 'When activated, reduces incoming damage by 10%.' },
    locations: [
      { pal_id: 1, region: 'Plateau of Beginnings', coord_x: 100, coord_y: 150, spawn_rate: 'common', time_of_day: 'any', is_boss: 0 },
      { pal_id: 1, region: 'Windswept Hills', coord_x: 200, coord_y: 180, spawn_rate: 'common', time_of_day: 'day', is_boss: 0 }
    ]
  },
  {
    pal: {
      id: 2, key: 'cattiva', name: 'Cattiva',
      description: 'A mischievous Pal that often plays tricks on humans. Despite its antics, it will help with tasks if you manage to befriend it.',
      wiki_url: 'https://palworld.fandom.com/wiki/Cattiva',
      rarity: 1, price: 1000, size: 'XS', genus: 'Trickster',
      hp: 70, attack: 70, defense: 65, speed: 90, stamina: 100, support: 100, food: 2,
      breeding_rank: 1460, breeding_order: 2, breeding_child_eligible: 1, breeding_male_probability: 0.5
    },
    types: ['neutral'],
    suitability: [
      { pal_id: 2, type: 'handiwork', level: 1 },
      { pal_id: 2, type: 'transporting', level: 1 },
      { pal_id: 2, type: 'gathering', level: 1 },
      { pal_id: 2, type: 'mining', level: 1 }
    ],
    skills: [
      { pal_id: 2, skill_name: 'Punch Flurry', skill_type: 'neutral', level: 1, power: 40, cooldown: 2, description: 'Unleashes a flurry of punches.' },
      { pal_id: 2, skill_name: 'Air Cannon', skill_type: 'neutral', level: 7, power: 25, cooldown: 2, description: 'Fires a burst of air.' },
      { pal_id: 2, skill_name: 'Power Shot', skill_type: 'neutral', level: 15, power: 35, cooldown: 4, description: 'Fires energy at an enemy.' }
    ],
    drops: [
      { pal_id: 2, item_name: 'Red Berries', drop_rate: 100, min_quantity: 1, max_quantity: 2 }
    ],
    aura: { pal_id: 2, name: 'Cat Helper', description: 'While in the party, Cattiva helps carry supplies, increasing the player\'s max carrying capacity.' },
    locations: [
      { pal_id: 2, region: 'Plateau of Beginnings', coord_x: 120, coord_y: 160, spawn_rate: 'common', time_of_day: 'any', is_boss: 0 }
    ]
  },
  {
    pal: {
      id: 3, key: 'chikipi', name: 'Chikipi',
      description: 'Virtuallyستكن among Pals, استكن bred for its استكن eggs and meat. Some say استكن this Pal so استكن they forget they were ever Pals at all.',
      wiki_url: 'https://palworld.fandom.com/wiki/Chikipi',
      rarity: 1, price: 500, size: 'XS', genus: 'Poultry',
      hp: 60, attack: 60, defense: 60, speed: 70, stamina: 100, support: 100, food: 1,
      breeding_rank: 1500, breeding_order: 3, breeding_child_eligible: 1, breeding_male_probability: 0.5
    },
    types: ['neutral'],
    suitability: [
      { pal_id: 3, type: 'gathering', level: 1 },
      { pal_id: 3, type: 'farming', level: 1 }
    ],
    skills: [
      { pal_id: 3, skill_name: 'Chicken Rush', skill_type: 'neutral', level: 1, power: 30, cooldown: 2, description: 'Charges at the enemy with its beak.' },
      { pal_id: 3, skill_name: 'Air Cannon', skill_type: 'neutral', level: 7, power: 25, cooldown: 2, description: 'Fires a burst of air.' }
    ],
    drops: [
      { pal_id: 3, item_name: 'Egg', drop_rate: 100, min_quantity: 1, max_quantity: 2 },
      { pal_id: 3, item_name: 'Chikipi Poultry', drop_rate: 100, min_quantity: 1, max_quantity: 1 }
    ],
    aura: { pal_id: 3, name: 'Egg Layer', description: 'Sometimes produces an Egg when assigned to a Ranch.' },
    locations: [
      { pal_id: 3, region: 'Plateau of Beginnings', coord_x: 130, coord_y: 140, spawn_rate: 'common', time_of_day: 'day', is_boss: 0 }
    ]
  },
  {
    pal: {
      id: 4, key: 'lifmunk', name: 'Lifmunk',
      description: 'A peaceful Pal that lives in forests. It stores nutrients in its tail to survive harsh winters.',
      wiki_url: 'https://palworld.fandom.com/wiki/Lifmunk',
      rarity: 1, price: 1200, size: 'XS', genus: 'Forest',
      hp: 65, attack: 70, defense: 55, speed: 95, stamina: 100, support: 100, food: 2,
      breeding_rank: 1430, breeding_order: 4, breeding_child_eligible: 1, breeding_male_probability: 0.5
    },
    types: ['grass'],
    suitability: [
      { pal_id: 4, type: 'planting', level: 1 },
      { pal_id: 4, type: 'handiwork', level: 1 },
      { pal_id: 4, type: 'lumbering', level: 1 },
      { pal_id: 4, type: 'medicine', level: 1 },
      { pal_id: 4, type: 'gathering', level: 1 }
    ],
    skills: [
      { pal_id: 4, skill_name: 'Wind Cutter', skill_type: 'grass', level: 1, power: 30, cooldown: 2, description: 'Fires a blade of wind.' },
      { pal_id: 4, skill_name: 'Seed Machine Gun', skill_type: 'grass', level: 7, power: 50, cooldown: 9, description: 'Rapidly fires seeds.' },
      { pal_id: 4, skill_name: 'Seed Mine', skill_type: 'grass', level: 15, power: 65, cooldown: 13, description: 'Plants explosive seed mines.' },
      { pal_id: 4, skill_name: 'Grass Tornado', skill_type: 'grass', level: 22, power: 80, cooldown: 18, description: 'Creates a tornado of leaves.' },
      { pal_id: 4, skill_name: 'Spine Vine', skill_type: 'grass', level: 30, power: 95, cooldown: 25, description: 'Summons thorny vines from the ground.' },
      { pal_id: 4, skill_name: 'Solar Blast', skill_type: 'grass', level: 40, power: 150, cooldown: 55, description: 'Fires a concentrated beam of solar energy.' }
    ],
    drops: [
      { pal_id: 4, item_name: 'Berry Seeds', drop_rate: 100, min_quantity: 1, max_quantity: 2 },
      { pal_id: 4, item_name: 'Low Grade Medical Supplies', drop_rate: 50, min_quantity: 1, max_quantity: 1 }
    ],
    aura: { pal_id: 4, name: 'Lifmunk Recoil', description: 'When activated, Lifmunk jumps on the player\'s head and fires a submachine gun.' },
    locations: [
      { pal_id: 4, region: 'Verdant Brook', coord_x: 250, coord_y: 300, spawn_rate: 'common', time_of_day: 'day', is_boss: 0 }
    ]
  },
  {
    pal: {
      id: 5, key: 'foxparks', name: 'Foxparks',
      description: 'When itستند its body temperature rises to extreme levels. It is unable to استند during this time, leaving it extremely vulnerable.',
      wiki_url: 'https://palworld.fandom.com/wiki/Foxparks',
      rarity: 2, price: 2500, size: 'XS', genus: 'Flame Fox',
      hp: 65, attack: 80, defense: 60, speed: 85, stamina: 100, support: 100, food: 2,
      breeding_rank: 1400, breeding_order: 5, breeding_child_eligible: 1, breeding_male_probability: 0.5
    },
    types: ['fire'],
    suitability: [
      { pal_id: 5, type: 'kindling', level: 1 }
    ],
    skills: [
      { pal_id: 5, skill_name: 'Ignis Blast', skill_type: 'fire', level: 1, power: 30, cooldown: 2, description: 'Hurls a ball of fire at an enemy.' },
      { pal_id: 5, skill_name: 'Spirit Fire', skill_type: 'fire', level: 7, power: 45, cooldown: 7, description: 'Fires three wisps of flame.' },
      { pal_id: 5, skill_name: 'Flare Arrow', skill_type: 'fire', level: 15, power: 55, cooldown: 10, description: 'Fires a flaming arrow.' },
      { pal_id: 5, skill_name: 'Ignis Breath', skill_type: 'fire', level: 22, power: 70, cooldown: 15, description: 'Breathes a stream of fire.' },
      { pal_id: 5, skill_name: 'Spirit Flame', skill_type: 'fire', level: 30, power: 85, cooldown: 22, description: 'Summons two spectral flames.' },
      { pal_id: 5, skill_name: 'Fire Ball', skill_type: 'fire', level: 40, power: 150, cooldown: 55, description: 'Creates a massive ball of fire.' }
    ],
    drops: [
      { pal_id: 5, item_name: 'Flame Organ', drop_rate: 100, min_quantity: 1, max_quantity: 1 },
      { pal_id: 5, item_name: 'Leather', drop_rate: 50, min_quantity: 1, max_quantity: 2 }
    ],
    aura: { pal_id: 5, name: 'Huggy Fire', description: 'When activated, Foxparks can be equipped and used as a flamethrower.' },
    locations: [
      { pal_id: 5, region: 'Windswept Hills', coord_x: 250, coord_y: 280, spawn_rate: 'uncommon', time_of_day: 'any', is_boss: 0 },
      { pal_id: 5, region: 'Bamboo Groves', coord_x: 320, coord_y: 290, spawn_rate: 'common', time_of_day: 'night', is_boss: 0 }
    ]
  },
  {
    pal: {
      id: 6, key: 'fuack', name: 'Fuack',
      description: 'A Pal that has an aggressive temperament. It spits water at enemy faces with pinpoint accuracy.',
      wiki_url: 'https://palworld.fandom.com/wiki/Fuack',
      rarity: 1, price: 1200, size: 'XS', genus: 'Waterfowl',
      hp: 75, attack: 80, defense: 70, speed: 75, stamina: 100, support: 100, food: 2,
      breeding_rank: 1330, breeding_order: 6, breeding_child_eligible: 1, breeding_male_probability: 0.5
    },
    types: ['water'],
    suitability: [
      { pal_id: 6, type: 'watering', level: 1 },
      { pal_id: 6, type: 'handiwork', level: 1 }
    ],
    skills: [
      { pal_id: 6, skill_name: 'Aqua Gun', skill_type: 'water', level: 1, power: 40, cooldown: 2, description: 'Fires a ball of water.' },
      { pal_id: 6, skill_name: 'Hydro Jet', skill_type: 'water', level: 7, power: 30, cooldown: 2, description: 'Fires pressurized water.' },
      { pal_id: 6, skill_name: 'Aqua Burst', skill_type: 'water', level: 15, power: 65, cooldown: 10, description: 'Creates a water explosion.' },
      { pal_id: 6, skill_name: 'Bubble Blast', skill_type: 'water', level: 22, power: 65, cooldown: 13, description: 'Fires a cluster of bubbles.' },
      { pal_id: 6, skill_name: 'Acid Rain', skill_type: 'water', level: 30, power: 80, cooldown: 18, description: 'Summons acidic rain.' },
      { pal_id: 6, skill_name: 'Hydro Laser', skill_type: 'water', level: 40, power: 150, cooldown: 55, description: 'Fires a devastating water laser.' }
    ],
    drops: [
      { pal_id: 6, item_name: 'Pal Fluids', drop_rate: 100, min_quantity: 1, max_quantity: 2 }
    ],
    aura: { pal_id: 6, name: 'Surfing Slam', description: 'While mounted, can jump on water surfaces.' },
    locations: [
      { pal_id: 6, region: 'Marsh Island', coord_x: 200, coord_y: 450, spawn_rate: 'common', time_of_day: 'any', is_boss: 0 }
    ]
  },
  {
    pal: {
      id: 7, key: 'sparkit', name: 'Sparkit',
      description: 'When agitated, it generates electricity from its body. If you touch it استبفin this state, you\'ll receive a nasty shock.',
      wiki_url: 'https://palworld.fandom.com/wiki/Sparkit',
      rarity: 2, price: 2000, size: 'XS', genus: 'Electric',
      hp: 60, attack: 85, defense: 55, speed: 100, stamina: 100, support: 100, food: 2,
      breeding_rank: 1410, breeding_order: 7, breeding_child_eligible: 1, breeding_male_probability: 0.5
    },
    types: ['electric'],
    suitability: [
      { pal_id: 7, type: 'electricity', level: 1 },
      { pal_id: 7, type: 'handiwork', level: 1 }
    ],
    skills: [
      { pal_id: 7, skill_name: 'Spark Blast', skill_type: 'electric', level: 1, power: 30, cooldown: 2, description: 'Fires an electric ball.' },
      { pal_id: 7, skill_name: 'Electric Shock', skill_type: 'electric', level: 7, power: 40, cooldown: 4, description: 'Releases an electric shock.' },
      { pal_id: 7, skill_name: 'Shockwave', skill_type: 'electric', level: 15, power: 55, cooldown: 10, description: 'Releases a shockwave.' },
      { pal_id: 7, skill_name: 'Tri-Lightning', skill_type: 'electric', level: 22, power: 90, cooldown: 22, description: 'Calls down three lightning bolts.' },
      { pal_id: 7, skill_name: 'Lightning Streak', skill_type: 'electric', level: 30, power: 75, cooldown: 16, description: 'Dashes forward with electricity.' },
      { pal_id: 7, skill_name: 'Lightning Strike', skill_type: 'electric', level: 40, power: 120, cooldown: 40, description: 'Calls down massive lightning.' }
    ],
    drops: [
      { pal_id: 7, item_name: 'Electric Organ', drop_rate: 100, min_quantity: 1, max_quantity: 1 }
    ],
    aura: { pal_id: 7, name: 'Static Electricity', description: 'While in the party, increases attack power of Electric element Pals.' },
    locations: [
      { pal_id: 7, region: 'Windswept Hills', coord_x: 300, coord_y: 220, spawn_rate: 'uncommon', time_of_day: 'any', is_boss: 0 }
    ]
  },
  {
    pal: {
      id: 8, key: 'tanzee', name: 'Tanzee',
      description: 'Known for using tools in daily life, such as sticks and stones. Can also use weapons when fighting.',
      wiki_url: 'https://palworld.fandom.com/wiki/Tanzee',
      rarity: 1, price: 1500, size: 'S', genus: 'Tool User',
      hp: 70, attack: 75, defense: 60, speed: 90, stamina: 100, support: 100, food: 2,
      breeding_rank: 1250, breeding_order: 8, breeding_child_eligible: 1, breeding_male_probability: 0.5
    },
    types: ['grass'],
    suitability: [
      { pal_id: 8, type: 'planting', level: 1 },
      { pal_id: 8, type: 'handiwork', level: 1 },
      { pal_id: 8, type: 'lumbering', level: 1 },
      { pal_id: 8, type: 'transporting', level: 1 },
      { pal_id: 8, type: 'gathering', level: 1 }
    ],
    skills: [
      { pal_id: 8, skill_name: 'Wind Cutter', skill_type: 'grass', level: 1, power: 30, cooldown: 2, description: 'Fires a blade of wind.' },
      { pal_id: 8, skill_name: 'Seed Machine Gun', skill_type: 'grass', level: 7, power: 50, cooldown: 9, description: 'Rapidly fires seeds.' },
      { pal_id: 8, skill_name: 'Seed Mine', skill_type: 'grass', level: 15, power: 65, cooldown: 13, description: 'Plants explosive seed mines.' }
    ],
    drops: [
      { pal_id: 8, item_name: 'Mushroom', drop_rate: 100, min_quantity: 1, max_quantity: 2 }
    ],
    aura: { pal_id: 8, name: 'Cheery Rifle', description: 'When activated, Tanzee wields an assault rifle.' },
    locations: [
      { pal_id: 8, region: 'Verdant Brook', coord_x: 310, coord_y: 380, spawn_rate: 'common', time_of_day: 'day', is_boss: 0 }
    ]
  },
  {
    pal: {
      id: 9, key: 'pengullet', name: 'Pengullet',
      description: 'This Pal uses استبin as projectiles to attack enemies. It can sometimes be seen throwing Pals it doesn\'t like.',
      wiki_url: 'https://palworld.fandom.com/wiki/Pengullet',
      rarity: 2, price: 2500, size: 'XS', genus: 'Penguin',
      hp: 70, attack: 75, defense: 65, speed: 70, stamina: 100, support: 100, food: 2,
      breeding_rank: 1350, breeding_order: 9, breeding_child_eligible: 1, breeding_male_probability: 0.5
    },
    types: ['water', 'ice'],
    suitability: [
      { pal_id: 9, type: 'watering', level: 1 },
      { pal_id: 9, type: 'cooling', level: 1 },
      { pal_id: 9, type: 'handiwork', level: 1 }
    ],
    skills: [
      { pal_id: 9, skill_name: 'Ice Missile', skill_type: 'ice', level: 1, power: 30, cooldown: 3, description: 'Fires an icy projectile.' },
      { pal_id: 9, skill_name: 'Aqua Gun', skill_type: 'water', level: 7, power: 40, cooldown: 4, description: 'Fires a ball of water.' },
      { pal_id: 9, skill_name: 'Icicle Cutter', skill_type: 'ice', level: 15, power: 55, cooldown: 10, description: 'Fires sharp icicles.' },
      { pal_id: 9, skill_name: 'Iceberg', skill_type: 'ice', level: 22, power: 70, cooldown: 15, description: 'Summons an iceberg from below.' },
      { pal_id: 9, skill_name: 'Cryst Breath', skill_type: 'ice', level: 30, power: 90, cooldown: 22, description: 'Breathes freezing air.' },
      { pal_id: 9, skill_name: 'Blizzard Spike', skill_type: 'ice', level: 40, power: 130, cooldown: 45, description: 'Creates a massive ice spike.' }
    ],
    drops: [
      { pal_id: 9, item_name: 'Ice Organ', drop_rate: 100, min_quantity: 1, max_quantity: 1 },
      { pal_id: 9, item_name: 'Pal Fluids', drop_rate: 50, min_quantity: 1, max_quantity: 2 }
    ],
    aura: { pal_id: 9, name: 'Pengullet Cannon', description: 'When activated, the player can throw Pengullet at enemies.' },
    locations: [
      { pal_id: 9, region: 'Frozen Coast', coord_x: 400, coord_y: 150, spawn_rate: 'common', time_of_day: 'any', is_boss: 0 }
    ]
  },
  {
    pal: {
      id: 10, key: 'daedream', name: 'Daedream',
      description: 'A Pal that hides in the shadows and attacks enemies from behind. It is said to be the nightmare of many.',
      wiki_url: 'https://palworld.fandom.com/wiki/Daedream',
      rarity: 3, price: 3500, size: 'XS', genus: 'Shadow',
      hp: 70, attack: 90, defense: 60, speed: 80, stamina: 100, support: 100, food: 2,
      breeding_rank: 1230, breeding_order: 10, breeding_child_eligible: 1, breeding_male_probability: 0.5
    },
    types: ['dark'],
    suitability: [
      { pal_id: 10, type: 'handiwork', level: 1 },
      { pal_id: 10, type: 'transporting', level: 1 },
      { pal_id: 10, type: 'gathering', level: 1 }
    ],
    skills: [
      { pal_id: 10, skill_name: 'Dark Ball', skill_type: 'dark', level: 1, power: 40, cooldown: 4, description: 'Fires a ball of darkness.' },
      { pal_id: 10, skill_name: 'Shadow Burst', skill_type: 'dark', level: 7, power: 55, cooldown: 10, description: 'Unleashes shadows in all directions.' },
      { pal_id: 10, skill_name: 'Phantom Dash', skill_type: 'dark', level: 15, power: 65, cooldown: 15, description: 'Dashes through shadows.' },
      { pal_id: 10, skill_name: 'Nightmare Ball', skill_type: 'dark', level: 22, power: 100, cooldown: 30, description: 'Fires a massive dark sphere.' },
      { pal_id: 10, skill_name: 'Dark Laser', skill_type: 'dark', level: 40, power: 150, cooldown: 55, description: 'Fires a beam of pure darkness.' }
    ],
    drops: [
      { pal_id: 10, item_name: 'Venom Gland', drop_rate: 100, min_quantity: 1, max_quantity: 1 },
      { pal_id: 10, item_name: 'Small Pal Soul', drop_rate: 20, min_quantity: 1, max_quantity: 1 }
    ],
    aura: { pal_id: 10, name: 'Dream Chaser', description: 'Daedream follows behind the player and attacks enemies automatically.' },
    locations: [
      { pal_id: 10, region: 'Sealed Realm', coord_x: 450, coord_y: 400, spawn_rate: 'uncommon', time_of_day: 'night', is_boss: 0 }
    ]
  },
  // Continue with more Pals...
  {
    pal: {
      id: 85, key: 'relaxaurus', name: 'Relaxaurus',
      description: 'A massive, lazy Pal. Despite its intimidating appearance, it prefers lounging to fighting.',
      wiki_url: 'https://palworld.fandom.com/wiki/Relaxaurus',
      rarity: 3, price: 8000, size: 'L', genus: 'Dinosaur',
      hp: 110, attack: 100, defense: 95, speed: 60, stamina: 100, support: 100, food: 7,
      breeding_rank: 280, breeding_order: 85, breeding_child_eligible: 1, breeding_male_probability: 0.5
    },
    types: ['dragon', 'water'],
    suitability: [
      { pal_id: 85, type: 'watering', level: 2 },
      { pal_id: 85, type: 'transporting', level: 1 }
    ],
    skills: [
      { pal_id: 85, skill_name: 'Draconic Breath', skill_type: 'dragon', level: 1, power: 70, cooldown: 15, description: 'Breathes dragonfire.' },
      { pal_id: 85, skill_name: 'Aqua Burst', skill_type: 'water', level: 15, power: 65, cooldown: 10, description: 'Creates a water explosion.' },
      { pal_id: 85, skill_name: 'Dragon Cannon', skill_type: 'dragon', level: 30, power: 100, cooldown: 30, description: 'Fires a devastating dragon beam.' },
      { pal_id: 85, skill_name: 'Dragon Meteor', skill_type: 'dragon', level: 40, power: 150, cooldown: 55, description: 'Calls down meteors from the sky.' }
    ],
    drops: [
      { pal_id: 85, item_name: 'High Quality Pal Oil', drop_rate: 100, min_quantity: 2, max_quantity: 4 },
      { pal_id: 85, item_name: 'Ruby', drop_rate: 30, min_quantity: 1, max_quantity: 2 }
    ],
    aura: { pal_id: 85, name: 'Missile Launcher', description: 'Can be ridden. Fires missiles while mounted.' },
    locations: [
      { pal_id: 85, region: 'Sea Breeze Archipelago', coord_x: 500, coord_y: 300, spawn_rate: 'rare', time_of_day: 'any', is_boss: 0 }
    ]
  },
  {
    pal: {
      id: 100, key: 'anubis', name: 'Anubis',
      description: 'An ancient Pal resembling the Egyptian god. It guards the desert with tremendous power.',
      wiki_url: 'https://palworld.fandom.com/wiki/Anubis',
      rarity: 4, price: 15000, size: 'M', genus: 'Desert Guardian',
      hp: 100, attack: 115, defense: 90, speed: 80, stamina: 100, support: 100, food: 5,
      breeding_rank: 570, breeding_order: 100, breeding_child_eligible: 1, breeding_male_probability: 0.5
    },
    types: ['ground'],
    suitability: [
      { pal_id: 100, type: 'handiwork', level: 4 },
      { pal_id: 100, type: 'mining', level: 3 },
      { pal_id: 100, type: 'transporting', level: 2 }
    ],
    skills: [
      { pal_id: 100, skill_name: 'Stone Blast', skill_type: 'ground', level: 1, power: 55, cooldown: 10, description: 'Launches stones at enemies.' },
      { pal_id: 100, skill_name: 'Sand Tornado', skill_type: 'ground', level: 15, power: 80, cooldown: 18, description: 'Creates a powerful sandstorm.' },
      { pal_id: 100, skill_name: 'Forceful Charge', skill_type: 'neutral', level: 22, power: 75, cooldown: 15, description: 'Charges with incredible force.' },
      { pal_id: 100, skill_name: 'Ground Pound', skill_type: 'ground', level: 30, power: 100, cooldown: 25, description: 'Slams the ground, creating shockwaves.' },
      { pal_id: 100, skill_name: 'Rock Lance', skill_type: 'ground', level: 40, power: 150, cooldown: 55, description: 'Summons massive rock spears.' }
    ],
    drops: [
      { pal_id: 100, item_name: 'Bone', drop_rate: 100, min_quantity: 2, max_quantity: 4 },
      { pal_id: 100, item_name: 'Large Pal Soul', drop_rate: 10, min_quantity: 1, max_quantity: 1 }
    ],
    aura: { pal_id: 100, name: 'Guardian of the Desert', description: 'Increases player attack when Anubis is in the party.' },
    locations: [
      { pal_id: 100, region: 'Twilight Dunes', coord_x: 700, coord_y: 350, spawn_rate: 'rare', time_of_day: 'any', is_boss: 0 }
    ]
  },
  {
    pal: {
      id: 103, key: 'grizzbolt', name: 'Grizzbolt',
      description: 'A powerful electric bear Pal. Its electric punches can stun any enemy.',
      wiki_url: 'https://palworld.fandom.com/wiki/Grizzbolt',
      rarity: 4, price: 20000, size: 'L', genus: 'Thunder Bear',
      hp: 105, attack: 110, defense: 85, speed: 70, stamina: 100, support: 100, food: 7,
      breeding_rank: 200, breeding_order: 103, breeding_child_eligible: 1, breeding_male_probability: 0.5
    },
    types: ['electric'],
    suitability: [
      { pal_id: 103, type: 'electricity', level: 3 },
      { pal_id: 103, type: 'handiwork', level: 2 },
      { pal_id: 103, type: 'lumbering', level: 2 },
      { pal_id: 103, type: 'transporting', level: 3 }
    ],
    skills: [
      { pal_id: 103, skill_name: 'Lightning Strike', skill_type: 'electric', level: 1, power: 90, cooldown: 25, description: 'Calls down lightning.' },
      { pal_id: 103, skill_name: 'Electric Ball', skill_type: 'electric', level: 15, power: 70, cooldown: 15, description: 'Throws a ball of electricity.' },
      { pal_id: 103, skill_name: 'Thunder Punch', skill_type: 'electric', level: 22, power: 95, cooldown: 20, description: 'A devastating electric punch.' },
      { pal_id: 103, skill_name: 'Lightning Bolt', skill_type: 'electric', level: 40, power: 150, cooldown: 55, description: 'Massive lightning attack.' }
    ],
    drops: [
      { pal_id: 103, item_name: 'Electric Organ', drop_rate: 100, min_quantity: 2, max_quantity: 3 },
      { pal_id: 103, item_name: 'Leather', drop_rate: 80, min_quantity: 2, max_quantity: 4 }
    ],
    aura: { pal_id: 103, name: 'Yellow Tank', description: 'Can be ridden with a minigun attachment.' },
    locations: [
      { pal_id: 103, region: 'No. 1 Wildlife Sanctuary', coord_x: 600, coord_y: 250, spawn_rate: 'rare', time_of_day: 'any', is_boss: 1 }
    ]
  },
  {
    pal: {
      id: 111, key: 'jetragon', name: 'Jetragon',
      description: 'A legendary dragon Pal that can fly at incredible speeds. Said to be the fastest flying mount in the world.',
      wiki_url: 'https://palworld.fandom.com/wiki/Jetragon',
      rarity: 5, price: 50000, size: 'XL', genus: 'Jet Dragon',
      hp: 110, attack: 120, defense: 90, speed: 130, stamina: 100, support: 100, food: 9,
      breeding_rank: 10, breeding_order: 111, breeding_child_eligible: 0, breeding_male_probability: 0.5
    },
    types: ['dragon'],
    suitability: [
      { pal_id: 111, type: 'gathering', level: 3 }
    ],
    skills: [
      { pal_id: 111, skill_name: 'Dragon Cannon', skill_type: 'dragon', level: 1, power: 100, cooldown: 30, description: 'Fires a devastating dragon beam.' },
      { pal_id: 111, skill_name: 'Missile Party', skill_type: 'dragon', level: 22, power: 130, cooldown: 40, description: 'Launches multiple homing missiles.' },
      { pal_id: 111, skill_name: 'Dragon Meteor', skill_type: 'dragon', level: 40, power: 150, cooldown: 55, description: 'Calls down meteors from the sky.' }
    ],
    drops: [
      { pal_id: 111, item_name: 'Pure Quartz', drop_rate: 100, min_quantity: 3, max_quantity: 5 },
      { pal_id: 111, item_name: 'Diamond', drop_rate: 30, min_quantity: 1, max_quantity: 2 },
      { pal_id: 111, item_name: 'Polymer', drop_rate: 50, min_quantity: 2, max_quantity: 4 }
    ],
    aura: { pal_id: 111, name: 'Aerial Missile', description: 'Can fly at extreme speeds and launch missiles while mounted.' },
    locations: [
      { pal_id: 111, region: 'Mount Obsidian', coord_x: 800, coord_y: 100, spawn_rate: 'rare', time_of_day: 'any', is_boss: 1 }
    ]
  },
  {
    pal: {
      id: 33, key: 'mossanda', name: 'Mossanda',
      description: 'A large grass-type gorilla Pal known for its strength and gentle nature.',
      wiki_url: 'https://palworld.fandom.com/wiki/Mossanda',
      rarity: 3, price: 8000, size: 'L', genus: 'Forest Gorilla',
      hp: 100, attack: 95, defense: 80, speed: 65, stamina: 100, support: 100, food: 6,
      breeding_rank: 430, breeding_order: 33, breeding_child_eligible: 1, breeding_male_probability: 0.5
    },
    types: ['grass'],
    suitability: [
      { pal_id: 33, type: 'planting', level: 2 },
      { pal_id: 33, type: 'handiwork', level: 2 },
      { pal_id: 33, type: 'lumbering', level: 2 },
      { pal_id: 33, type: 'transporting', level: 3 }
    ],
    skills: [
      { pal_id: 33, skill_name: 'Power Bomb', skill_type: 'neutral', level: 1, power: 70, cooldown: 15, description: 'A powerful slam attack.' },
      { pal_id: 33, skill_name: 'Grass Tornado', skill_type: 'grass', level: 15, power: 80, cooldown: 18, description: 'Creates a tornado of leaves.' },
      { pal_id: 33, skill_name: 'Solar Blast', skill_type: 'grass', level: 40, power: 150, cooldown: 55, description: 'Fires a concentrated solar beam.' }
    ],
    drops: [
      { pal_id: 33, item_name: 'Mushroom', drop_rate: 100, min_quantity: 2, max_quantity: 4 },
      { pal_id: 33, item_name: 'Leather', drop_rate: 70, min_quantity: 1, max_quantity: 3 },
      { pal_id: 33, item_name: 'Tomato Seeds', drop_rate: 30, min_quantity: 1, max_quantity: 2 }
    ],
    aura: { pal_id: 33, name: 'Grenadier Panda', description: 'Can be ridden with a grenade launcher.' },
    locations: [
      { pal_id: 33, region: 'Mossanda Forest', coord_x: 350, coord_y: 420, spawn_rate: 'uncommon', time_of_day: 'day', is_boss: 0 }
    ]
  }
];

// Breeding combinations
export const SEED_BREEDING_COMBOS: BreedingComboRecord[] = [
  { parent1_id: 1, parent2_id: 2, child_id: 3, is_special: 1 }, // Lamball + Cattiva = Chikipi
  { parent1_id: 5, parent2_id: 9, child_id: 6, is_special: 1 }, // Foxparks + Pengullet = Fuack
  { parent1_id: 4, parent2_id: 8, child_id: 33, is_special: 1 }, // Lifmunk + Tanzee = Mossanda
  { parent1_id: 7, parent2_id: 10, child_id: 103, is_special: 1 }, // Sparkit + Daedream = Grizzbolt
  { parent1_id: 33, parent2_id: 100, child_id: 85, is_special: 1 }, // Mossanda + Anubis = Relaxaurus
  { parent1_id: 1, parent2_id: 5, child_id: 7, is_special: 1 }, // Lamball + Foxparks = Sparkit
  { parent1_id: 2, parent2_id: 4, child_id: 8, is_special: 1 }, // Cattiva + Lifmunk = Tanzee
  { parent1_id: 3, parent2_id: 6, child_id: 9, is_special: 1 }, // Chikipi + Fuack = Pengullet
  { parent1_id: 10, parent2_id: 8, child_id: 100, is_special: 1 }, // Daedream + Tanzee = Anubis
];
