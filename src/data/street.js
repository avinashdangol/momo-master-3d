/** What moves on the street behind the stall. Distances are in metres, speeds in metres per second. */

/** Everything appears and disappears at this distance to the side, just outside the widest screen. */
export const STREET_EDGE = 14;

/** People and vehicles in one lane keep their order and never overlap. `direction` 1 is to the right on screen. */
export const ROAD_LANES = [
  // Nepal drives on the left, so the lane nearest to the stall runs from right to left.
  { z: -5.35, direction: -1, gap: 1.1, pause: [2, 6] },
  { z: -7.15, direction: 1, gap: 1.1, pause: [2, 6] },
];
export const WALKING_LANES = [
  { z: -4, direction: 1, gap: 0.6, pause: [4, 11] },
  { z: -8.65, direction: -1, gap: 0.6, pause: [2, 7] },
  { z: -9.2, direction: 1, gap: 0.6, pause: [2, 7] },
];

/** Each entry is one vehicle, on the street at most once at a time. `engine` picks its sound. */
export const VEHICLES = [
  { type: 'scooter', engine: 'scooter', length: 1.8, speed: 4.4, paint: 0xb9301f, shirt: 0x44618c, helmet: 0x20262e },
  { type: 'scooter', engine: 'scooter', length: 1.8, speed: 4.8, paint: 0x2c6e73, shirt: 0xcfc8b8, helmet: 0xb9301f },
  { type: 'scooter', engine: 'scooter', length: 1.8, speed: 4.1, paint: 0xd9d4c8, shirt: 0x7a4f6e, helmet: 0xe2b23c },
  { type: 'car', engine: 'car', length: 3.3, speed: 3.9, paint: 0xe9e6dd },
  { type: 'car', engine: 'car', length: 3.3, speed: 4.3, paint: 0x3f6f8f },
  { type: 'tempo', engine: 'electric', length: 2.9, speed: 3.2, paint: 0xe9e6dd, trim: 0x3f8a54 },
  { type: 'microbus', engine: 'bus', length: 4.3, speed: 3.4, paint: 0xe4ded0, trim: 0x2f6f9c },
  { type: 'bicycle', engine: null, length: 1.7, speed: 2.3, paint: 0x24343f, shirt: 0xb98a3a },
];

/** People who walk past without ordering. `who` is a name from characters.js, `shirt` one of their shirts. */
export const PASSERSBY = [
  { who: 'Nabin', accessory: 'topi', shirt: 1, speed: 0.95, dress: 'chhetri' },
  { who: 'Anisha', accessory: null, shirt: 1, speed: 1.15 },
  { who: 'Sujal', accessory: 'backpack', shirt: 1, speed: 1.4 },
  { who: 'Kabita', accessory: null, shirt: 2, speed: 1.05, dress: 'newar' },
  { who: 'Dipak', accessory: 'beanie', shirt: 1, speed: 1.25 },
  { who: 'Rohan', accessory: 'tie', shirt: 1, speed: 1.5 },
];

/** What moves through Basantapur. Cars and buses do not drive here, because the real lanes around the square are for people on foot. */
export const BASANTAPUR_VEHICLES = VEHICLES.filter(({ type }) => type === 'scooter' || type === 'bicycle').map((vehicle) => ({ ...vehicle, speed: vehicle.speed * 0.72 }));
export const BASANTAPUR_PASSERSBY = [
  ...PASSERSBY,
  { who: 'Mina', accessory: null, shirt: 2, speed: 0.8, dress: 'gurung' },
  { who: 'Asmita', accessory: 'backpack', shirt: 1, speed: 1.3 },
  { who: 'Bikash', accessory: null, shirt: 2, speed: 1.35 },
  { who: 'Sarita', accessory: null, shirt: 1, speed: 1.1 },
  { who: 'Pema', accessory: null, shirt: 0, speed: 1.2, dress: 'tamang' },
  { who: 'Prakash', accessory: 'topi', shirt: 0, speed: 1, dress: 'bahun' },
];

/** What drives on the roads of the wide city. `least` is the width of the narrowest lane, in metres. */
export const CITY_VEHICLES = [
  ...VEHICLES.filter(({ type }) => type === 'scooter').map((vehicle) => ({ ...vehicle, speed: vehicle.speed * 1.25, least: 4.4 })),
  ...VEHICLES.filter(({ type }) => type === 'car').map((vehicle) => ({ ...vehicle, speed: vehicle.speed * 1.5, least: 5.4 })),
  { type: 'car', engine: 'car', length: 3.3, speed: 5.4, paint: 0xa32a24, least: 5.4 },
  ...VEHICLES.filter(({ type }) => type === 'tempo' || type === 'microbus').map((vehicle) => ({ ...vehicle, speed: vehicle.speed * 1.5, least: 7.4 })),
];

/** Ways through Basantapur, in metres from the middle of the map: x to the east, y to the south. */
const GANGA_PATH = [[128, 63], [88, 63], [60, 63.5], [33, 58.5], [-8, 54], [-40, 46.5], [-50, 43]];
const TO_THE_PALACE_GATE = [[-50, 43], [-50, 22], [-45, 5], [-39, -8], [-22, -28.5], [2, -52.5], [22, -72.5], [36, -83], [47, -93], [58, -103]];
const beside = (points, by) => points.map(([x, y], i) => {
  const [ax, ay] = points[Math.max(0, i - 1)], [bx, by2] = points[Math.min(points.length - 1, i + 1)], length = Math.hypot(bx - ax, by2 - ay);
  return [x - ((by2 - ay) / length) * by, y + ((bx - ax) / length) * by];
});
const whole = [...GANGA_PATH, ...TO_THE_PALACE_GATE.slice(1)];
export const BASANTAPUR_ROUTES = {
  walking: [
    { points: beside(whole, 1.1), gap: 0.8, pause: [3, 9] },
    { points: beside(whole, -1.1).reverse(), gap: 0.8, pause: [3, 9] },
    { points: [[52, 104], [51, 84], [48, 66], [30, 60], [2, 56]], gap: 0.8, pause: [5, 14] },
    { points: [[-36, 66], [-10, 69], [18, 70], [34, 64], [50, 61], [90, 62]], gap: 0.8, pause: [5, 14] },
  ],
  // On the left, as everywhere in Nepal.
  riding: [
    { points: beside(whole, -0.1), gap: 1.4, pause: [5, 16] },
    { points: [[50.6, 104], [50, 84], [47, 65.5], [30, 59.5], [-8, 53], [-40, 45.5], [-49, 42], [-49, 24]], gap: 1.4, pause: [9, 24] },
  ],
};
