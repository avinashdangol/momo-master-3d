/** What a face does for each feeling. Brow tilt above 0 is angry, below 0 is worried. */
export const MOODS = {
  happy: { smile: 0.95, frown: 0, tilt: -0.06, lift: 0.0035, upper: -0.72, lower: 0.44, slant: 0 },
  okay: { smile: 0.22, frown: 0, tilt: -0.02, lift: 0, upper: -0.7, lower: 0.62, slant: 0 },
  hungry: { smile: 0.1, frown: 0.12, tilt: -0.3, lift: 0.005, upper: -0.88, lower: 0.64, slant: -0.12 },
  impatient: { smile: 0, frown: 0.5, tilt: 0.16, lift: -0.002, upper: -0.28, lower: 0.46, slant: 0.05 },
  unhappy: { smile: 0, frown: 1, tilt: 0.42, lift: -0.0065, upper: -0.34, lower: 0.42, slant: 0.24 },
};

/** How far each finger closes at its two joints, from the first finger to the little one, then the thumb. */
export const GRIPS = {
  relaxed: [[0.18, 0.28], [0.24, 0.34], [0.3, 0.4], [0.36, 0.44], [0.1, 0.16]],
  open: [[-0.06, 0.04], [-0.04, 0.05], [-0.02, 0.06], [0, 0.08], [-0.3, 0]],
  hold: [[0.72, 0.85], [0.78, 0.9], [0.84, 0.95], [0.9, 1], [0.35, 0.5]],
  pinch: [[0.85, 0.55], [0.92, 0.6], [1.15, 1], [1.3, 1.1], [0.55, 0.35]],
  flat: [[0.3, 0.12], [0.3, 0.12], [0.3, 0.14], [0.32, 0.16], [0.2, 0.1]],
};
