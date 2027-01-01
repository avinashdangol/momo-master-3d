import { PALACE_TURN } from '../../data/basantapur.js';
import { facingOut, normal, wrap } from '../../world/shapes.js';
import { buildHipped, buildHouse, planHouse } from './houses.js';
import { buildFinial, buildPlatform, buildRoof, buildStorey } from './temples.js';
import { frameAt, point, tint } from './Shaper.js';

/** A wing of the old palace or a house around a courtyard: brick, three floors, rows of carved windows. */
export function buildPalace(shaper, building, design, places) {
  const plan = { ...planHouse(building, { fine: true, levels: 3, height: design.height }), look: 'brick', color: tint(1) };
  const roofless = { ...plan, pitched: false, old: true, around: { ...plan.around, short: 0 } };
  const outline = facingOut(building.points), yards = (building.yards ?? []).map((yard) => facingOut(yard).reverse());
  buildHouse(wallsOnly(shaper), { ...building, points: outline }, roofless, places);
  for (const yard of yards) buildYard(shaper, yard, plan, design.height);
  const depth = Math.min(3, wrap(outline).short * 0.2, ...yards.map((yard) => wrap(yard).short * 0.2));
  buildHipped(shaper, outline, design.height, depth, yards);
}

/** The same shaper, except that it leaves out the flat roof that houses get. */
function wallsOnly(shaper) {
  const copy = Object.create(shaper);
  copy.floor = () => {};
  return copy;
}

/** The walls around a courtyard look inwards, so they are drawn as single fronts. */
function buildYard(shaper, yard, plan, height) {
  const always = { open: () => true, lane: () => 99 };
  const roofless = { ...plan, pitched: false, old: true, yard: true, around: { ...plan.around, short: 0 } };
  buildWalls(shaper, yard, roofless, height, always);
}

function buildWalls(shaper, points, plan, height) {
  points.forEach(([ax, az], i) => {
    const [bx, bz] = points[(i + 1) % points.length], length = Math.hypot(bx - ax, bz - az), count = Math.max(1, Math.round(length / 2.1));
    const frame = frameAt(ax, az, Math.atan2(bz - az, bx - ax)), p = (x, y) => point(frame, x, y, 0);
    shaper.quad([p(0, 0), p(length, 0), p(length, height), p(0, height)], plan.look, plan.color, null, tint(0.62));
    for (let floor = 0; floor < 3; floor++) for (let j = 0; j < count; j++) {
      const tall = floor ? 1.35 : 1.9;
      shaper.box(frame, ((j + 0.5) * length) / count, floor ? 0.5 + (floor * height) / 3 : 0, 0.05, 1.15, tall, 0.14, 'wood', { front: floor ? 'window' : 'door' });
    }
  });
}

/** A tower that rises out of the palace, floor by floor. */
export function buildTower(shaper, { x, z, size, top, roofs, gilded }) {
  const place = { x, z, turn: PALACE_TURN };
  const floors = Math.round(top / 3), high = top / floors;
  for (let floor = 0; floor < floors; floor++) {
    buildStorey(shaper, place, size, floor * high, (floor + 1) * high, false);
    for (let side = 0; side < 4 && floor; side++) {
      shaper.box(frameAt(x, z, PALACE_TURN + (side * Math.PI) / 2), 0, floor * high - 0.15, size / 2 + 0.08, size + 0.2, 0.3, 0.24, 'wood', { front: 'cornice', faces: 'ftb' });
    }
  }
  buildStorey(shaper, place, size, top, roofs[0][1] + 0.35, false);
  let inside = size;
  roofs.forEach(([width, low, upper], i) => {
    const next = i === roofs.length - 1 ? 0 : roofs[i + 1][0] * 0.74;
    if (i) buildStorey(shaper, place, inside, roofs[i - 1][2] - 0.3, low + 0.35, false);
    buildRoof(shaper, place, { size: inside, width, low, high: upper, next, tile: gilded ? 'gold' : 'roof' });
    inside = next;
  });
  buildFinial(shaper, frameAt(x, z, PALACE_TURN), roofs.at(-1)[2] - 0.25, roofs.at(-1)[0] * 0.13);
}

