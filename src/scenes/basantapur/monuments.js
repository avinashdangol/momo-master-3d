import { frameAt, point, tint } from './Shaper.js';
import { buildTemple } from './temples.js';

const WHITE = tint(1), SHADE = tint(0.8);
const circle = (radius, from, to) => [[radius, from], [radius, to]];

/** Dharahara: a slim white tower with rows of small windows, a gallery near the top, and a golden dome. */
function tower(shaper, { x, z }, { size, height }) {
  const frame = frameAt(x, z, 0), r = size / 2, neck = height * 0.8;
  shaper.round(frame, 0, 0, [[r * 2.1, 0], [r * 2.1, 0.5]], 24, 'stone', SHADE);
  disc(shaper, frame, r * 2.1, 0.5, 24, 'stone');
  shaper.round(frame, 0, 0, [[r * 1.5, 0.5], [r * 1.5, 1]], 24, 'stone', SHADE);
  disc(shaper, frame, r * 1.5, 1, 24, 'stone');
  const at = (y) => r * (1 - 0.42 * (y / neck));
  const floors = 18, step = (neck - 1) / floors;
  for (let i = 0; i < floors; i++) {
    const low = 1 + i * step, high = low + step;
    shaper.round(frame, 0, 0, [[at(low), low], [at(high), high]], 20, 'plaster', i % 2 ? WHITE : tint(0.96));
    shaper.round(frame, 0, 0, [[at(high) + 0.16, high - 0.22], [at(high) + 0.16, high]], 20, 'plain', tint(0.9, 0.86, 0.76));
    for (let k = 0; k < 5; k++) {
      const f = frameAt(x, z, (k / 5) * Math.PI * 2 + i * 0.42), face = at(low + step / 2);
      shaper.box(f, 0, low + step * 0.28, face, 0.75, step * 0.48, 0.25, 'wood', { front: 'plainWindow', faces: 'flrt' });
    }
  }
  const g = at(neck);
  // The gallery from which one looks over the valley.
  shaper.round(frame, 0, 0, [[g, neck - 0.8], [g + 1.5, neck]], 20, 'plaster', SHADE);
  shaper.round(frame, 0, 0, circle(g + 1.5, neck, neck + 1.15), 20, 'plaster', WHITE);
  disc(shaper, frame, g + 1.5, neck + 0.05, 20, 'stone');
  shaper.round(frame, 0, 0, circle(g * 0.86, neck, neck + 4.4), 16, 'plaster', WHITE);
  for (let k = 0; k < 8; k++) shaper.box(frameAt(x, z, (k / 8) * Math.PI * 2), 0, neck + 0.4, g * 0.86, 0.9, 2.7, 0.2, 'wood', { front: 'grand', faces: 'flrt' });
  const d = neck + 4.4, w = g * 0.95;
  shaper.round(frame, 0, 0, [[w, d], [w * 1.02, d + 0.9], [w * 0.92, d + 2], [w * 0.66, d + 3.1], [w * 0.3, d + 3.8], [0.28, d + 4.1], [0.2, d + 6], [0.02, height]], 18, 'gold', tint(1.1));
}

/** The great stupa: a white mound, a golden cube with painted eyes as on the real one, and thirteen rings. */
function stupa(shaper, { x, z, turn }, { size }) {
  // A small one has a low spire.
  const frame = frameAt(x, z, turn), r = size / 2, tall = Math.min(1, size / 16);
  shaper.round(frame, 0, 0, circle(r * 1.12, 0, 0.9), 32, 'stone', WHITE);
  disc(shaper, frame, r * 1.12, 0.9, 32, 'stone');
  const dome = Array.from({ length: 9 }, (_, i) => { const a = (i / 8) * Math.PI * 0.44; return [Math.cos(a) * r, 0.9 + Math.sin(a) * r * 0.82]; });
  shaper.round(frame, 0, 0, dome, 32, 'plaster', WHITE);
  const top = dome.at(-1)[1] - 0.15, cube = r * 0.42;
  for (let side = 0; side < 4; side++) shaper.box(frameAt(x, z, turn + (side * Math.PI) / 2), 0, top, cube / 2 - 0.05, cube, cube * 0.86, 0.1, 'gold', { front: 'eyes', faces: 'f' });
  const above = top + cube * 0.86;
  shaper.box(frame, 0, above, 0, cube * 1.25, 0.3, cube * 1.25, 'gold', { faces: 'fklrtb', tint: tint(1.1) });
  for (let i = 0; i < 13; i++) {
    const wide = cube * (0.62 - i * 0.036), y = above + 0.3 + i * 0.5 * tall;
    shaper.round(frame, 0, 0, [[wide * 0.86, y], [wide, y + 0.16 * tall], [wide, y + 0.36 * tall], [wide * 0.84, y + 0.5 * tall]], 14, 'gold', tint(1.05));
  }
  const crown = above + 0.3 + 6.5 * tall;
  shaper.round(frame, 0, 0, [[cube * 0.5, crown], [cube * 0.52, crown + 0.3], [cube * 0.3, crown + 0.7 * tall], [0.16 * tall, crown + 1.5 * tall], [0.02, crown + 2.6 * tall]], 14, 'gold', tint(1.15));
  flags(shaper, frame, crown + 0.8, r);
}

