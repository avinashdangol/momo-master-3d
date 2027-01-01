/**
 * Turns OpenStreetMap data of Basantapur into the small file that the game loads.
 *
 *   node tools/map/build-map.mjs            downloads the newest map data first
 *   node tools/map/build-map.mjs data.json  uses data that was downloaded before
 *
 * Only what is on the map goes into the file: outlines, lanes, and heights where somebody
 * recorded them. Everything else about a house is designed by the game, in src/scenes/basantapur.
 *
 * Map data © OpenStreetMap contributors, Open Database Licence (ODbL) 1.0.
 */
import { readFile, writeFile } from 'node:fs/promises';

const AREA = { south: 27.7028, west: 85.3050, north: 27.7056, east: 85.3090 };
/** The middle of the square. Everything is measured from here, in metres: x to the east, y to the south. */
const MIDDLE = { lat: 27.7043, lon: 85.3070 };
/** Buildings further away than this are left out. */
const KEEP = { west: -150, east: 165, north: -112, south: 126 };
const TARGET = new URL('../../src/assets/basantapur.json', import.meta.url);

const box = `(${AREA.south},${AREA.west},${AREA.north},${AREA.east})`;
const QUERY = `[out:json][timeout:50];(${['building', 'building:part', 'highway'].map((key) => `way["${key}"]${box};`).join('')}relation["building"]${box};);out body geom;`;

async function download() {
  const response = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST', body: new URLSearchParams({ data: QUERY }), headers: { 'User-Agent': 'map-import-script' },
  });
  if (!response.ok) throw new Error(`The map server answered ${response.status}`);
  return response.json();
}

const { elements } = process.argv[2] ? JSON.parse(await readFile(process.argv[2], 'utf8')) : await download();

const perLon = Math.cos((MIDDLE.lat * Math.PI) / 180) * 111320, perLat = 110750;
const place = ({ lat, lon }) => [(lon - MIDDLE.lon) * perLon, -(lat - MIDDLE.lat) * perLat];
const round = (value) => Math.round(value * 10) / 10;

/** Removes the repeated last corner and corners on a straight line. */
function outline(geometry) {
  const points = geometry.map(place).slice(0, -1);
  return points.filter(([x, y], i) => {
    const [ax, ay] = points.at(i - 1), [bx, by] = points[(i + 1) % points.length];
    const length = Math.hypot(bx - ax, by - ay);
    return length > 0.01 && Math.abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / length > 0.12;
  }).flat().map(round);
}

const middle = (points) => {
  let x = 0, y = 0;
  for (let i = 0; i < points.length; i += 2) { x += points[i]; y += points[i + 1]; }
  return [(x * 2) / points.length, (y * 2) / points.length];
};
const near = ([x, y]) => x > KEEP.west && x < KEEP.east && y > KEEP.north && y < KEEP.south;
const number = (text) => {
  const value = Number.parseFloat(String(text ?? '').replace(',', '.'));
  return Number.isFinite(value) ? value : undefined;
};

const buildings = [], turrets = [], lanes = [];
for (const element of elements) {
  const { tags = {} } = element;
  const facts = { height: number(tags.height), levels: number(tags['building:levels']) };
  if (element.type === 'relation') {
    const rings = (role) => element.members.filter((member) => member.role === role && member.geometry).map(({ geometry }) => outline(geometry));
    const [points] = rings('outer');
    if (points && near(middle(points))) buildings.push({ id: element.id, ...facts, points, yards: rings('inner') });
  } else if (!element.geometry) {
    // A single point has no outline.
  } else if (tags.building) {
    const points = outline(element.geometry);
    if (points.length >= 6 && near(middle(points))) buildings.push({ id: element.id, ...facts, points });
  } else if (tags['building:part']) {
    // The little roofs on walls and corners. Other parts only repeat the temples in more detail.
    const points = outline(element.geometry), [x, y] = middle(points).map(round);
    const size = Math.hypot(points[2] - points[0], points[3] - points[1]);
    if (tags['roof:shape'] === 'pyramidal' && near([x, y]) && size > 2.5 && size < 9 && (facts.levels || facts.height < 9)) {
      turrets.push({ x, y, size: round(size), turn: round(Math.atan2(points[3] - points[1], points[2] - points[0])), ...facts });
    }
  } else if (tags.highway) {
    const points = element.geometry.map(place).flat().map(round);
    if (points.some((_, i) => i % 2 === 0 && near([points[i], points[i + 1]]))) lanes.push({ name: tags['name:en'] ?? tags.name, kind: tags.highway, points });
  }
}
buildings.sort((a, b) => a.id - b.id);

const map = {
  source: 'Map data © OpenStreetMap contributors, Open Database Licence 1.0, https://www.openstreetmap.org/copyright',
  middle: MIDDLE, unit: 'metre, x east, y south', buildings, turrets, lanes,
};
const lines = Object.entries(map).map(([key, value]) => `${JSON.stringify(key)}: ${Array.isArray(value)
  ? `[\n${value.map((entry) => JSON.stringify(entry)).join(',\n')}\n]` : JSON.stringify(value)}`);
await writeFile(TARGET, `{\n${lines.join(',\n')}\n}\n`);
console.log(`${buildings.length} buildings (${buildings.filter((b) => b.height || b.levels).length} with a height), ${turrets.length} small roofs, ${lanes.length} lanes`);
