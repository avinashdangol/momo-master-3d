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

/** People who walk past without ordering. Their looks come from CUSTOMER_LOOKS. */
export const PASSERSBY = [
  { accessory: 'topi', skin: 2, hair: 0, shirt: 5, hairStyle: 'short', speed: 0.95 },
  { accessory: null, skin: 1, hair: 0, shirt: 3, hairStyle: 'long', speed: 1.15 },
  { accessory: 'backpack', skin: 0, hair: 1, shirt: 4, hairStyle: 'short', speed: 1.4 },
  { accessory: null, skin: 3, hair: 0, shirt: 1, hairStyle: 'bun', speed: 1.05 },
  { accessory: 'beanie', skin: 1, hair: 2, shirt: 2, hairStyle: 'long', speed: 1.25 },
  { accessory: 'tie', skin: 2, hair: 0, shirt: 0, hairStyle: 'short', speed: 1.5 },
];
