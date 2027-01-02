import { FLOORS } from '../../data/basantapur.js';
import { facingOut, grow, normal, wrap } from '../../world/shapes.js';
import { seededRandom } from '../textures.js';
import { frameAt, point, tint } from './Shaper.js';

const PAINTS = [[0.98, 0.9, 0.74], [0.93, 0.8, 0.66], [0.86, 0.9, 0.86], [0.99, 0.96, 0.9], [0.92, 0.84, 0.78]];
const SHADOW = 0.62; // How dark a wall is at the ground.
const darker = (color, by) => color.map((value) => value * by);

/** Decides how a house looks. The same house always gets the same answer. */
export function planHouse({ id, height, levels, points }, landmark = {}) {
  const random = seededRandom((id % 2147483000) + 1);
  for (let i = 0; i < 3; i++) random();
  const around = wrap(points), small = around.short * around.long < 30;
  const floors = landmark.levels ?? levels ?? (small ? 1 + Math.round(random()) : 3 + Math.floor(random() * 1.9));
  const known = landmark.height ?? (height > 3 ? height : null);
  const old = landmark.fine || (floors < 5 && random() < 0.72);
  const pitched = old && around.filled > 0.8 && around.short > 2.6 && around.short < 15;
  const look = old ? (random() < 0.55 ? 'brick' : 'oldBrick') : random() < 0.5 ? 'plaster' : 'brick';
  const tone = 0.86 + random() * 0.2;
  const color = look === 'plaster' ? tint(...PAINTS[Math.floor(random() * PAINTS.length)]) : tint(tone, tone * (0.95 + random() * 0.08), tone);
  const eaves = known ?? FLOORS.ground + (floors - 1) * FLOORS.upper;
  return { random, around, floors, old, pitched, look, color, eaves, fine: landmark.fine, top: eaves };
}

/**
 * One house on its real outline. `seen(x, z)` tells whether a place is open air and how near the
 * next lane is, so that hidden walls cost nothing and shops face the street.
 */
export function buildHouse(shaper, house, plan, { open, lane }) {
  const points = facingOut(house.points), { eaves, color, look, base = 0 } = plan;
  points.forEach(([ax, az], i) => {
    const [bx, bz] = points[(i + 1) % points.length], length = Math.hypot(bx - ax, bz - az);
    if (length < 0.15) return;
    // Seen from outside, the wall runs from b to a.
    const [nx, nz] = normal(ax, az, bx, bz);
    const frame = frameAt(ax, az, Math.atan2(bz - az, bx - ax), base);
    const free = [0.15, 0.5, 0.85].map((share) => open(ax + (bx - ax) * share + nx * 0.7, az + (bz - az) * share + nz * 0.7, eaves));
    if (!free.some(Boolean)) return;
    const wall = [point(frame, 0, 0, 0), point(frame, length, 0, 0), point(frame, length, eaves, 0), point(frame, 0, eaves, 0)];
    shaper.quad(wall, look, color, null, darker(color, SHADOW));
    if (length > 1.5) buildFront(shaper, frame, length, plan, (x) => open(frame.x + frame.cos * x + nx * 0.8, frame.z + frame.sin * x + nz * 0.8, 0), lane(ax + (bx - ax) / 2, az + (bz - az) / 2));
  });
  const { around } = plan;
  if (plan.pitched) buildGable(shaper, around, eaves, plan);
  else if (plan.old && around.short > 4) buildHipped(shaper, points, eaves, Math.min(3, around.short * 0.24));
  else buildTerrace(shaper, points, eaves, plan);
}

