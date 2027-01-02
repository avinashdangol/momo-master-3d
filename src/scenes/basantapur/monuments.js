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
  const frame = frameAt(x, z, turn), r = size / 2;
  shaper.round(frame, 0, 0, circle(r * 1.12, 0, 0.9), 32, 'stone', WHITE);
  disc(shaper, frame, r * 1.12, 0.9, 32, 'stone');
  const dome = Array.from({ length: 9 }, (_, i) => { const a = (i / 8) * Math.PI * 0.44; return [Math.cos(a) * r, 0.9 + Math.sin(a) * r * 0.82]; });
  shaper.round(frame, 0, 0, dome, 32, 'plaster', WHITE);
  const top = dome.at(-1)[1] - 0.15, cube = r * 0.42;
  for (let side = 0; side < 4; side++) shaper.box(frameAt(x, z, turn + (side * Math.PI) / 2), 0, top, cube / 2 - 0.05, cube, cube * 0.86, 0.1, 'gold', { front: 'eyes', faces: 'f' });
  const above = top + cube * 0.86;
  shaper.box(frame, 0, above, 0, cube * 1.25, 0.3, cube * 1.25, 'gold', { faces: 'fklrtb', tint: tint(1.1) });
  for (let i = 0; i < 13; i++) {
    const wide = cube * (0.62 - i * 0.036), y = above + 0.3 + i * 0.5;
    shaper.round(frame, 0, 0, [[wide * 0.86, y], [wide, y + 0.16], [wide, y + 0.36], [wide * 0.84, y + 0.5]], 14, 'gold', tint(1.05));
  }
  const crown = above + 6.8;
  shaper.round(frame, 0, 0, [[cube * 0.5, crown], [cube * 0.52, crown + 0.3], [cube * 0.3, crown + 0.7], [0.16, crown + 1.5], [0.02, crown + 2.6]], 14, 'gold', tint(1.15));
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

const BUILDERS = { tower, stupa, shikhara, pond_temple: pondTemple };
export function buildMonument(shaper, place, design) {
  BUILDERS[design.kind](shaper, place, design);
}
/** How far from its middle one cannot walk. */
export const closedAround = ({ kind, size }) => ({ tower: size * 1.05, stupa: size * 0.56, shikhara: size * 0.5, pond_temple: size })[kind];
