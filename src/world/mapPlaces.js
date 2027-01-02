import { STALL_PLACE } from '../data/basantapur.js';

const TURN = (STALL_PLACE.turn * Math.PI) / 180;

/** From the map to the scene, where the stall is always in the middle and looks to the north (-z). */
export function toScene(x, y) {
  const dx = x - STALL_PLACE.x, dz = y - STALL_PLACE.y, cos = Math.cos(TURN), sin = Math.sin(TURN);
  return [dx * cos + dz * sin, -dx * sin + dz * cos];
}
/** And back: from the scene to the map. */
export function toMap(x, z) {
  const cos = Math.cos(TURN), sin = Math.sin(TURN);
  return [STALL_PLACE.x + x * cos - z * sin, STALL_PLACE.y + x * sin + z * cos];
}