/** Gaddi Baithak: the white hall with tall windows between columns, built in 1908 in a European style. */
export function buildGrandHall(shaper, { points }, { height }, { open }) {
  const outline = facingOut(points), white = tint(1);
  outline.forEach(([ax, az], i) => {
    const [bx, bz] = outline[(i + 1) % outline.length], length = Math.hypot(bx - ax, bz - az);
    if (length < 0.2) return;
    const [nx, nz] = normal(ax, az, bx, bz);
    if (![0.15, 0.5, 0.85].some((share) => open(ax + (bx - ax) * share + nx * 0.7, az + (bz - az) * share + nz * 0.7, height))) return;
    const frame = frameAt(ax, az, Math.atan2(bz - az, bx - ax)), p = (x, y, z) => point(frame, x, y, z);
    shaper.quad([p(0, 0, 0), p(length, 0, 0), p(length, 1.1, 0), p(0, 1.1, 0)], 'stone', white, null, tint(0.7));
    const floors = 3, tall = (height - 2.2) / floors, count = Math.max(1, Math.round(length / 3.1));
    for (let floor = 0; floor < floors; floor++) {
      const y = 1.1 + floor * tall;
      shaper.quad([p(0, y, 0), p(length, y, 0), p(length, y + tall, 0), p(0, y + tall, 0)], length > 1.4 ? 'grand' : 'plaster', white,
        length > 1.4 ? [[0, 0], [count, 0], [count, 1], [0, 1]] : null, floor ? white : tint(0.86));
      if (length > 1.4) shaper.box(frame, length / 2, y + tall - 0.16, 0.16, length + 0.3, 0.3, 0.34, 'plaster', { faces: 'ftblr' });
    }
    shaper.quad([p(0, height - 1.1, 0), p(length, height - 1.1, 0), p(length, height, 0), p(0, height, 0)], 'plaster', white);
    if (length > 1.4) shaper.box(frame, length / 2, height - 0.2, 0.14, length + 0.4, 0.24, 0.5, 'plaster', { faces: 'ftblr' });
    // The side towards the square has a porch with four pairs of columns and a gable.
    if (length > 12 && nx < -0.8) {
      const wide = 11, mid = length / 2, reach = 2.2;
      shaper.box(frame, mid, 0, reach / 2, wide + 1, 1.1, reach + 0.6, 'stone', { faces: 'flrt' });
      for (const side of [-4.9, -4.1, -1.9, -1.1, 1.1, 1.9, 4.1, 4.9]) {
        shaper.round(frame, mid + side, reach - 0.3, [[0.42, 1.1], [0.42, 1.4], [0.32, 1.5], [0.28, 10], [0.44, 10.3], [0.44, 10.6]], 10, 'plaster', white);
      }
      shaper.box(frame, mid, 10.6, reach / 2, wide + 0.6, 1, reach + 0.5, 'plaster', { faces: 'flrtb' });
      const g = (x, y) => p(mid + x, y, reach + 0.2);
      shaper.triangle([g(-wide / 2, 11.6), g(wide / 2, 11.6), g(0, 13.8)], 'plaster', [[0, 0], [3, 0], [1.5, 0.6]], white);
      for (const way of [-1, 1]) {
        const back = [p(mid, 13.8, 0), p(mid + (way * wide) / 2, 11.6, 0)], [a, b] = [g((way * wide) / 2, 11.6), g(0, 13.8)];
        shaper.quad(way > 0 ? [a, back[1], back[0], b] : [back[1], a, b, back[0]], 'plaster', tint(0.9));
      }
    }
  });
  shaper.floor(outline, [], height - 0.5, 'plaster', tint(0.85));
}

/** The big bell between four posts under a small roof. */
export function buildBell(shaper, place) {
  const frame = frameAt(place.x, place.z, place.turn);
  buildPlatform(shaper, place, { steps: [[7.6, 0.8], [6.4, 1.6]], stairs: 'south' });
  for (const x of [-2, 2]) for (const z of [-2, 2]) shaper.box(frame, x, 1.6, z, 0.5, 3.4, 0.5, 'stone', { faces: 'fklr' });
  shaper.box(frame, 0, 4.7, 0, 4.6, 0.3, 0.3, 'wood', { faces: 'fklrb' });
  shaper.round(frame, 0, 0, [[1.05, 2.5], [1, 2.7], [0.85, 3.2], [0.72, 3.9], [0.5, 4.4], [0.12, 4.7]], 14, 'gold', tint(0.55, 0.5, 0.42));
  buildRoof(shaper, place, { size: 4.6, width: 7, low: 5, high: 6.8, next: 0, tile: 'roof' });
  buildFinial(shaper, frame, 6.6, 0.6);
}

/** A low stone platform on its real outline. */
export function buildPlinth(shaper, points, height) {
  const outline = facingOut(points);
  outline.forEach(([ax, az], i) => {
    const [bx, bz] = outline[(i + 1) % outline.length];
    shaper.quad([[ax, 0, az], [bx, 0, bz], [bx, height, bz], [ax, height, az]], 'stone', tint(1), null, tint(0.75));
  });
  shaper.floor(outline, [], height, 'stone', tint(1.05));
}

/** A slim stone temple with a curved spire. */
export function buildSpire(shaper, place) {
  const frame = frameAt(place.x, place.z, place.turn);
  buildPlatform(shaper, place, { steps: [[3.4, 0.5], [2.8, 1]] });
  buildStorey(shaper, place, 1.7, 1, 2.7, false);
  shaper.round(frame, 0, 0, [[1.2, 2.7], [1.2, 2.9], [0.92, 3], [0.88, 3.8], [0.7, 4.7], [0.38, 5.4], [0.1, 5.6]], 8, 'stone', tint(1.1));
  buildFinial(shaper, frame, 5.5, 0.4);
}
