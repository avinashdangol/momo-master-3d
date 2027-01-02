/**
 * Basantapur, the square around the old royal palace of Kathmandu.
 * Outlines and lanes come from OpenStreetMap (src/assets/basantapur.json). What is written here is
 * our own design: the map does not say how the buildings look. Places are in metres from the
 * middle of the map, x to the east and y to the south.
 */

/** Where the momo stall stands, on the open square south of the palace. `turn` is in degrees, 0 looks to the north, less than 0 to the west. */
export const STALL_PLACE = { x: 40, y: 74, turn: -38 };

/** The stone paving of the old square and the lanes around it: its middle and its size. The city begins behind it. */
export const SQUARE = { x: 7.5, y: 7, width: 315, depth: 238 };

/**
 * How well-known buildings are built, by their number in OpenStreetMap. Everything else becomes a house.
 * `steps` are the stone platform: [width, top]. `roofs` are [width, lower edge, upper edge].
 * Sizes marked with * come from the map, the rest is our design.
 */
export const LANDMARKS = {
  183562980: { name: 'Maju Dega', kind: 'temple', steps: [[23, 0.9], [20.5, 1.7], [18.5, 2.6], [16.5, 3.6], [14.8, 4.5], [12.6, 5.4], [10.8, 6]], body: 7.6, roofs: [[14.8, 9.2, 12.4], [11.6, 13.6, 16.4], [8.4, 17.4, 21]], stairs: 'east' },
  1414593331: { name: 'Trailokya Mohan', kind: 'temple', steps: [[12.6, 0.8], [11, 1.8], [9.8, 2.8]], body: 5.4, roofs: [[11.6, 6.2, 9], [8.8, 9.9, 12.3], [5.8, 13.1, 16.5]], stairs: 'south' },
  185882281: { name: 'Shiva Parvati', kind: 'house', steps: 1.2, levels: 2, height: 6.6, fine: true },
  111984927: { name: 'Narayan', kind: 'temple', steps: [[12.4, 0.8], [10.6, 1.6], [9, 2.4]], body: 4.6, roofs: [[9, 5.4, 7.8], [6, 8.8, 12]], stairs: 'south' },
  169429518: { name: 'Jagannath', kind: 'temple', steps: [[13.8, 0.9], [11.8, 1.8]], body: 7, roofs: [[12.4, 5.6, 8.8], [8.2, 10, 13.8]], stairs: 'west' },
  169429514: { name: 'Gopinath', kind: 'temple', steps: [[9.6, 0.9], [8.4, 1.8], [7.4, 2.7]], body: 4.6, roofs: [[8.8, 5.6, 7.9], [6.6, 8.7, 10.7], [4.4, 11.4, 13.9]], stairs: 'west' },
  169429525: { name: 'Kageshwor', kind: 'temple', steps: [[10.4, 0.7], [8.6, 1.4]], body: 5, roofs: [[8.2, 4.8, 6.6]], dome: 3, stairs: 'south' },
  196261745: { name: 'Kal Bhairab', kind: 'shrine', steps: [[5.2, 0.5]] },
  1414600808: { name: 'Taleju', kind: 'temple', steps: [[44, 2], [32, 4.5], [27, 7], [22.5, 9.5], [19, 12]], body: 11, roofs: [[19.5, 15.8, 19.4], [15, 21, 25], [10.5, 27, 32.5]], gilded: true, stairs: 'south' },
  183558418: { name: 'Kasthamandap', kind: 'temple', steps: [[20.5, 0.6], [19, 1.1]], body: 13.4, roofs: [[19.5, 5, 9], [13.4, 10.6, 14], [7, 15.2, 18.8]], open: true, stairs: 'east' },
  907080047: { name: 'Krishna (Chasin Dega)', kind: 'temple', steps: [[11.4, 0.7], [10, 1.4], [8.8, 2.1]], body: 5, roofs: [[8.8, 5, 7.2], [6.6, 8, 9.9], [4.4, 10.6, 13.2]], stairs: 'south' },
  907080044: { name: 'Saraswati', kind: 'temple', steps: [[5.4, 0.6], [4.6, 1.1]], body: 2.8, roofs: [[5, 3.7, 5.2], [3.2, 5.9, 7.8]], stairs: 'south' },
  1028854863: { name: 'Small stone temple', kind: 'spire' },
  183563646: { name: 'Taleju Bell', kind: 'bell' },
  2688997: { name: 'Kumari House', kind: 'palace', height: 9, fine: true },
  12314010: { name: 'Lohan Chowk', kind: 'palace', height: 10, fine: true },
  12339740: { name: 'Nasal Chowk', kind: 'palace', height: 9.5, fine: true },
  12339739: { name: 'Mohan Chowk', kind: 'palace', height: 9, fine: true },
  12314011: { kind: 'palace', height: 9 },
  12314015: { kind: 'palace', height: 9 },
  247501389: { name: 'Gaddi Baithak', kind: 'grand', height: 15 },
  910121098: { kind: 'palace', height: 10 },
  906935471: { kind: 'palace', height: 9.5 },
  906985354: { kind: 'palace', height: 9.5, fine: true },
  183559497: { name: 'Laxmi Narayan Sattal', kind: 'house', levels: 2, fine: true },
  183559499: { name: 'Simha Sattal', kind: 'house', levels: 2, height: 5.6, fine: true },
  196809461: { name: 'Maru Ganesh house', kind: 'house', levels: 3, fine: true },
};

