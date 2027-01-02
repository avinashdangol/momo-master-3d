import * as THREE from 'three';
import { EATERIES, FOODS } from '../../data/food.js';
import { KEEPERS } from '../../data/market.js';
import { toScene as inKathmandu } from '../../world/mapPlaces.js';
import { rectangle } from '../../world/Obstacles.js';
import { Builder } from '../vehicles.js';
import { frameAt, point, tint } from './Shaper.js';

/** Inside the frame of a stall, which looks at the lane: where the counter and the guest are. */
const COUNTER = -0.85, SEAT = 0.5, PLATE = -0.14, TOP = 0.78;
const ROWS = Object.keys(FOODS);
const STEEL = tint(0.74, 0.75, 0.78), CREAM = tint(0.95, 0.9, 0.8);
const CLOTH = { dalbhat: tint(0.72, 0.2, 0.15), tea: tint(0.2, 0.45, 0.4), chatpate: tint(0.88, 0.62, 0.16), panipuri: tint(0.28, 0.36, 0.62) };

/** As the other places to sit, with what there is to eat, and the cook behind the counter. */
export const eateryPlaces = (places = EATERIES, toScene = inKathmandu) => places.map(({ id, food, x, y, turn }, index) => {
  const [sx, sz] = toScene(x, y), [nx, nz] = toScene(x + 1, y), frame = frameAt(sx, sz, Math.atan2(nz - sz, nx - sx) + THREE.MathUtils.degToRad(turn));
  const at = (side, front) => { const [px, , pz] = point(frame, side, 0, front); return { x: px, z: pz }; }, seat = at(0, SEAT), behind = at(0, COUNTER - 0.85);
  return {
    id: `${food}:${id}`, place: id, food, frame, ...seat, turn: Math.atan2(behind.x - seat.x, behind.z - seat.z), drink: FOODS[food].drink, plate: at(0, PLATE), map: [x, y],
    solid: [{ points: rectangle(...Object.values(at(0, COUNTER + 0.2)), 2.7, 1.35, frame ? Math.atan2(frame.sin, frame.cos) : 0), height: 1 }, { points: rectangle(seat.x, seat.z, 0.38, 0.38, 0), height: 0.5 }],
    // For the people behind the market stalls, see keepers.js.
    shop: { id: 50 + index, kind: null, behind, table: [], turn: Math.atan2(seat.x - behind.x, seat.z - behind.z), keeper: KEEPERS[(index * 5 + 3) % KEEPERS.length] },
  };
});

/** A counter with a roof, a board with the name of the food, and everything that belongs to it. */
export function buildEatery(shaper, { frame, food }) {
  const p = (x, y, z) => point(frame, x, y, z), cloth = CLOTH[food], wide = 2.6, box = (...args) => shaper.box(frame, ...args);
  box(0, 0, COUNTER, wide, TOP - 0.04, 0.8, 'wood', { faces: 'fklr' });
  box(0, TOP - 0.04, COUNTER + 0.25, wide + 0.1, 0.05, 1.3, 'wood', { faces: 'fklrtb', tint: tint(1.15) });
  shaper.quad([p(-wide / 2, 0.08, COUNTER + 0.41), p(wide / 2, 0.08, COUNTER + 0.41), p(wide / 2, TOP - 0.06, COUNTER + 0.41), p(-wide / 2, TOP - 0.06, COUNTER + 0.41)], 'plain', cloth);
  for (const x of [-1.28, 1.28]) for (const z of [COUNTER - 1.25, COUNTER + 0.35]) box(x, 0, z, 0.08, 2.5, 0.08, 'wood', { faces: 'fklr' });
  for (let i = 0; i < 8; i++) {
    const l = -1.5 + i * 0.375, r = l + 0.375, color = i % 2 ? CREAM : cloth, low = 2.42, high = 2.85, f = COUNTER + 1.1, b = COUNTER - 1.45;
    shaper.quad([p(l, low, f), p(r, low, f), p(r, high, b), p(l, high, b)], 'plain', color);
    shaper.quad([p(l, high, b), p(r, high, b), p(r, low, f), p(l, low, f)], 'plain', color.map((value) => value * 0.6));
    shaper.quad([p(l, low - 0.17, f), p(r, low - 0.17, f), p(r, low, f), p(l, low, f)], 'plain', color.map((value) => value * 0.9));
  }
  const row = ROWS.indexOf(food), y = 2.0;
  shaper.quad([p(-1.2, y, COUNTER + 0.42), p(1.2, y, COUNTER + 0.42), p(1.2, y + 0.36, COUNTER + 0.42), p(-1.2, y + 0.36, COUNTER + 0.42)], 'foodSigns', tint(1),
    [[0, 1 - (row + 1) / 4], [1, 1 - (row + 1) / 4], [1, 1 - row / 4], [0, 1 - row / 4]]);
  // The stool of the guest.
  box(0, 0.4, SEAT, 0.38, 0.06, 0.38, 'wood', { faces: 'fklrtb', tint: tint(1.2) });
  for (const x of [-0.14, 0.14]) for (const z of [-0.14, 0.14]) box(x, 0, SEAT + z, 0.045, 0.4, 0.045, 'wood', { faces: 'fklr' });
  const round = (x, z, profile, color, sides = 12) => shaper.round(frame, x, z, profile.map(([r, h]) => [r, TOP + h]), sides, 'plain', color), back = COUNTER - 0.1;
  if (food === 'dalbhat') {
    for (const [x, r, h] of [[-0.95, 0.22, 0.3], [-0.45, 0.18, 0.24], [0.95, 0.24, 0.34]]) round(x, back, [[r, 0], [r * 1.06, h], [r * 0.9, h + 0.03], [r * 0.3, h + 0.09], [0.02, h + 0.1]], STEEL);
    for (let i = 0; i < 6; i++) round(0.42, back, [[0.16, i * 0.022], [0.17, i * 0.022 + 0.018]], STEEL);
  } else if (food === 'tea') {
    for (const x of [-0.9, 0.9]) round(x, back, [[0.19, 0], [0.21, 0.2], [0.12, 0.33], [0.03, 0.42]], STEEL);
    for (let i = 0; i < 10; i++) round(-0.45 + (i % 5) * 0.16, back - 0.08 + Math.floor(i / 5) * 0.17, [[0.035, 0], [0.045, 0.1]], tint(0.76, 0.46, 0.22), 8);
  } else if (food === 'chatpate') {
    const fill = [[0.9, 0.78, 0.5], [0.8, 0.3, 0.16], [0.42, 0.55, 0.2], [0.93, 0.86, 0.7], [0.7, 0.45, 0.2]];
    fill.forEach((color, i) => round(-0.96 + i * 0.3, back, [[0.11, 0], [0.12, 0.2], [0.08, 0.27], [0.02, 0.3]], tint(...color)));
    round(0.85, back, [[0.14, 0], [0.24, 0.16], [0.2, 0.2], [0.05, 0.25]], tint(0.92, 0.84, 0.62));
    for (let i = 0; i < 7; i++) shaper.box(frame, -1.02 + i * 0.34, 1.62, COUNTER + 0.3, 0.17, 0.25, 0.04, 'plain', { faces: 'fklrb', tint: tint(...fill[(i * 2) % 5]) });
  } else {
    // A heap of crisp balls, a clay pot with spiced water and a bowl of filling.
    for (let i = 0; i < 46; i++) {
      const a = i * 2.4, r = Math.sqrt(i / 46) * 0.36, h = 0.3 * (1 - r / 0.4), x = -0.66 + Math.sin(a) * r * 1.2, z = back + Math.cos(a) * r * 0.75;
      shaper.round(frame, x, z, [[0.02, TOP + h], [0.05, TOP + h + 0.03], [0.05, TOP + h + 0.055], [0.01, TOP + h + 0.085]], 6, 'plain', tint(0.88, 0.62 + (i % 3) * 0.04, 0.28));
    }
    round(0.3, back, [[0.15, 0], [0.25, 0.14], [0.22, 0.3], [0.14, 0.36], [0.17, 0.4]], tint(0.68, 0.34, 0.2), 16);
    round(0.9, back, [[0.15, 0], [0.2, 0.1], [0.04, 0.17]], tint(0.9, 0.78, 0.42));
  }
}