/** Strings of prayer flags from the top to the ground around the mound, in their five colours and in their order. */
const FLAGS = [[0.16, 0.34, 0.72], [0.95, 0.95, 0.93], [0.78, 0.13, 0.12], [0.14, 0.5, 0.25], [0.93, 0.73, 0.14]];
function flags(shaper, frame, top, r) {
  for (let line = 0; line < 8; line++) {
    const angle = (line / 8) * Math.PI * 2 + 0.3, f = { ...frame, cos: Math.cos(angle), sin: Math.sin(angle) }, end = r * 1.75, count = 30;
    const at = (share) => [0.4 + share * end, top + (2.6 - top) * share - Math.sin(share * Math.PI) * 2.2];
    for (let i = 1; i < count; i++) {
      const [x1, y1] = at(i / count), [x2, y2] = at((i + 0.8) / count), color = tint(...FLAGS[i % 5]);
      const corners = [point(f, x1, y1 - 0.42, 0), point(f, x2, y2 - 0.42, 0), point(f, x2, y2, 0), point(f, x1, y1, 0)];
      shaper.quad(corners, 'plain', color).quad([corners[1], corners[0], corners[3], corners[2]], 'plain', color);
    }
    shaper.round(f, end + 0.4, 0, [[0.07, -2], [0.05, 2.7]], 5, 'wood', WHITE);
  }
}

/** A white temple tower of brick and plaster with a tall curved top. */
function shikhara(shaper, { x, z, turn }, { size, height }) {
  const frame = frameAt(x, z, turn), w = size * 0.5;
  shaper.box(frame, 0, 0, 0, size, 0.5, size, 'stone', { faces: 'fklrt' });
  shaper.box(frame, 0, 0.5, 0, size * 0.72, height * 0.24, size * 0.72, 'plaster', { faces: 'fklrt' });
  for (let side = 0; side < 4; side++) shaper.box(frameAt(x, z, turn + (side * Math.PI) / 2), 0, 0.5, size * 0.36, 1.3, 2.2, 0.16, 'wood', { front: 'door', faces: 'flrt' });
  const from = 0.5 + height * 0.24;
  shaper.round(frame, 0, 0, [[w * 0.92, from], [w * 0.9, from + height * 0.2], [w * 0.74, from + height * 0.38], [w * 0.44, from + height * 0.52], [w * 0.3, from + height * 0.56]], 8, 'plaster', WHITE);
  shaper.round(frame, 0, 0, [[w * 0.42, from + height * 0.56], [w * 0.44, from + height * 0.6], [w * 0.16, from + height * 0.66], [0.02, height]], 10, 'gold', tint(1.1));
}

function pondTemple(shaper, place, { size }) {
  shaper.box(frameAt(place.x, place.z, place.turn), 0, -0.1, 0, size * 1.7, 0.7, size * 1.7, 'stone', { faces: 'fklrt' });
  // The white footbridge from the gate to the temple.
  shaper.box(frameAt(place.x, place.z, place.turn), -50, 0.3, 0, 84, 0.45, 2.6, 'plaster', { faces: 'fkt' });
  for (let i = 0; i < 8; i++) shaper.box(frameAt(place.x, place.z, place.turn), -88 + i * 11, -0.1, 0, 1, 0.5, 2.2, 'plaster', { faces: 'fklr' });
  buildTemple(shaper, place, { steps: [[size, 0.9], [size * 0.86, 1.3]], body: size * 0.55, roofs: [[size * 0.95, 4.4, 6.2], [size * 0.55, 7.2, 9.6]], stairs: 'south' });
}

