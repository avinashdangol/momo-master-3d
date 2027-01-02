/**
 * Namche Bazaar. Houses, trails and names come from OpenStreetMap (src/assets/namche.city.gz), the heights of the
 * slope from SRTM (src/assets/namche.heights.gz). What is written here is our own design.
 * Places are in metres from the middle of the map, x to the east, y to the south.
 */
/** Level places on the slope: for the stall, and for everything where one sits. */
export const padsOf = ({ stall, level, eateries, spots, monuments }) => [
  { x: stall.x, y: stall.y, ...level }, ...[...eateries, ...spots].map(({ x, y }) => ({ x, y, flat: 6, foot: 12 })),
  ...monuments.filter(({ kind }) => kind === 'stupa').map(({ x, y, size }) => ({ x, y, flat: size * 0.5 + 4, foot: size + 8 })),
];

export const NAMCHE = {
  id: 'namche',
  /** Above the stupa, with the houses of the bowl behind the stall. */
  stall: { x: -218, y: 137, turn: 0 },
  paving: { x: -218, y: 137, width: 15, depth: 12 },
  level: { flat: 17, foot: 30 },
  base: 'grass', slope: 'grass', alpine: true, hillColor: 0x66705a, hillHeight: 26, hillDepth: 260,
  /** No road leads to Namche, so everybody walks. */
  onFoot: true,
  hills: [], villages: [],
  monuments: [
    { id: 'stupa', kind: 'stupa', x: -239, y: 159, size: 9 },
    { id: 'flags1', kind: 'flag_line', x: -222, y: 172, size: 17, turn: 15 }, { id: 'flags2', kind: 'flag_line', x: -236, y: 120, size: 12, turn: 70 },
    { id: 'flags3', kind: 'flag_line', x: 326, y: 262, size: 22, turn: 60 }, { id: 'flags4', kind: 'flag_line', x: 98, y: 44, size: 16, turn: -40 },
  ],
  /** The houses that are monasteries: places inside of them. */
  gompas: [[-326, 1]],
  /** Yaks carry loads up and down the main steps. Others rest on the slope. */
  animals: [
    ...[0, 5.5, 11].map((behind) => ({ kind: 'yak', x: -220, y: 160, turn: 0, behind, trail: [[-213.5, 166], [-221, 158.5], [-189, 115], [-174, 93], [-157, 76]] })),
    { kind: 'yak', x: -60, y: 190, turn: 30 }, { kind: 'yak', x: -51, y: 197, turn: 140 }, { kind: 'yak', x: -300, y: -75, turn: 80 }, { kind: 'yak', x: 60, y: 20, turn: 200 }, { kind: 'yak', x: 300, y: 250, turn: 60 },
  ],
  quarters: [
    { id: 'namche_stupa', x: -238, y: 158, reach: 22 }, { id: 'namche_gompa', x: -318, y: -2, reach: 30 }, { id: 'namche_bazaar', x: -170, y: 40, reach: 75 },
    { id: 'sherpa_museum', x: 240, y: -4, reach: 40 }, { id: 'tenzing_center', x: 300, y: 225, reach: 45 }, { id: 'everest_view', x: 326, y: 270, reach: 26 },
  ],
  landmarks: [
    { id: 'namche_stupa', x: -226, y: 166 }, { id: 'namche_gompa', x: -300, y: 6 }, { id: 'sherpa_museum', x: 228, y: 22 }, { id: 'everest_view', x: 322, y: 262 },
  ],
  spots: [
    { id: 'bowl', x: -206, y: 168, view: [-180, 60], drink: true },
    { id: 'thamserku', x: 92, y: 36, view: [-60, 60], drink: false },
    { id: 'everest', x: 318, y: 268, view: [400, 190], drink: false },
  ],
  boats: [],
  /** Our own food stalls, where the map has room beside a trail: see tools/map/find-places.mjs. */
  eateries: [
    { id: 'namche_bazaar', food: 'dalbhat', x: -150.5, y: 113.2, turn: 104 },
    { id: 'sherpa_museum', food: 'dalbhat', x: 199.9, y: 33.9, turn: -60 },
    { id: 'tenzing_center', food: 'dalbhat', x: 290.4, y: 199.6, turn: 48 },
    { id: 'namche_gompa', food: 'tea', x: -288.5, y: 23.6, turn: 33 },
    { id: 'sherpa_museum', food: 'tea', x: 124.2, y: -19.2, turn: -95 },
    { id: 'namche_bazaar', food: 'chatpate', x: -115.1, y: 60, turn: -125 },
    { id: 'namche_bazaar', food: 'panipuri', x: -93.2, y: 108.1, turn: 121 },
  ],
  /** Kongde Ri, Khumbila, Everest with Lhotse, Ama Dablam, Thamserku and Kusum Kanguru, roughly in their real directions. */
  peaks: [[-118, 9], [-102, 14], [-90, 11.5], [-58, 7], [-28, 8], [-6, 14], [10, 9], [38, 8], [46, 9.5], [52, 8.5], [67, 11], [88, 11.5], [103, 15.5], [118, 11], [139, 12], [156, 7]],
};
