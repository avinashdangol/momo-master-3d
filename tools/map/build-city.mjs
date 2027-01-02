/**
 * Turns OpenStreetMap data of a whole city into the small file that the game loads for walks.
 *
 *   node tools/map/build-city.mjs kathmandu data.json
 *
 * data.json comes from the Overpass API, with the question in tools/map/cities.js. The houses of the
 * detailed square are left out, because src/assets/basantapur.json has them already.
 *
 * Map data © OpenStreetMap contributors, Open Database Licence (ODbL) 1.0.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { AREA_KINDS, CHUNK, LANE_KINDS, writeCity } from '../../src/world/cityFile.js';
import { CITIES, question } from './cities.js';

const [name, source] = process.argv.slice(2), city = CITIES[name];
if (!city) throw new Error(`Cities: ${Object.keys(CITIES).join(', ')}`);
if (!source) {
  console.log(question(city));
  process.exit();
}
const { elements } = JSON.parse(await readFile(source, 'utf8')), { middle, skip } = city;
const perLon = Math.cos((middle.lat * Math.PI) / 180) * 111320, perLat = 110750;
const place = ({ lat, lon }) => [(lon - middle.lon) * perLon, -(lat - middle.lat) * perLat];
const limits = [...place({ lat: city.north, lon: city.west }), ...place({ lat: city.south, lon: city.east })].map(Math.round);
const inside = ([x, y], margin = 0) => x > limits[0] - margin && x < limits[2] + margin && y > limits[1] - margin && y < limits[3] + margin;
const skipped = ([x, y]) => skip && x > skip.west && x < skip.east && y > skip.north && y < skip.south;

/** Leaves out corners that change the line by less than `fine` metres. */
function simpler(points, fine) {
  if (points.length < 3) return points;
  const [ax, ay] = points[0], [bx, by] = points.at(-1), length = Math.hypot(bx - ax, by - ay);
  let most = 0, at = 0;
  points.forEach(([x, y], i) => {
    const off = length < 0.01 ? Math.hypot(x - ax, y - ay) : Math.abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / length;
    if (off > most) [most, at] = [off, i];
  });
  if (most <= fine) return [points[0], points.at(-1)];
  return [...simpler(points.slice(0, at + 1), fine).slice(0, -1), ...simpler(points.slice(at), fine)];
}
const ring = (geometry, fine) => simpler(geometry.map(place), fine).slice(0, -1);
const middleOf = (points) => points.reduce(([x, y], [px, py]) => [x + px / points.length, y + py / points.length], [0, 0]);
const size = (points) => Math.abs(points.reduce((sum, [x, y], i) => { const [nx, ny] = points[(i + 1) % points.length]; return sum + x * ny - nx * y; }, 0)) / 2;
const number = (text) => { const value = Number.parseFloat(text); return Number.isFinite(value) ? value : 0; };
/** Members of a relation can be pieces of one outline. Only whole ones are used. */
const outer = ({ geometry, members }) => geometry ?? members?.find(({ role, geometry: piece }) => role === 'outer' && piece?.length > 3 && piece[0].lat === piece.at(-1).lat && piece[0].lon === piece.at(-1).lon)?.geometry;

/** Joins the pieces of an outline, as they come in a relation, to whole rings. */
function rings(members, wanted) {
  const same = (a, b) => a.lat === b.lat && a.lon === b.lon, open = members.filter(({ role, geometry }) => role === wanted && geometry?.length > 1).map(({ geometry }) => [...geometry]), done = [];
  while (open.length) {
    const line = open.pop();
    for (let i = 0; i < open.length && !same(line[0], line.at(-1)); i++) {
      const next = open[i];
      if (same(line.at(-1), next.at(-1))) next.reverse();
      if (!same(line.at(-1), next[0])) continue;
      line.push(...next.slice(1));
      open.splice(i, 1);
      i = -1;
    }
    if (!same(line[0], line.at(-1))) throw new Error('The outline has a gap');
    done.push(line);
  }
  return done;
}
/** Cuts an outline at the edge of the map. */
function clip(points) {
  const [west, north, east, south] = limits;
  for (const [axis, edge, side] of [[0, west, 1], [0, east, -1], [1, north, 1], [1, south, -1]]) {
    points = points.flatMap((a, i) => {
      const b = points[(i + 1) % points.length], inA = (a[axis] - edge) * side >= 0, inB = (b[axis] - edge) * side >= 0, share = (edge - a[axis]) / (b[axis] - a[axis] || 1);
      return [...(inA ? [a] : []), ...(inA === inB ? [] : [[a[0] + (b[0] - a[0]) * share, a[1] + (b[1] - a[1]) * share]])];
    });
  }
  return points;
}