/** A flat round surface that looks up. */
function disc(shaper, frame, radius, y, sides, tile) {
  const ring = Array.from({ length: sides }, (_, i) => { const [x, , z] = point(frame, Math.sin((i / sides) * Math.PI * 2) * radius, 0, Math.cos((i / sides) * Math.PI * 2) * radius); return [x, z]; });
  shaper.floor(ring, [], y + frame.y, tile, WHITE);
}

/** The World Peace Pagoda above the lake: two white terraces, a white dome and a golden top. Without the statues of the real one. */
function pagoda(shaper, { x, z, turn }, { size }) {
  const frame = frameAt(x, z, turn), r = size / 2;
  for (const [wide, from, to] of [[1, 0, 2.6], [0.72, 2.6, 5.4]]) {
    shaper.round(frame, 0, 0, circle(r * wide, from, to), 32, 'plaster', WHITE);
    disc(shaper, frame, r * wide + 0.3, to, 32, 'stone');
    shaper.round(frame, 0, 0, circle(r * wide + 0.3, to - 0.35, to), 32, 'plain', tint(0.93));
    shaper.round(frame, 0, 0, circle(r * wide + 0.1, to, to + 0.85), 32, 'plaster', tint(0.95));
  }
  for (let side = 0; side < 4; side++) {
    const f = frameAt(x, z, turn + (side * Math.PI) / 2);
    // A niche to every side, and stairs at the front.
    shaper.box(f, 0, 2.6, r * 0.7, 3, 4.2, 0.9, 'plaster', { faces: 'flrt' });
    shaper.box(f, 0, 2.9, r * 0.7 + 0.47, 1.7, 2.9, 0.06, 'gold', { faces: 'f', tint: tint(0.9) });
    if (side === 0) for (let i = 0; i < 9; i++) shaper.box(f, 0, 0, r + 0.3 + (8 - i) * 0.34, 4, 0.29 * (i + 1), 0.34, 'stone', { faces: 'flrt' });
  }
  const dome = Array.from({ length: 10 }, (_, i) => { const a = (i / 9) * Math.PI * 0.47; return [Math.cos(a) * r * 0.5, 5.4 + Math.sin(a) * r * 0.5]; }), top = dome.at(-1)[1];
  shaper.round(frame, 0, 0, dome, 32, 'plaster', WHITE);
  shaper.box(frame, 0, top - 0.1, 0, 1.9, 1.1, 1.9, 'gold', { faces: 'fklrt' });
  for (let i = 0; i < 7; i++) shaper.round(frame, 0, 0, [[0.95 - i * 0.11, top + 1.1 + i * 0.52], [1 - i * 0.11, top + 1.3 + i * 0.52], [0.5 - i * 0.05, top + 1.6 + i * 0.52]], 14, 'gold', tint(1.1));
  shaper.round(frame, 0, 0, [[0.2, top + 4.6], [0.02, top + 6.6]], 10, 'gold', tint(1.15));
}

/** Tal Barahi: a small temple with two roofs on its island. */
function lakeTemple(shaper, place, { size }) {
  buildTemple(shaper, place, { steps: [[size * 1.3, 0.35], [size * 1.1, 0.7]], body: size * 0.6, roofs: [[size * 1.12, 3.5, 5.3], [size * 0.66, 6.2, 8.4]], stairs: 'south' });
}