/** Towers that rise out of the palace: the corners of Lohan Chowk. The first is the nine-storey Basantapur Tower. */
export const TOWERS = [
  { name: 'Basantapur Tower', x: 68.4, y: 48.6, size: 11.6, top: 15, roofs: [[14.6, 15, 17.4], [11.6, 20, 22.2], [8.4, 24.6, 29]] },
  { name: 'Kirtipur Tower', x: 62.6, y: 21, size: 6.4, top: 11.6, roofs: [[8.2, 11.6, 13], [5.6, 14.4, 17]], gilded: true },
  { name: 'Bhaktapur Tower', x: 91.5, y: 27.5, size: 7, top: 12, roofs: [[9.2, 12, 13.8], [6.2, 15.2, 18.2]] },
  { name: 'Lalitpur Tower', x: 86.5, y: 52.5, size: 6.6, top: 11.8, roofs: [[8.8, 11.8, 13.6], [5.8, 14.8, 17.6]] },
];
/** How far the palace is turned from north, in radians. */
export const PALACE_TURN = 0.2;

/** Shop names are invented. None of them belongs to a real business. */
export const SIGNS = [
  { text: 'हिमाल चिया पसल  ·  TEA', back: '#274a3a', front: '#f2dca0' },
  { text: 'CURIO HOUSE', back: '#7d2420', front: '#f6e6c4' },
  { text: 'नेवा: खाजा घर', back: '#23355c', front: '#f4e9d2' },
  { text: 'PASHMINA CORNER', back: '#5a2b56', front: '#f3dfe8' },
  { text: 'थाङ्का  ·  THANGKA ART', back: '#b5772a', front: '#2b1508' },
  { text: 'SPICE & TEA', back: '#8a3a1a', front: '#ffe3ae' },
  { text: 'मःमः  ·  LASSI', back: '#1f5a63', front: '#ffeec4' },
  { text: 'KHUKURI & BRASS', back: '#2e2622', front: '#e6c069' },
];

/** Market stalls on the square: a table of goods, or a food cart. `turn` is in degrees, 0 faces south. */
export const MARKET = [
  { x: 14, y: 75, turn: 192, kind: 'curios' }, { x: 9, y: 74, turn: 192, kind: 'masks' }, { x: 4, y: 73, turn: 192, kind: 'cloth' },
  { x: 14, y: 80.5, turn: 12, kind: 'cloth' }, { x: 9, y: 79.5, turn: 12, kind: 'curios' }, { x: 4, y: 78.5, turn: 12, kind: 'brass' },
  { x: 24, y: 92, turn: 180, kind: 'fruit' }, { x: 29, y: 92.6, turn: 180, kind: 'tea' },
  { x: -66, y: -24, turn: 105, kind: 'fruit' }, { x: -90.5, y: 42.2, turn: 180, kind: 'flowers' }, { x: -87.5, y: 24, turn: 20, kind: 'flowers' },
  { x: -24.9, y: -49, turn: 40, kind: 'cloth' }, { x: 96, y: 66.4, turn: 0, kind: 'fruit' },
];

/** The heights that are not on the map: metres for the ground floor and for each floor above it. */
export const FLOORS = { ground: 2.9, upper: 2.55 };
