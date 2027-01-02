import { seededRandom } from '../textures.js';
import { frameAt, point, tint } from './Shaper.js';

const BRIGHT = [[0.75, 0.2, 0.14], [0.88, 0.62, 0.16], [0.2, 0.45, 0.4], [0.28, 0.34, 0.6], [0.62, 0.25, 0.48], [0.9, 0.84, 0.7]];
const FRUIT = [[0.93, 0.5, 0.1], [0.8, 0.14, 0.1], [0.95, 0.8, 0.2], [0.42, 0.62, 0.2], [0.55, 0.2, 0.32]];
const METAL = [[0.85, 0.64, 0.22], [0.7, 0.4, 0.2], [0.62, 0.6, 0.55]];
const pick = (list, random) => tint(...list[Math.floor(random() * list.length)]);

/** A small stall under a cloth roof or an umbrella. Goods are simple shapes in bright colours. */
export function buildMarketStall(shaper, { x, z, turn, kind }, index) {
  const random = seededRandom(index * 53 + 9), frame = frameAt(x, z, turn), width = 2.5, depth = 1.1, top = 0.8;
  const p = (px, py, pz) => point(frame, px, py, pz), cloth = pick(BRIGHT, random);
  shaper.box(frame, 0, 0, 0, width, top, depth, 'wood', { faces: 'fklrt' });
  shaper.quad([p(-width / 2 - 0.02, 0.2, depth / 2 + 0.02), p(width / 2 + 0.02, 0.2, depth / 2 + 0.02), p(width / 2 + 0.02, top + 0.02, depth / 2 + 0.02), p(-width / 2 - 0.02, top + 0.02, depth / 2 + 0.02)], 'plain', cloth);
  for (const px of [-1.2, 1.2]) for (const pz of [-0.5, 0.5]) shaper.box(frame, px, 0, pz, 0.07, pz > 0 ? 2.15 : 2.5, 0.07, 'wood', { faces: 'fklr' });
  const roof = pick(BRIGHT, random), stripes = 6;
  for (let i = 0; i < stripes; i++) {
    const l = -1.45 + (i * 2.9) / stripes, r = l + 2.9 / stripes, color = i % 2 ? tint(0.95, 0.9, 0.8) : roof;
    shaper.quad([p(l, 2.05, 0.95), p(r, 2.05, 0.95), p(r, 2.6, -0.75), p(l, 2.6, -0.75)], 'plain', color);
    shaper.quad([p(l, 2.6, -0.75), p(r, 2.6, -0.75), p(r, 2.05, 0.95), p(l, 2.05, 0.95)], 'plain', color.map((value) => value * 0.6));
    shaper.quad([p(l, 1.85, 0.95), p(r, 1.85, 0.95), p(r, 2.05, 0.95), p(l, 2.05, 0.95)], 'plain', color.map((value) => value * 0.9));
  }
  // The front row stays free for the things one can buy, see keepers.js.
  for (let row = 1; row < 3; row++) for (let i = 0; i < 9; i++) {
    const px = -1.08 + i * 0.27, pz = 0.36 - row * 0.34;
    if (kind === 'fruit') shaper.round(frame, px, pz, [[0.11, top], [0.13, top + 0.08], [0.07, top + 0.19], [0.01, top + 0.21]], 12, 'plain', tint(...FRUIT[(i >> 1) % FRUIT.length]));
    else if (kind === 'flowers') shaper.round(frame, px, pz, [[0.13, top], [0.14, top + 0.07], [0.05, top + 0.13]], 12, 'plain', tint(...FRUIT[(i + row) % 3]));
    else if (kind === 'cloth') {
      // Folded cloths, one on the other.
      for (let layer = 0, most = 2 + Math.floor(random() * 4); layer < most; layer++) shaper.box(frame, px, top + layer * 0.05, pz, 0.23 - (layer % 2) * 0.015, 0.044, 0.27, 'plain', { tint: pick(BRIGHT, random), faces: 'fklrt' });
    }
    else if (kind === 'tea') {
      if (row === 1 && i % 3 === 1) shaper.round(frame, px, pz, [[0.15, top], [0.17, top + 0.16], [0.1, top + 0.27], [0.03, top + 0.34]], 20, 'plain', tint(0.72, 0.72, 0.74));
      else shaper.round(frame, px, pz, [[0.04, top], [0.05, top + 0.1]], 10, 'plain', tint(0.75, 0.45, 0.22));
    } else {
      const color = pick(kind === 'brass' ? METAL : [...METAL, ...BRIGHT], random), size = 0.05 + random() * 0.05;
      shaper.round(frame, px, pz, [[size, top], [size * 1.5, top + size * 1.6], [size * 0.5, top + size * 2.8], [size * 0.9, top + size * 3.4]], 14, 'plain', color);
    }
  }
  // Scarves hang from the roof at both ends. The shopkeeper looks out between them.
  if (kind === 'cloth') for (const i of [0, 1, 5, 6]) {
    const px = -1.05 + i * 0.35, color = pick(BRIGHT, random);
    shaper.quad([p(px, 1.35, -0.5), p(px + 0.26, 1.35, -0.5), p(px + 0.26, 2.35, -0.5), p(px, 2.35, -0.5)], 'plain', color, null, color.map((value) => value * 0.75));
  }
}
