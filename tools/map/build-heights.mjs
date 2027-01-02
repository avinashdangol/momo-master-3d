/**
 * Turns public elevation tiles into the small file with the heights of a mountain town:
 *
 *   node tools/map/build-heights.mjs namche folder-with-tiles
 *
 * The tiles are "terrarium" pictures with zoom 13, called <x>-<y>.png, from https://registry.opendata.aws/terrain-tiles/.
 * In Nepal they come from SRTM, courtesy of the U.S. Geological Survey.
 */
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { gzipSync, inflateSync } from 'node:zlib';
import { CITIES } from './cities.js';

const ZOOM = 13, STEP = 20, [name, folder] = process.argv.slice(2), { north, south, west, east, middle } = CITIES[name];
const perLon = Math.cos((middle.lat * Math.PI) / 180) * 111320, perLat = 110750;

/** A PNG with 8 bits for each of red, green and blue. */
function pixels(file) {
  const width = file.readUInt32BE(16), height = file.readUInt32BE(20), channels = { 2: 3, 6: 4 }[file[25]], parts = [];
  if (file[24] !== 8 || !channels || file[28]) throw new Error('Another kind of PNG than expected');
  for (let at = 8; at < file.length;) { const length = file.readUInt32BE(at); if (file.toString('latin1', at + 4, at + 8) === 'IDAT') parts.push(file.subarray(at + 8, at + 8 + length)); at += length + 12; }
  const raw = inflateSync(Buffer.concat(parts)), row = width * channels, out = new Uint8Array(row * height);
  for (let y = 0; y < height; y++) for (let i = 0; i < row; i++) {
    const kind = raw[y * (row + 1)], left = i < channels ? 0 : out[y * row + i - channels], up = y ? out[(y - 1) * row + i] : 0, corner = y && i >= channels ? out[(y - 1) * row + i - channels] : 0;
    const guess = left + up - corner, [a, b, c] = [left, up, corner].map((value) => Math.abs(guess - value));
    out[y * row + i] = raw[y * (row + 1) + 1 + i] + [0, left, up, (left + up) >> 1, a <= b && a <= c ? left : b <= c ? up : corner][kind];
  }
  return { width, channels, out };
}
const tiles = new Map();
for (const file of await readdir(folder)) if (/^\d+-\d+\.png$/.test(file)) tiles.set(file.slice(0, -4), pixels(await readFile(`${folder}/${file}`)));

const metres = (px, py) => {
  const tile = tiles.get(`${Math.floor(px / 256)}-${Math.floor(py / 256)}`);
  if (!tile) throw new Error(`Tile ${Math.floor(px / 256)}-${Math.floor(py / 256)} is missing`);
  const at = ((py % 256) * tile.width + (px % 256)) * tile.channels;
  return tile.out[at] * 256 + tile.out[at + 1] + tile.out[at + 2] / 256 - 32768;
};
/** The height at a place, in metres above the sea, between four points of the picture. */
function height(lat, lon) {
  const all = 256 * 2 ** ZOOM, x = ((lon + 180) / 360) * all - 0.5, y = ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * all - 0.5, [i, j] = [Math.floor(x), Math.floor(y)], [u, v] = [x - i, y - j];
  return (metres(i, j) * (1 - u) + metres(i + 1, j) * u) * (1 - v) + (metres(i, j + 1) * (1 - u) + metres(i + 1, j + 1) * u) * v;
}
const left = Math.round((west - middle.lon) * perLon), top = Math.round(-(north - middle.lat) * perLat);
const columns = Math.ceil(((east - west) * perLon) / STEP) + 1, rows = Math.ceil(((north - south) * perLat) / STEP) + 1;
let grid = Array.from({ length: rows }, (_, j) => Array.from({ length: columns }, (_, i) => height(Math.max(south, middle.lat - (top + j * STEP) / perLat), Math.min(east, middle.lon + (left + i * STEP) / perLon))));
// The measurement is rough. Neighbours even it out.
for (let round = 0; round < 2; round++) grid = grid.map((line, j) => line.map((value, i) => {
  let sum = 0, weight = 0;
  for (const [a, b, w] of [[0, 0, 4], [1, 0, 2], [-1, 0, 2], [0, 1, 2], [0, -1, 2], [1, 1, 1], [-1, 1, 1], [1, -1, 1], [-1, -1, 1]]) if (grid[j + b]?.[i + a] !== undefined) { sum += grid[j + b][i + a] * w; weight += w; }
  return sum / weight;
}));
const lowest = Math.floor(Math.min(...grid.flat())), file = Buffer.alloc(14 + columns * rows * 2);
[left, top, STEP, columns, rows, lowest].forEach((value, i) => file.writeInt16LE(value, i * 2));
grid.flat().forEach((value, i) => file.writeUInt16LE(Math.round((value - lowest) * 10), 14 + i * 2));
const packed = gzipSync(file, { level: 9 });
await writeFile(new URL(`../../src/assets/${name}.heights.gz`, import.meta.url), packed);
console.log(`${columns} x ${rows} heights, ${lowest} to ${Math.round(Math.max(...grid.flat()))} m, ${Math.round(packed.length / 1024)} KB`);
const look = (x, y) => Math.round(height(middle.lat - y / perLat, middle.lon + x / perLon));
// Places whose height is on the map, to compare.
if (name === 'namche') console.log({ 'Yak Hotel, 3445': look(-290, 71), 'Museum, 3517': look(231, -4), 'Heritage Center, 3563': look(269, 205), 'Sagarmatha Next, 3775': look(302, -620), 'Everest View, 3885': look(616, -733), stupa: look(-239, 157), south: look(-100, 450) });