const houses = [], lanes = [], areas = [], left = { small: 0, far: 0, centre: 0, flat: 0 };
for (const element of elements) {
  if (city.lakes?.includes(element.id)) {
    for (const [role, kind] of [['outer', 'lake'], ['inner', 'island']]) for (const geometry of element.members ? rings(element.members, role) : kind === 'lake' ? [element.geometry] : []) {
      const points = clip(ring(geometry, kind === 'lake' ? 1 : 0.5));
      if (points.length > 2) areas.push({ kind: AREA_KINDS.indexOf(kind), name: element.tags['name:en'] ?? element.tags.name ?? '', points });
    }
    continue;
  }
  const { tags = {} } = element, geometry = outer(element);
  if (!geometry) continue;
  if (tags.highway === 'track' && city.tracks) tags.highway = city.tracks;
  const label = tags['name:en'] ?? tags.name ?? '', closed = geometry.length > 3 && geometry[0].lat === geometry.at(-1).lat && geometry[0].lon === geometry.at(-1).lon;
  if (tags.building && closed) {
    const points = ring(geometry, 0.35), at = middleOf(points);
    if (points.length < 3 || points.length > 250 || size(points) < 7) { left.small++; continue; }
    if (!inside(at)) { left.far++; continue; }
    if (skipped(at) || city.without?.includes(element.id)) { left.centre++; continue; }
    if (tags.building === 'destroyed' || tags.building === 'ruins') { left.flat++; continue; }
    const sacred = /hindu|buddhist/.test(tags.religion ?? 'hindu') && (/temple|religious|shrine|stupa/.test(tags.building) || tags.amenity === 'place_of_worship');
    const floors = number(tags['building:levels']) || (number(tags.height) >= 3 ? Math.round(number(tags.height) / 2.9) : 0);
    houses.push({ at, points, floors: Math.min(floors, 20), kind: sacred && size(points) < 220 ? 1 : 0 });
  } else if (LANE_KINDS.includes(tags.highway) && !(closed && tags.area === 'yes')) {
    // Cut at the edge of the map, in pieces that lie inside.
    let piece = [];
    const keep = () => { if (piece.length > 1) lanes.push({ kind: LANE_KINDS.indexOf(tags.highway), name: label, points: simpler(piece, 0.4) }); piece = []; };
    for (const point of geometry.map(place)) inside(point, 30) ? piece.push(point) : keep();
    keep();
  } else if (tags.waterway === 'river') {
    let piece = [];
    const keep = () => { if (piece.length > 1) areas.push({ kind: AREA_KINDS.indexOf('river'), name: label, points: simpler(piece, 1) }); piece = []; };
    for (const point of geometry.map(place)) inside(point, 200) ? piece.push(point) : keep();
    keep();
  } else if (closed) {
    const kind = tags.natural === 'water' ? 'water' : tags.leisure || /grass|forest/.test(tags.landuse ?? '') || /wood|scrub|grassland/.test(tags.natural ?? '') ? 'green' : null;
    const points = ring(geometry, 0.8), at = middleOf(points);
    if (!kind || points.length < 3 || size(points) < 60 || !inside(at)) continue;
    // The bed of the river is drawn along its line.
    if (kind === 'water' && size(points) > 60_000) continue;
    areas.push({ kind: AREA_KINDS.indexOf(kind), name: label, points });
  }
}
const block = ([x, y]) => [Math.floor(x / CHUNK), Math.floor(y / CHUNK)];
houses.sort((a, b) => { const [ax, ay] = block(a.at), [bx, by] = block(b.at); return ay - by || ax - bx || a.at[0] - b.at[0]; });

const file = gzipSync(writeCity({ source: 'Map data © OpenStreetMap contributors, Open Database Licence 1.0, https://www.openstreetmap.org/copyright', middle, limits, houses, lanes, areas }), { level: 9 });
await writeFile(new URL(`../../src/assets/${name}.city.gz`, import.meta.url), file);
console.log(`${houses.length} houses (${houses.reduce((sum, { points }) => sum + points.length, 0)} corners), ${lanes.length} lanes, ${areas.length} areas, ${Math.round(file.length / 1024)} KB. Left out:`, left, 'limits', limits);
