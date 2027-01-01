/**
 * What the owner can ride on a break. `top`, `back` in metres per second, `pull` and `brake` in metres per
 * second squared, `turning` in radians per second. Places on the body are in metres: [forward, up], and for
 * the hands [to the side, up, forward].
 */
export const RIDES = {
  bicycle: {
    top: 5.4, back: 0.9, pull: 2.4, brake: 6, turning: 2, engine: null, paint: 0x1f6f78, parts: 'bicycle',
    hip: [-0.2, 1.0], hands: [0.25, 1.06, 0.29], lean: 0.42, pedals: { at: [-0.08, 0.36], radius: 0.15, perMetre: 1.5 },
  },
  scooter: {
    top: 9, back: 1.3, pull: 4.2, brake: 9, turning: 1.9, engine: 'scooter', paint: 0xb9301f, parts: 'scooter', helmet: 0xf4e9d2,
    hip: [-0.17, 0.88], hands: [0.25, 1.07, 0.35], lean: 0.2, feet: [0.17, 0.4],
  },
  electric: {
    top: 7.6, back: 1.3, pull: 5.2, brake: 9, turning: 2.1, engine: 'electric', paint: 0xe9efe9, parts: 'electric', helmet: 0x1f8f7a,
    hip: [-0.17, 0.86], hands: [0.25, 1.05, 0.33], lean: 0.18, feet: [0.16, 0.36],
  },
};
export const RIDE_IDS = Object.keys(RIDES);

/**
 * Places to relax, in metres from the middle of the map: x to the east, y to the south. From the bench one
 * looks at `view`. The benches are our own idea, they are not on the real map.
 */
export const CHILL_SPOTS = [
  { id: 'tea', x: 29, y: 88.4, view: [22, 50], drink: true },
  { id: 'temples', x: -49, y: 49.4, view: [-74, 36], drink: false },
  { id: 'flowers', x: -99, y: 41, view: [-120, 41], drink: true },
  { id: 'taleju', x: -6, y: -52, view: [26, -78], drink: false },
];

/** What a rest brings: for the next `guests` guests, tips are higher. `most` is how many can be saved up. */
export const REST = { seconds: 5, guests: 3, most: 12, tips: 1.15 };