/** Windows, doors, shops and carved bands on one wall. */
function buildFront(shaper, frame, length, { random, floors, old, eaves, fine, yard }, open, lane) {
  const count = Math.max(1, Math.floor((length - 0.5) / (fine ? 1.95 : 2.35))), step = length / count;
  const ground = Math.min(FLOORS.ground, eaves / floors + 0.35), upper = floors > 1 ? (eaves - ground) / (floors - 1) : 0;
  const busy = lane < 8 && !yard;
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5) * step;
    if (!open(x)) continue;
    const kind = busy && !fine ? (random() < 0.62 ? 'shop' : 'door') : i === Math.floor(count / 2) ? 'door' : null;
    const width = Math.min(step * 0.84, kind === 'shop' ? 2.3 : 1.25);
    if (kind) {
      shaper.box(frame, x, 0, 0.05, width, Math.min(2.25, ground - 0.3), 0.14, 'wood', { front: kind, faces: 'flrt' });
      if (kind === 'shop') {
        // A board with the name of the shop, and a cloth against the sun above the goods.
        const row = Math.floor(random() * 8), height = 0.42, y = Math.min(2.3, ground - 0.25);
        const p = (px, py, pz) => point(frame, px, py, pz);
        shaper.quad([p(x - width / 2, y, 0.2), p(x + width / 2, y, 0.2), p(x + width / 2, y + height, 0.2), p(x - width / 2, y + height, 0.2)], 'signs', tint(1),
          [[0, 1 - (row + 1) / 8], [1, 1 - (row + 1) / 8], [1, 1 - row / 8], [0, 1 - row / 8]]);
        if (random() < 0.55) buildAwning(shaper, frame, x, y - 0.02, width + 0.2, random);
      }
    } else if (!fine || i % 2 === 0) {
      shaper.box(frame, x, 0.95, 0.03, 0.8, 1.05, 0.12, 'wood', { front: old ? 'window' : 'plainWindow' });
    }
  }
  for (let floor = 1; floor < floors; floor++) {
    const y = ground + (floor - 1) * upper, main = old && floor === Math.min(2, floors - 1);
    if (old) shaper.box(frame, length / 2, y - 0.1, 0.05, length, 0.2, 0.16, 'wood', { front: 'cornice', faces: 'ftb' });
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) * step;
      if (!open(x)) continue;
      // The best room has the widest windows. They stand out from the wall.
      const wide = main && (count < 3 || i % 2 === 1), width = Math.min(step * 0.82, wide ? 1.75 : old ? 1.05 : 1.2), height = Math.min(upper - 0.75, wide ? 1.55 : 1.3);
      if (height < 0.5) continue;
      shaper.box(frame, x, y + 0.5, wide ? 0.11 : 0.04, width, height, wide ? 0.28 : 0.14, 'wood', { front: old ? 'window' : 'plainWindow', faces: 'flrtb' });
      if (old) {
        shaper.box(frame, x, y + 0.5 + height, 0.1, width + 0.34, 0.1, 0.3, 'wood', { faces: 'flrtb', tint: tint(1.1) });
        shaper.box(frame, x, y + 0.4, 0.1, width + 0.34, 0.1, 0.3, 'wood', { faces: 'flrtb', tint: tint(1.1) });
      } else shaper.box(frame, x, y + 0.42, 0.08, width + 0.16, 0.08, 0.26, 'plaster', { faces: 'flrt' });
    }
  }
}

const CLOTH = [[0.72, 0.2, 0.15], [0.82, 0.6, 0.2], [0.2, 0.42, 0.4], [0.25, 0.33, 0.55], [0.86, 0.8, 0.68]];
function buildAwning(shaper, frame, x, y, width, random) {
  const color = tint(...CLOTH[Math.floor(random() * CLOTH.length)]), p = (px, py, pz) => point(frame, px, py, pz);
  const [l, r] = [x - width / 2, x + width / 2];
  shaper.quad([p(l, y - 0.35, 1), p(r, y - 0.35, 1), p(r, y, 0.2), p(l, y, 0.2)], 'plain', color);
  shaper.quad([p(l, y, 0.2), p(r, y, 0.2), p(r, y - 0.35, 1), p(l, y - 0.35, 1)], 'plain', darker(color, 0.6));
  shaper.quad([p(l, y - 0.52, 1), p(r, y - 0.52, 1), p(r, y - 0.35, 1), p(l, y - 0.35, 1)], 'plain', darker(color, 0.85));
}

/** Two slopes of clay tiles with wide eaves, held up by slanted struts. */
export function buildGable(shaper, { x, z, turn, long, short }, eaves, { look, color, old = true, base = 0, roof = ['roof', tint(1)] }) {
  const [tile, paint] = roof, frame = frameAt(x, z, turn, base), out = old ? 0.85 : 0.5, side = 0.35;
  const half = short / 2, rise = half * 0.62 + 0.25, l = long / 2 + side, drop = (out / half) * rise, top = eaves + rise;
  for (const way of [1, -1]) {
    const f = frameAt(x, z, turn + (way < 0 ? Math.PI : 0), base), q = (px, py, pz) => point(f, px, py, pz);
    shaper.quad([q(-l, eaves - drop, half + out), q(l, eaves - drop, half + out), q(l, top, 0), q(-l, top, 0)], tile, paint, null, paint.map((value) => value * 0.94));
    // From below, as on a steep slope, one sees the boards under the roof.
    if (tile === 'plain') shaper.quad([q(l, eaves - drop - 0.02, half + out), q(-l, eaves - drop - 0.02, half + out), q(-l, top - 0.02, 0), q(l, top - 0.02, 0)], 'wood', tint(0.6));
    shaper.quad([q(-l, eaves - drop - 0.14, half + out), q(l, eaves - drop - 0.14, half + out), q(l, eaves - drop, half + out), q(-l, eaves - drop, half + out)], 'wood');
    shaper.quad([q(-l, eaves - 0.14, half), q(l, eaves - 0.14, half), q(l, eaves - drop - 0.14, half + out), q(-l, eaves - drop - 0.14, half + out)], 'wood', tint(0.55));
    if (old) for (let sx = -long / 2 + 0.5; sx < long / 2; sx += 1.9) shaper.bar(f, [sx, eaves - 1.15, half + 0.04], [sx, eaves - drop - 0.1, half + out * 0.86], 0.11, 'wood', tint(1.15));
    // The triangle of wall under the ridge, and the board along its edge.
    const [ex, , ez] = q(long / 2, 0, 0), e = frameAt(ex, ez, turn + (way < 0 ? Math.PI : 0) - Math.PI / 2, base), metres = 1.7;
    const g = (px, py, pz = 0) => point(e, px, py, pz);
    shaper.triangle([g(-half, eaves), g(half, eaves), g(0, top)], look, [[0, eaves / metres], [short / metres, eaves / metres], [half / metres, top / metres]], color);
    const [low, far] = [eaves - drop, half + out];
    shaper.quad([g(-far, low - 0.16, side), g(0, top - 0.16, side), g(0, top + 0.02, side), g(-far, low + 0.02, side)], 'wood', tint(1.1));
    shaper.quad([g(0, top - 0.16, side), g(far, low - 0.16, side), g(far, low + 0.02, side), g(0, top + 0.02, side)], 'wood', tint(1.1));
  }
  shaper.box(frame, 0, top - 0.06, 0, long + side * 2, 0.16, 0.26, tile, { faces: 'fkt', tint: paint.map((value) => value * 0.8) });
}

