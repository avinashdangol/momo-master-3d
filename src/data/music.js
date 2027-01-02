/**
 * Music that is heard at places of the city, louder the nearer the player is. Both pieces are our own, see src/audio/tunes.js.
 * In map metres: full volume within `near`, silent beyond `far`.
 */
export const MUSIC_PLACES = [
  { tune: 'newari', x: 9, y: -47, near: 9, far: 62 }, // Kal Bhairab
  { tune: 'newari', x: -14, y: 22, near: 8, far: 48, soft: 0.7 }, // Between the temples of the square
  { tune: 'newari', x: 420, y: -330, near: 8, far: 60, soft: 0.8 }, // Asan
  { tune: 'mani', x: -1637, y: -1178, near: 26, far: 210 }, // The stupa of Swayambhu
];

/** How loud each tune is at a place, from 0 to 1, and how far to the right (1) or left (-1) it comes from. `right` is the direction to the right of the player, on the map. */
export function musicAt(x, y, right = [1, 0]) {
  const heard = {};
  for (const { tune, x: px, y: py, near, far, soft = 1 } of MUSIC_PLACES) {
    const dx = px - x, dy = py - y, away = Math.hypot(dx, dy), share = Math.max(0, Math.min(1, (far - away) / (far - near))), volume = share * share * soft;
    if (volume <= (heard[tune]?.volume ?? 0)) continue;
    heard[tune] = { volume, side: away < 1 ? 0 : ((dx * right[0] + dy * right[1]) / away) * Math.min(1, away / near) * 0.7 };
  }
  return heard;
}