const PAINTS = [[0.16, 0.42, 0.7], [0.78, 0.2, 0.14], [0.92, 0.7, 0.14], [0.16, 0.52, 0.34], [0.9, 0.9, 0.86], [0.84, 0.42, 0.14], [0.3, 0.19, 0.11]];
/** A painted wooden boat as they wait at the landings of Phewa Lake. */
function boat(shaper, { x, z }, { size, turn, color }) {
  const frame = frameAt(x, z, (turn * Math.PI) / 180), paint = tint(...PAINTS[color % PAINTS.length]), half = size / 2, rim = [];
  for (let i = 0; i <= 8; i++) { const at = i / 4 - 1, wide = 0.72 * Math.sqrt(1 - Math.abs(at) ** 3); rim.push([at * half, wide, 0.42 + at * at * 0.28]); }
  for (let i = 0; i < 8; i++) for (const side of [1, -1]) {
    const [[x1, w1, h1], [x2, w2, h2]] = [rim[i], rim[i + 1]], wall = [point(frame, x1, -0.1, w1 * 0.6 * side), point(frame, x2, -0.1, w2 * 0.6 * side), point(frame, x2, h2, w2 * side), point(frame, x1, h1, w1 * side)];
    shaper.quad(side > 0 ? wall : [wall[1], wall[0], wall[3], wall[2]], 'plain', paint).quad(side > 0 ? [wall[1], wall[0], wall[3], wall[2]] : wall, 'wood', tint(1.1));
    if (side > 0) shaper.quad([point(frame, x1, 0.06, w1 * 0.7), point(frame, x2, 0.06, w2 * 0.7), point(frame, x2, 0.06, -w2 * 0.7), point(frame, x1, 0.06, -w1 * 0.7)], 'wood', tint(0.8));
  }
  for (const at of [-0.5, 0, 0.5]) shaper.box(frame, at * half, 0.3, 0, 0.26, 0.05, 1.2, 'wood', { faces: 'fklrt', tint: tint(1.2) });
}

/** A wooden tower from which one looks for animals, with a roof of grass. */
function watchtower(shaper, { x, z, turn }, { size }) {
  const frame = frameAt(x, z, turn), half = size / 2 - 0.25, sides = { faces: 'fklrt' };
  for (const a of [-half, half]) for (const b of [-half, half]) shaper.box(frame, a, 0, b, 0.26, 7.6, 0.26, 'wood', { faces: 'fklr' });
  for (const y of [1.8, 3.6]) for (const s of [-half, half]) { shaper.box(frame, 0, y, s, size - 0.5, 0.14, 0.14, 'wood', sides); shaper.box(frame, s, y, 0, 0.14, 0.14, size - 0.5, 'wood', sides); }
  shaper.box(frame, 0, 5, 0, size + 0.5, 0.2, size + 0.5, 'wood', { faces: 'fklrtb' });
  for (const s of [-half, half]) for (const y of [5.6, 6.1]) { shaper.box(frame, 0, y, s, size, 0.1, 0.1, 'wood', sides); shaper.box(frame, s, y, 0, 0.1, 0.1, size, 'wood', sides); }
  shaper.round(frameAt(x, z, turn + Math.PI / 4), 0, 0, [[size * 0.86, 7.4], [size * 0.46, 8.6], [0.05, 9.7]], 4, 'plain', tint(0.55, 0.43, 0.24));
  for (let i = 0; i < 12; i++) shaper.box(frame, half + 0.3, 0.35 + i * 0.4, 0, 0.1, 0.09, 0.8, 'wood', sides);
  for (const s of [-0.42, 0.42]) shaper.box(frame, half + 0.3, 0, s, 0.1, 5.2, 0.1, 'wood', { faces: 'fklr' });
}

/** Prayer flags between two poles, in the order blue, white, red, green, yellow. */
function flagLine(shaper, { x, z }, { size, turn }) {
  const frame = frameAt(x, z, (turn * Math.PI) / 180), half = size / 2, count = Math.round(size / 0.55), drop = (at) => 4.6 - (1 - ((at / half) ** 2)) * 1.1;
  for (const side of [-half, half]) shaper.round(frame, side, 0, [[0.08, -7], [0.05, 4.8]], 6, 'wood', tint(1));
  for (let i = 0; i < count; i++) {
    const l = -half + (i / count) * size, r = l + 0.46, [a, b] = [drop(l), drop(r)], color = tint(...FLAGS[i % 5]), p = (px, py) => point(frame, px, py, 0), four = [p(l, a - 0.42), p(r, b - 0.42), p(r, b), p(l, a)];
    shaper.quad(four, 'plain', color).quad([four[1], four[0], four[3], four[2]], 'plain', color);
  }
}

const BUILDERS = { flag_line: flagLine, watchtower, tower, stupa, shikhara, pond_temple: pondTemple, pagoda, lake_temple: lakeTemple, boat };
export function buildMonument(shaper, place, design) {
  BUILDERS[design.kind](shaper, place, design);
}
/** How far from its middle one cannot walk. */
export const closedAround = ({ kind, size }) => ({ tower: size * 1.05, stupa: size * 0.56, shikhara: size * 0.5, pond_temple: size, pagoda: size * 0.52, lake_temple: size * 0.68, watchtower: size * 0.6, boat: 0, flag_line: 0 })[kind];
