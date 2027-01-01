import { frameAt, point, tint } from './Shaper.js';

const SIDES = { south: 0, west: Math.PI / 2, north: Math.PI, east: -Math.PI / 2 };

/**
 * A temple in the pagoda style of the Kathmandu valley: a stepped platform, a brick core with carved
 * doors, and roofs that get smaller, held up by slanted struts. Seen from outside only.
 */
export function buildTemple(shaper, { x, z, turn }, design) {
  const { steps, roofs, gilded, open } = design;
  const frame = frameAt(x, z, turn);
  buildPlatform(shaper, { x, z, turn }, design);
  const ground = steps.at(-1)[1];
  let size = design.body, y = ground;
  roofs.forEach(([width, low, high], i) => {
    const last = i === roofs.length - 1, next = last ? 0 : roofs[i + 1][0] * 0.6;
    if (open && i === 0) buildPillars(shaper, frame, size, y, low);
    else buildStorey(shaper, { x, z, turn }, size, y, low + 0.35, i === 0);
    buildRoof(shaper, { x, z, turn }, { size, width, low, high, next, tile: gilded || (last && roofs.length > 2) ? 'gold' : 'roof' });
    size = next;
    y = high - 0.3;
  });
  const top = roofs.at(-1)[2];
  if (design.dome) {
    const r = design.dome;
    shaper.round(frame, 0, 0, [[r * 0.78, top - 0.4], [r * 0.8, top + 0.5], [r * 0.74, top + 1.2], [r * 0.5, top + 2.1], [r * 0.16, top + 2.6]], 16, 'plaster', tint(1));
    buildFinial(shaper, frame, top + 2.5, 0.8);
  } else buildFinial(shaper, frame, top - 0.25, Math.min(1.3, roofs.at(-1)[0] * 0.16));
}

/** Stone steps all around, and a stairway on one side. */
export function buildPlatform(shaper, { x, z, turn }, { steps, stairs }) {
  let below = 0;
  steps.forEach(([width, top], i) => {
    const edge = steps[i + 1]?.[0];
    for (let side = 0; side < 4; side++) {
      const f = frameAt(x, z, turn + (side * Math.PI) / 2), h = width / 2, p = (px, py, pz) => point(f, px, py, pz);
      shaper.quad([p(-h, below, h), p(h, below, h), p(h, top, h), p(-h, top, h)], i % 2 ? 'oldBrick' : 'stone', tint(1), null, tint(0.72));
      // A flat edge of stone. The middle is hidden below the next step.
      const inner = (edge ?? 0) / 2;
      shaper.quad([p(-h, top, h), p(h, top, h), p(inner, top, inner), p(-inner, top, inner)], 'stone', tint(1.08));
    }
    below = top;
  });
  if (!stairs || below < 1) return;
  const f = frameAt(x, z, turn + SIDES[stairs]), count = Math.ceil(below / 0.24), from = steps[0][0] / 2 + 0.5, to = steps.at(-1)[0] / 2;
  const width = Math.min(2.8, steps.at(-1)[0] * 0.34);
  for (let i = 0; i < count; i++) {
    const top = ((i + 1) * below) / count, front = from - ((from - to) * i) / count;
    shaper.box(f, 0, top - below / count, front - (from - to) / count / 2, width, below / count, (from - to) / count, 'stone', { faces: 'ft', tint: tint(1.1) });
  }
  for (const side of [-1, 1]) {
    const px = side * (width / 2 + 0.2), p = (ax, ay, az) => point(f, ax, ay, az), h = 0.2;
    const at = (ax) => [p(ax, 0, from + 0.1), p(ax, 0, to), p(ax, below + 0.25, to), p(ax, 0.3, from + 0.1)];
    const [a, b, c, d] = at(px + side * h), places = [[0, 0], [(from - to) / 2.6, 0], [(from - to) / 2.6, below / 2.6], [0, 0.1]];
    if (side > 0) shaper.quad([a, b, c, d], 'stone', tint(1), places);
    else shaper.quad([b, a, d, c], 'stone', tint(1), [places[1], places[0], places[3], places[2]]);
    shaper.quad([p(px - h, 0.3, from + 0.1), p(px + h, 0.3, from + 0.1), p(px + h, below + 0.25, to), p(px - h, below + 0.25, to)], 'stone', tint(1.1));
    shaper.quad([p(px - h, 0, from + 0.1), p(px + h, 0, from + 0.1), p(px + h, 0.3, from + 0.1), p(px - h, 0.3, from + 0.1)], 'stone', tint(0.9));
  }
}

