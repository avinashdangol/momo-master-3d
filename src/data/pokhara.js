/**
 * Lakeside in Pokhara. Houses, roads, the lake, its island and the trails come from OpenStreetMap (src/assets/pokhara.city.gz).
 * What is written here is our own design. Places are in metres from the middle of the map, x to the east, y to the south.
 */
export const POKHARA = {
  id: 'pokhara',
  /** The stall stands at the boat landing, with the lake behind it. `turn` as in data/basantapur.js. */
  stall: { x: -254, y: 104, turn: -90 },
  /** The stone landing around it. */
  paving: { x: -258, y: 115.5, width: 24, depth: 47 },
  /** What lies between the houses, and on the hills. */
  base: 'grass', slope: 'grass', hillColor: 0x4f7a52,
  /** The map has no heights. Both hills are about a quarter as high as the real ones. */
  hills: [{ x: -1306, y: 880, top: 55, foot: 590, height: 72 }, { x: -330, y: 1160, top: 130, foot: 400, height: 40 }],
  /** Small farm houses without shops stand here. The hills have them too. */
  villages: [{ x: -1200, y: 220, reach: 330 }],
  monuments: [
    { id: 'peace_pagoda', kind: 'pagoda', x: -1301, y: 883, size: 26 },
    { id: 'tal_barahi', kind: 'lake_temple', x: -458, y: 166, size: 7 },
    ...[[-281, 98, 12], [-283, 112, -8], [-280, 127, 20], [-287, 134, 65], [-262, 40, 95], [-268, 20, 70], [-345, 60, 40], [-380, 250, 150], [-330, -140, 10], [-520, 90, 75], [-700, 60, 30], [-262, -210, 85], [-258, -228, 100], [-985, 190, 30]]
      .map(([x, y, turn], i) => ({ id: `boat${i}`, kind: 'boat', x, y, turn, size: 6, color: i })),
  ],
  quarters: [
    { id: 'barahi_ghat', x: -250, y: 115, reach: 32 }, { id: 'tal_barahi', x: -437, y: 172, reach: 42 }, { id: 'peace_pagoda', x: -1301, y: 883, reach: 60 },
    { id: 'raniban', x: -300, y: 1050, reach: 420 },
  ],
  landmarks: [
    { id: 'barahi_ghat', x: -240, y: 116 }, { id: 'tal_barahi', x: -440, y: 180 }, { id: 'peace_pagoda', x: -1278, y: 868 }, { id: 'lake_view', x: -192, y: -619 }, { id: 'dam_side', x: 1132, y: 1293 },
  ],
  /** Benches. `view` is where one looks. */
  spots: [
    { id: 'lake', x: -236.5, y: 66, view: [-400, 60], drink: true },
    { id: 'footpath', x: -226, y: -76, view: [-420, -120], drink: false },
    { id: 'island', x: -424, y: 164, view: [-424, 20], drink: false },
    { id: 'pagoda', x: -1291, y: 846, view: [-1291, 200], drink: true },
  ],
  /** Boats carry one over the lake: from a landing to another one. The price is invented. */
  boats: [
    { id: 'tal_barahi', x: -268, y: 118, to: [-409, 170] }, { id: 'anadu', x: -266, y: 131, to: [-1010, 168] },
    { id: 'barahi_ghat', x: -410, y: 176, to: [-262, 122] }, { id: 'barahi_ghat', x: -1006, y: 160, to: [-262, 128] },
  ],
  /** Our own food stalls, where the map has room beside a road: see tools/map/find-places.mjs. */
  eateries: [
    { id: 'lakeside', food: 'dalbhat', x: -86.1, y: -247.8, turn: -86 },
    { id: 'hotels', food: 'dalbhat', x: 139.1, y: 239.8, turn: -78 },
    { id: 'lakeside', food: 'dalbhat', x: 432.8, y: 502.1, turn: 33 },
    { id: 'barahi_ghat', food: 'tea', x: -188.1, y: 102.5, turn: -24 },
    { id: 'camping_chok', food: 'tea', x: -96.7, y: -577.0, turn: -157 },
    { id: 'lakeside', food: 'tea', x: 822.8, y: 696.0, turn: -30 },
    { id: 'barahi_path', food: 'chatpate', x: -71.1, y: 57.2, turn: -22 },
    { id: 'hotels', food: 'chatpate', x: 334.5, y: 333.7, turn: -50 },
    { id: 'lakeside', food: 'panipuri', x: -88.6, y: -90.8, turn: 82 },
    { id: 'hotels', food: 'panipuri', x: 458.6, y: 343.2, turn: 120 },
  ],
  /** From the lake one sees the Annapurna range. [degrees to the east of north, height in degrees], rounded from the real peaks. */
  peaks: [[-62, 5], [-50, 6.2], [-38, 7], [-29, 8.4], [-23, 9.7], [-20, 9.2], [-14, 7.6], [-8, 7.2], [-2.3, 11], [-1, 10.9], [4.5, 9], [11, 8], [18.5, 9.9], [24, 10.2], [30, 8.4], [37, 9.2], [46, 7], [60, 5.4]],
};
export const BOAT_PRICE = 100;
