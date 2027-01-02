/**
 * Kathmandu around the square. Houses, roads, rivers and parks come from OpenStreetMap (src/assets/kathmandu.city.gz).
 * What is written here is our own design. Places are in metres from the middle of the map, x to the east, y to the south.
 */

/**
 * The hill of Swayambhu. The map has no heights, so its shape is ours: about half as high as the real one,
 * so that the way up is a walk of a minute.
 */
export const HILL = { x: -1640, y: -1192, top: 58, foot: 175, height: 34 };

/** Well-known buildings. Sizes are in metres. They stand where they are on the map. */
export const MONUMENTS = [
  { id: 'dharahara', kind: 'tower', x: 508, y: 417, size: 14, height: 72 },
  { id: 'swayambhu', kind: 'stupa', x: -1637, y: -1178, size: 24 },
  { id: 'pratappur', kind: 'shikhara', x: -1619, y: -1184, size: 7, height: 17 },
  { id: 'anantapur', kind: 'shikhara', x: -1628, y: -1159, size: 7, height: 17 },
  { id: 'rani_pokhari', kind: 'pond_temple', x: 819, y: -390, size: 9 },
];

/** Parts of the city whose name is shown where no road has one. The smallest circle counts. */
export const QUARTERS = [
  { id: 'dharahara', x: 508, y: 417, reach: 70 }, { id: 'swayambhu', x: -1640, y: -1190, reach: 120 }, { id: 'rani_pokhari', x: 800, y: -389, reach: 120 },
  { id: 'asan', x: 420, y: -330, reach: 110 }, { id: 'thahiti', x: 383, y: -679, reach: 70 }, { id: 'ratna_park', x: 809, y: -204, reach: 110 },
];

/** Where the map and the arrow can lead to. */
export const LANDMARKS = [
  { id: 'basantapur', x: 20, y: 60 }, { id: 'kal_bhairab', x: 9, y: -40 }, { id: 'dharahara', x: 512, y: 440 }, { id: 'new_road', x: 503, y: 110 }, { id: 'asan', x: 420, y: -330 },
  { id: 'rani_pokhari', x: 706, y: -389 }, { id: 'swayambhu', x: -1612, y: -1200 },
];