/** Brick walls with a carved door or window in the middle of each side. */
export function buildStorey(shaper, { x, z, turn }, size, from, to, main) {
  if (size < 0.5) return;
  const half = size / 2, height = to - from;
  for (let side = 0; side < 4; side++) {
    const f = frameAt(x, z, turn + (side * Math.PI) / 2), p = (px, py, pz) => point(f, px, py, pz);
    shaper.quad([p(-half, from, half), p(half, from, half), p(half, to, half), p(-half, to, half)], 'brick', tint(1), null, tint(0.75));
    if (main) {
      const doors = size > 6 ? 3 : 1, step = size / (doors + 0.4), tall = Math.min(height * 0.72, 2.9);
      for (let i = 0; i < doors; i++) shaper.box(f, (i - (doors - 1) / 2) * step, from, half + 0.06, Math.min(step * 0.8, 1.9), tall, 0.2, 'wood', { front: 'door', faces: 'flrt' });
      shaper.box(f, 0, from + tall + 0.1, half + 0.05, size, 0.28, 0.2, 'wood', { front: 'cornice', faces: 'ftb' });
    } else {
      const count = Math.max(1, Math.round(size / 1.7)), step = size / count, tall = Math.min(height - 0.5, 1.15);
      if (tall > 0.35) for (let i = 0; i < count; i++) shaper.box(f, (i - (count - 1) / 2) * step, from + (height - tall) * 0.45, half + 0.04, step * 0.8, tall, 0.14, 'wood', { front: 'window' });
    }
  }
}

/** An open hall, as in Kasthamandap: rows of carved wooden pillars. */
function buildPillars(shaper, frame, size, from, to) {
  const count = Math.round(size / 2.3), step = size / count;
  for (let i = 0; i <= count; i++) for (let j = 0; j <= count; j++) {
    const edge = i === 0 || j === 0 || i === count || j === count;
    if (!edge && (i + j) % 2) continue;
    const px = -size / 2 + i * step, pz = -size / 2 + j * step;
    shaper.box(frame, px, from, pz, 0.32, to - from + 0.4, 0.32, 'wood', { faces: 'fklr', tint: tint(1.1) });
    shaper.box(frame, px, to - 0.45, pz, 1.1, 0.24, 0.3, 'wood', { faces: 'fklrb' });
  }
  shaper.box(frame, 0, to - 0.2, 0, size + 0.4, 0.45, size + 0.4, 'wood', { front: 'cornice', faces: 'fklrb' });
  shaper.box(frame, 0, from, 0, size * 0.34, 2.6, size * 0.34, 'brick', { faces: 'fklrt' });
}

/** One roof: four slopes with a thick wooden edge, and struts that carry it. */
export function buildRoof(shaper, { x, z, turn }, { size, width, low, high, next, tile }) {
  const half = width / 2, inner = Math.max(0.05, next / 2 - 0.05), wall = size / 2;
  for (let side = 0; side < 4; side++) {
    const f = frameAt(x, z, turn + (side * Math.PI) / 2), p = (px, py, pz) => point(f, px, py, pz);
    // The corners turn up a little.
    const lift = width * 0.018, flat = half * 0.72;
    const edge = [[-half, low + lift, half], [-flat, low, half * 0.985], [flat, low, half * 0.985], [half, low + lift, half]];
    const ridge = [[-inner, high, inner], [-inner * 0.72, high, inner], [inner * 0.72, high, inner], [inner, high, inner]];
    for (let i = 0; i < 3; i++) {
      shaper.quad([p(...edge[i]), p(...edge[i + 1]), p(...ridge[i + 1]), p(...ridge[i])], tile, tint(1.02), roofPlaces(edge[i], edge[i + 1], ridge[i + 1], ridge[i], tile), tint(0.95));
      const [a, b] = [edge[i], edge[i + 1]];
      shaper.quad([p(a[0], a[1] - 0.22, a[2]), p(b[0], b[1] - 0.22, b[2]), p(...b), p(...a)], 'cornice', tint(1.05), [[a[0] / 1.6, 0], [b[0] / 1.6, 0], [b[0] / 1.6, 1], [a[0] / 1.6, 1]]);
      const q = (px) => p(Math.max(-wall, Math.min(wall, px)), low + 0.3, wall);
      shaper.quad([q(a[0]), q(b[0]), p(b[0], b[1] - 0.22, b[2]), p(a[0], a[1] - 0.22, a[2])], 'wood', tint(0.5));
    }
    const count = Math.max(2, Math.round(size / 1.25)), reach = half - wall;
    for (let i = 0; i < count; i++) {
      const px = -wall + ((i + 0.5) * size) / count, drop = Math.min(1.5, reach * 0.85);
      shaper.bar(f, [px, low - drop + 0.1, wall + 0.05], [px * (1 + (0.55 * reach) / wall), low - 0.12, wall + reach * 0.78], 0.13, 'wood', tint(1.25));
    }
  }
}

function roofPlaces(a, b, c, d, tile) {
  const size = tile === 'gold' ? 1.2 : 2.4, slope = Math.hypot(d[1] - a[1], d[2] - a[2]) / size;
  return [[a[0] / size, 0], [b[0] / size, 0], [c[0] / size, slope], [d[0] / size, slope]];
}

/** The gilded top of a temple, called gajur. */
export function buildFinial(shaper, frame, y, scale) {
  const profile = [[0.5, 0], [0.55, 0.25], [0.3, 0.4], [0.5, 0.62], [0.56, 0.85], [0.3, 1.15], [0.12, 1.35], [0.16, 1.5], [0.02, 2]];
  shaper.round(frame, 0, 0, profile.map(([r, h]) => [r * scale, y + h * scale]), 8, 'gold', tint(1.1));
}
