/** The cities that come from OpenStreetMap. Everything is measured in metres from `middle`: x to the east, y to the south. */
export const CITIES = {
  kathmandu: {
    south: 27.6985, west: 85.2880, north: 27.7165, east: 85.3160, middle: { lat: 27.7043, lon: 85.3070 },
    // Basantapur has its own, more detailed file.
    // These are built by hand, see src/data/kathmandu.js.
    without: [201223707, 115376623, 255752871, 1413193271, 1413193275, 1414854505, 257438046, 112448570, 1413199978],
    skip: { west: -150, east: 165, north: -112, south: 126 },
  },
};

/** The question for the Overpass API, https://overpass-api.de. */
export const question = ({ south, west, north, east }) => `[out:json][timeout:170][bbox:${south},${west},${north},${east}];
(way["building"];relation["building"];way["highway"];way["leisure"~"park|garden|pitch"];way["landuse"~"grass|forest"];way["natural"];way["waterway"];);
out body geom;`;