/** A roof that slopes up from every wall to a flat part in the middle. Fits any outline. */
export function buildHipped(shaper, points, eaves, depth, holes = [], base = 0, struts = true) {
  const rise = depth * 0.62, out = 0.85, rings = [points, ...holes];
  const inner = [];
  for (const ring of rings) {
    const low = grow(ring, out), high = grow(ring, -depth);
    inner.push(high);
    const y0 = base + eaves - out * 0.62, y1 = base + eaves + rise;
    ring.forEach((corner, i) => {
      const j = (i + 1) % ring.length, [a, b, c, d] = [low[i], low[j], high[j], high[i]];
      const length = Math.hypot(ring[j][0] - corner[0], ring[j][1] - corner[1]);
      if (length < 0.3) return;
      shaper.quad([[a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]]], 'roof', tint(1), null, tint(0.94));
      shaper.quad([[a[0], y0 - 0.15, a[1]], [b[0], y0 - 0.15, b[1]], [b[0], y0, b[1]], [a[0], y0, a[1]]], 'wood');
      shaper.quad([[corner[0], base + eaves - 0.1, corner[1]], [ring[j][0], base + eaves - 0.1, ring[j][1]], [b[0], y0 - 0.15, b[1]], [a[0], y0 - 0.15, a[1]]], 'wood', tint(0.55));
      if (!struts) return;
      const frame = frameAt(...corner, Math.atan2(ring[j][1] - corner[1], ring[j][0] - corner[0]), base);
      for (let sx = 0.6; sx < length - 0.3; sx += 1.8) shaper.bar(frame, [sx, eaves - 1.15, 0.04], [sx, eaves - out * 0.62 - 0.12, out * 0.86], 0.11, 'wood', tint(1.15));
    });
  }
  shaper.floor(inner[0], inner.slice(1), base + eaves + rise - 0.01, 'roof', tint(0.9));
}

/** A flat roof with a low wall around it, a water tank and a few pots, as on newer houses. */
function buildTerrace(shaper, points, eaves, { random, look, color, around }) {
  const inside = grow(points, -0.22), top = eaves + 0.85;
  points.forEach((a, i) => {
    const j = (i + 1) % points.length, b = points[j], c = inside[j], d = inside[i];
    shaper.quad([[a[0], eaves, a[1]], [b[0], eaves, b[1]], [b[0], top, b[1]], [a[0], top, a[1]]], look, color);
    shaper.quad([[c[0], eaves, c[1]], [d[0], eaves, d[1]], [d[0], top, d[1]], [c[0], top, c[1]]], look, darker(color, 0.8));
    shaper.quad([[a[0], top, a[1]], [b[0], top, b[1]], [c[0], top, c[1]], [d[0], top, d[1]]], 'plaster');
  });
  shaper.floor(points, [], eaves + 0.05, 'stone', tint(0.95, 0.8, 0.7));
  const frame = frameAt(around.x, around.z, around.turn);
  if (around.short > 5 && random() < 0.7) {
    const x = (random() - 0.5) * around.long * 0.4;
    shaper.box(frame, x, eaves, 0, 1.5, 0.9, 1.3, 'brick', { tint: color, faces: 'fklrt' });
    shaper.round(frame, x, 0, [[0.55, eaves + 0.9], [0.55, eaves + 1.9], [0.3, eaves + 2.1], [0.02, eaves + 2.15]], 10, 'plain', tint(0.1, 0.1, 0.11));
  }
}
