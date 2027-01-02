import { STALL_PLACE } from '../data/basantapur.js';

/**
 * Between the map and the scene, where the stall is always in the middle. `stall` is its place on the map, and how
 * far it is turned, in degrees. The direction to the back of the stall is -z in the scene.
 */
export function mapAround(stall) {
  const turn = (stall.turn * Math.PI) / 180, cos = Math.cos(turn), sin = Math.sin(turn);
  return {
    toScene(x, y) {
      const dx = x - stall.x, dz = y - stall.y;
      return [dx * cos + dz * sin, -dx * sin + dz * cos];
    },
    toMap: (x, z) => [stall.x + x * cos - z * sin, stall.y + x * sin + z * cos],
  };
}

/** The same for Kathmandu, where the stall stands on the square of Basantapur. */
export const { toScene, toMap } = mapAround(STALL_PLACE);
