import { Vector3 } from 'three';

const v = (x, y, z) => new Vector3(x, y, z);
/**
 * The camera at the opening of the game: the place behind the stall, the steamer, then the sign.
 * The last shot ends where the camera stands for the start screen, so its end is left open.
 */
export const SHOTS = [
  { seconds: 2.9, words: 'place', fov: 44, from: [v(-3.4, 2.5, -2.9), v(-2.6, 2.75, -20)], to: [v(1.8, 2.15, -3), v(1.9, 2.45, -20)] },
  { seconds: 2.5, words: 'momo', fov: 30, from: [v(0.3, 2.25, 2.9), v(1.5, 1.45, -0.1)], to: [v(1.35, 1.95, 2.5), v(1.9, 1.7, -0.1)] },
  { seconds: 3.4, title: 0.9, fov: 34, from: [v(-1.1, 3, 3.3), v(0.05, 3.25, 0.55)], to: null },
];
export const LENGTH = SHOTS.reduce((sum, { seconds }) => sum + seconds, 0);
const FADE = 0.3;
const smooth = (x) => x * x * (3 - 2 * x);

/** What to show at a time: the shot, how far it has come from 0 to 1, and how dark the picture is. */
export function shotAt(time) {
  let start = 0;
  for (const [i, shot] of SHOTS.entries()) {
    const last = i === SHOTS.length - 1, at = time - start;
    if (at < shot.seconds || last) {
      const share = Math.min(1, at / shot.seconds);
      const dark = Math.max(1 - at / (i ? FADE : 0.8), last ? 0 : 1 - (shot.seconds - at) / FADE, 0);
      return { shot, share: last ? smooth(share) : share, title: shot.title !== undefined && at > shot.title, dark };
    }
    start += shot.seconds;
  }
}
