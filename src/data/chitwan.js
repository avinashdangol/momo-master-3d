/**
 * Sauraha in Chitwan. Houses, roads, rivers and jungle trails come from OpenStreetMap (src/assets/chitwan.city.gz).
 * What is written here is our own design. Places are in metres from the middle of the map, x to the east, y to the south.
 */
export const CHITWAN = {
  id: 'chitwan',
  /** The stall stands on the bank of the East Rapti river, with the water behind it. */
  stall: { x: -206, y: 418, turn: -125 },
  paving: { x: -206, y: 418, width: 20, depth: 15 },
  base: 'grass', slope: 'grass', hillColor: 0x5c8350, hillHeight: 11,
  hills: [],
  villages: [{ x: 900, y: 0, reach: 640 }, { x: -900, y: -600, reach: 620 }, { x: -165, y: 410, reach: 60 }, { x: 500, y: 700, reach: 250 }],
  /** Dense jungle with tall grass: between the two rivers, and on the far bank. */
  jungle: [
    [[-95, 600], [20, 640], [110, 715], [220, 760], [245, 900], [300, 1060], [330, 1163], [-250, 1163], [-170, 930], [-110, 740]],
    [[-1480, -40], [-800, -200], [-440, -190], [-400, 0], [-340, 230], [-300, 420], [-230, 540], [-150, 545], [-170, 700], [-260, 920], [-330, 1163], [-1480, 1163]],
  ],
  monuments: [
    { id: 'watchtower', kind: 'watchtower', x: 36, y: 800, size: 4 },
    ...[[-252, 398, 55], [-247, 408, 62], [-262, 380, 58], [-104, 640, 80], [-300, 330, 65], [-170, 528, 20]].map(([x, y, turn], i) => ({ id: `canoe${i}`, kind: 'boat', x, y, turn, size: 8, color: 6 })),
  ],
  /** They live on their own. Deer run when somebody comes too near. */
  animals: [
    { kind: 'rhino', x: -30, y: 742, turn: 40 }, { kind: 'rhino', x: 95, y: 812, turn: 200 }, { kind: 'rhino', x: -95, y: 905, turn: 120 },
    { kind: 'elephant', x: 8, y: 868, turn: 75 }, { kind: 'elephant', x: 26, y: 878, turn: 110, size: 0.55 }, { kind: 'elephant', x: -60, y: 690, turn: -30 },
    { kind: 'deer', x: 62, y: 745, turn: 10 }, { kind: 'deer', x: 67, y: 749, turn: 80 }, { kind: 'deer', x: 58, y: 752, turn: 160 }, { kind: 'deer', x: -40, y: 820, turn: 30 }, { kind: 'deer', x: -46, y: 826, turn: 210 }, { kind: 'deer', x: 110, y: 890, turn: 300 },
    { kind: 'gharial', x: -99, y: 672, turn: 100 }, { kind: 'gharial', x: -103, y: 690, turn: 80 },
  ],
  quarters: [
    { id: 'rapti_bank', x: -206, y: 418, reach: 34 }, { id: 'sauraha_chowk', x: -80, y: 128, reach: 40 }, { id: 'jungle', x: 40, y: 860, reach: 230 }, { id: 'tharu_museum', x: 1238, y: -429, reach: 60 },
  ],
  landmarks: [
    { id: 'rapti_bank', x: -196, y: 432 }, { id: 'sauraha_chowk', x: -82, y: 134 }, { id: 'watchtower', x: 36, y: 792 }, { id: 'tharu_museum', x: 1222, y: -420 },
  ],
  spots: [
    { id: 'sunset', x: -222, y: 400, view: [-330, 350], drink: true },
    { id: 'riverside', x: -196, y: 446, view: [-280, 520], drink: false },
    { id: 'clearing', x: 52, y: 772, view: [64, 750], drink: false },
  ],
  boats: [{ id: 'jungle', x: -240, y: 394, to: [-88, 662] }, { id: 'rapti_bank', x: -92, y: 655, to: [-232, 392] }],
  /** Our own food stalls, where the map has room beside a road: see tools/map/find-places.mjs. */
  eateries: [
    { id: 'main_street', food: 'dalbhat', x: -82.5, y: 77.5, turn: 92 },
    { id: 'east_sauraha', food: 'dalbhat', x: 131.7, y: 430.6, turn: 90 },
    { id: 'east_sauraha', food: 'dalbhat', x: 893.3, y: 102.9, turn: 102 },
    { id: 'rapti_bank', food: 'tea', x: -157.2, y: 439, turn: 105 },
    { id: 'main_street', food: 'tea', x: -58.8, y: -298.2, turn: 100 },
    { id: 'sauraha_chowk', food: 'chatpate', x: -94.5, y: 167.6, turn: 101 },
    { id: 'east_sauraha', food: 'chatpate', x: 540.4, y: 439.7, turn: -65 },
    { id: 'main_street', food: 'panipuri', x: -77.5, y: -72.4, turn: 92 },
  ],
  /** On clear days one sees the snow mountains far in the north. */
  peaks: [[-40, 2], [-22, 2.6], [-10, 2.5], [2, 2.8], [14, 3], [27, 2.7], [42, 2]],
};
