/** What one can eat on a break or after work. Prices are invented. `guests` is how many guests tip more afterwards. */
export const FOODS = {
  dalbhat: { price: 320, seconds: 9, guests: 4, drink: false },
  tea: { price: 30, seconds: 5, guests: 1, drink: true },
  chatpate: { price: 60, seconds: 6, guests: 2, drink: false },
  panipuri: { price: 80, seconds: 6, guests: 2, drink: false },
};

/**
 * Food stalls in the city, in metres from the middle of the map. The lanes are real, the stalls are our own
 * idea: tools/map/find-places.mjs looked for free room beside the lanes. `turn` is in degrees, 0 faces south.
 */
export const EATERIES = [
  { id: 'jhochhen', food: 'dalbhat', x: 52.1, y: 147.4, turn: -97 },
  { id: 'asan', food: 'dalbhat', x: 396.9, y: -281.7, turn: -33 },
  { id: 'dharahara', food: 'dalbhat', x: 554, y: 326.5, turn: 132 },
  { id: 'swayambhu', food: 'dalbhat', x: -1371.5, y: -1162.6, turn: -107 },
  { id: 'dharahara', food: 'tea', x: 510.5, y: 457.2, turn: -167 },
  { id: 'ratna_park', food: 'tea', x: 732.9, y: -186.1, turn: 65 },
  { id: 'thahiti', food: 'tea', x: 376, y: -652.3, turn: -161 },
  { id: 'swayambhu', food: 'tea', x: -1371.7, y: -1075.2, turn: -49 },
  { id: 'dharahara', food: 'chatpate', x: 566.4, y: 460, turn: -168 },
  { id: 'ratna_park', food: 'chatpate', x: 743.1, y: -282.2, turn: -177 },
  { id: 'maru', food: 'chatpate', x: -122.3, y: 139.6, turn: 106 },
  { id: 'dharahara', food: 'panipuri', x: 593.7, y: 359, turn: -168 },
  { id: 'indra_chowk', food: 'panipuri', x: 242.7, y: -132.1, turn: 100 },
  { id: 'new_road', food: 'panipuri', x: 437.6, y: 110.9, turn: -174 },
];
