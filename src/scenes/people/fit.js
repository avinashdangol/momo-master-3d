import { bodyShapes } from './bodyShapes.js';

/**
 * Body types. One sculpture is pushed in or out along its surface, and clothes, belts and
 * collars all follow the same rule, so everything keeps fitting.
 */
const bell = (x, width) => Math.exp(-((x / width) ** 2));
const BUILDS = {
  slim: (arm, x, y) => (arm ? -0.004 : -0.007 - bell(y - 1.12, 0.12) * 0.004),
  average: null,
  stout: (arm, x, y, front) => (arm ? 0.007 : 0.011 + bell(y - 1.05, 0.19) * (0.022 + Math.max(0, front) * 0.05) + bell(y - 1.3, 0.09) * 0.006),
  curvy: (arm, x, y, front) => (arm ? -0.006 : -bell(y - 1.1, 0.075) * 0.016 + bell(y - 1.275, 0.06) * Math.max(0, front) * bell(Math.abs(x) - 0.065, 0.06) * 0.026 + bell(y - 0.9, 0.09) * 0.012 - bell(y - 1.43, 0.05) * 0.008),
};
const ARMS = 0.19;
const fitted = new Map();

/** A piece of clothing for one body type. Made once, and shared by everybody who wears it. */
export function fit(name, build) {
  const original = bodyShapes()[name], push = BUILDS[build];
  if (!push) return original;
  const key = `${name}:${build}`;
  if (!fitted.has(key)) {
    const geometry = original.clone(), p = geometry.attributes.position, n = geometry.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      // Collars and pockets move outwards as a whole, and keep their own thickness.
      const loose = name.includes('trim'), round = Math.hypot(x, p.getZ(i)) || 1;
      const nx = loose ? x / round : n.getX(i), ny = loose ? 0 : n.getY(i), nz = loose ? p.getZ(i) / round : n.getZ(i);
      const amount = push(Math.abs(x) > ARMS && y > 0.9, x, y, nz) * Math.min(1, Math.max(0, (y - 0.2) / 0.5)) + (loose ? 0.003 : 0);
      p.setXYZ(i, x + nx * amount, y + ny * amount * 0.3, p.getZ(i) + nz * amount);
    }
    fitted.set(key, geometry);
  }
  return fitted.get(key);
}
/** How far the front of the chest moves, for ties and straps. */
export const chestPush = (build) => BUILDS[build]?.(false, 0.03, 1.27, 1) ?? 0;
export const isShared = (geometry) => [...fitted.values()].includes(geometry);
