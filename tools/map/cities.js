/** The cities that come from OpenStreetMap. Everything is measured in metres from `middle`: x to the east, y to the south. */
export const CITIES = {
  kathmandu: {
    south: 27.6985, west: 85.2880, north: 27.7165, east: 85.3160, middle: { lat: 27.7043, lon: 85.3070 },
    // Basantapur has its own, more detailed file.
    // These are built by hand, see src/data/kathmandu.js.
    without: [201223707, 115376623, 255752871, 1413193271, 1413193275, 1414854505, 257438046, 112448570, 1413199978],
    skip: { west: -150, east: 165, north: -112, south: 126 },
  },
  /** Lakeside, with the eastern part of Phewa Lake and the hill of the World Peace Pagoda. */
  pokhara: {
    south: 28.1960, west: 83.9430, north: 28.2240, east: 83.9740, middle: { lat: 28.2090, lon: 83.9580 },
    lakes: [8202581],
    // The pagoda and the temple on the island are built by hand, see src/data/pokhara.js.
    without: [596603713, 418261030],
  },
  /** Sauraha in Chitwan, with the East Rapti river and the edge of the national park. The rivers are so wide that the map has their shores. */
  chitwan: {
    south: 27.5680, west: 84.4800, north: 27.5890, east: 84.5090, middle: { lat: 27.5785, lon: 84.4950 },
    // The tracks in the jungle are for walking.
    tracks: 'path',
    lakes: [348811704, 1014516131, 543301956, 543303213, 1007974618],
  },
  /** Namche Bazaar in its bowl on the mountain side. */
  namche: {
    south: 27.7975, west: 86.7035, north: 27.8125, east: 86.7235, middle: { lat: 27.8050, lon: 86.7120 },
  },
};

/** The question for the Overpass API, https://overpass-api.de. */
export const question = ({ south, west, north, east }) => `[out:json][timeout:170][bbox:${south},${west},${north},${east}];
(way["building"];relation["building"];relation["natural"="water"];way["highway"];way["leisure"~"park|garden|pitch"];way["landuse"~"grass|forest"];way["natural"];way["waterway"];);
out body geom;`;