/** What stands in front of the guest. */
export function createMeals() {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.05 }), at = (radius, height, top = radius) => new THREE.CylinderGeometry(top, radius, height, 24);
  const build = {
    dalbhat: (b) => {
      b.add(at(0.16, 0.014, 0.17), 0xc9ccd2, 0, 0.007).ball(0.07, 0xfbf8ee, 0, 0.02, 0.02, [1, 0.75, 1]);
      [[0xd9a22e, -0.1, -0.06], [0x4c7a2c, 0.1, -0.06], [0xa8461f, 0, -0.11]].forEach(([color, x, z]) => b.add(at(0.032, 0.035, 0.04), 0xc9ccd2, x, 0.025, z).add(at(0.034, 0.006), color, x, 0.042, z));
      for (let i = 0; i < 6; i++) b.ball(0.022, i % 2 ? 0x3d6b2a : 0xb5321c, 0.1 + Math.sin(i) * 0.02, 0.025, 0.05 + Math.cos(i) * 0.02, [1, 0.6, 1]);
    },
    tea: (b) => b.add(at(0.03, 0.09, 0.038), 0xb9773a, 0.12, 0.045).add(at(0.039, 0.005), 0xd9a066, 0.12, 0.092),
    chatpate: (b) => {
      b.add(new THREE.ConeGeometry(0.06, 0.13, 20).rotateX(Math.PI), 0xe8e0cc, 0, 0.065);
      for (let i = 0; i < 16; i++) b.ball(0.015, [0xe9c86a, 0xb5321c, 0x5c8a34, 0xf4ead0][i % 4], Math.sin(i * 2.4) * 0.04 * Math.sqrt(i / 16), 0.135 + (i % 3) * 0.008, Math.cos(i * 2.4) * 0.04 * Math.sqrt(i / 16));
    },
    panipuri: (b) => {
      b.add(at(0.1, 0.02, 0.13), 0x6c8f45, 0, 0.01);
      for (let i = 0; i < 6; i++) b.ball(0.03, 0xdca04a, Math.sin((i / 6) * 6.28) * 0.065, 0.04, Math.cos((i / 6) * 6.28) * 0.065, [1, 0.85, 1]);
    },
  };
  return Object.fromEntries(Object.entries(build).map(([food, make]) => {
    const builder = new Builder();
    make(builder);
    const meal = new THREE.Mesh(builder.build(), material);
    meal.visible = false;
    meal.castShadow = true;
    meal.userData.height = TOP + 0.012;
    return [food, meal];
  }));
}
