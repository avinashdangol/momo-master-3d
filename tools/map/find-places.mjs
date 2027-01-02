/**
 * Finds room for food stalls beside the real lanes of a city: `node tools/map/find-places.mjs kathmandu`.
 * The output goes into src/data/food.js or the file of the city. The stalls are our own idea, they are not on the real map.
 */
import { readFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { LANE_KINDS, LANES, readCity } from '../../src/world/cityFile.js';
import { Obstacles } from '../../src/world/Obstacles.js';
import { toLine } from '../../src/world/shapes.js';
import { HILL, MONUMENTS as OF_KATHMANDU } from '../../src/data/kathmandu.js';
import { CHITWAN } from '../../src/data/chitwan.js';
import { NAMCHE } from '../../src/data/namche.js';
import { POKHARA } from '../../src/data/pokhara.js';

const name = process.argv[2] ?? 'kathmandu', plan = { kathmandu: { hills: [HILL], monuments: OF_KATHMANDU }, pokhara: POKHARA, chitwan: CHITWAN, namche: NAMCHE }[name], { hills, monuments: MONUMENTS } = plan;

const file = gunzipSync(await readFile(new URL(`../../src/assets/${name}.city.gz`, import.meta.url)));
const city = readCity(file.buffer.slice(file.byteOffset, file.byteOffset + file.length)), walls = new Obstacles(city.houses.map(({ points }) => ({ points, height: 7 })));
const ways = city.lanes.flatMap(({ kind, name, points }) => points.slice(1).map((to, i) => ({ from: points[i], to, name, wide: LANES[LANE_KINDS[kind]][0] })));
const WANTED = { namche: [
  ['dalbhat', -160, 110], ['dalbhat', 180, 20], ['dalbhat', 290, 200], ['tea', -290, 30], ['tea', 110, -20], ['chatpate', -130, 60], ['panipuri', -90, 110],
], chitwan: [
  ['dalbhat', -75, 60], ['dalbhat', 130, 430], ['dalbhat', 900, 100],
  ['tea', -150, 440], ['tea', -60, -300], ['chatpate', -80, 170], ['chatpate', 540, 440], ['panipuri', -60, -80],
], pokhara: [
  ['dalbhat', -90, -250], ['dalbhat', 140, 240], ['dalbhat', 440, 490],
  ['tea', -190, 100], ['tea', -95, -580], ['tea', 820, 690],
  ['chatpate', -70, 60], ['chatpate', 330, 330],
  ['panipuri', -95, -90], ['panipuri', 470, 350],
], kathmandu: [
  ['dalbhat', 60, 140], ['dalbhat', 400, -300], ['dalbhat', 560, 330], ['dalbhat', -1440, -1150],
  ['tea', 500, 470], ['tea', 740, -190], ['tea', 380, -650], ['tea', -1400, -1100],
  ['chatpate', 560, 470], ['chatpate', 760, -290], ['chatpate', -40, 180],
  ['panipuri', 585, 400], ['panipuri', 250, -130], ['panipuri', 430, 110],
] }[name];
const taken = [], name_ = name;
for (const [kind, x, y] of WANTED) {
  let best = null;
  for (const { from, to, wide, name } of ways) {
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
    if (wide < (name_ === 'namche' ? 1.5 : 3.5) || toLine(x, y, ...from, ...to) > 110) continue;
    const ux = (to[0] - from[0]) / length, uy = (to[1] - from[1]) / length;
    for (let along = 2; along < length - 2; along += 2) for (const side of [1, -1]) {
      const off = wide / 2 + 1.9, px = from[0] + ux * along - uy * side * off, py = from[1] + uy * along + ux * side * off, far = Math.hypot(px - x, py - y);
      if (best && far >= best.far) continue;
      if (walls.near(px, py, 2.3) || taken.some((one) => Math.hypot(one[0] - px, one[1] - py) < 9) || hills.some((hill) => Math.hypot(px - hill.x, py - hill.y) < hill.foot)) continue;
      if (MONUMENTS.some((one) => Math.hypot(one.x - px, one.y - py) < one.size * 1.3 + 3) || ways.some((way) => toLine(px, py, ...way.from, ...way.to) < way.wide / 2 + 1.5)) continue;
      // It looks at the lane. `turn` is in degrees, 0 faces south.
      best = { far, px, py, name, turn: Math.round((Math.atan2(-(ux * side), -(uy * side) * -1) * 180) / Math.PI), look: [uy * side, -ux * side] };
    }
  }
  if (!best) { console.log(kind, x, y, 'no room'); continue; }
  taken.push([best.px, best.py]);
  const turn = Math.round((Math.atan2(-best.look[0], best.look[1]) * 180) / Math.PI);
  console.log(`  { id: '', food: '${kind}', x: ${best.px.toFixed(1)}, y: ${best.py.toFixed(1)}, turn: ${turn} }, // ${best.name || 'no name'}, ${Math.round(best.far)} m`);
}
