import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { beforeAll, describe, expect, it } from 'vitest';
import { FOODS } from '../../src/data/food.js';
import en from '../../src/data/locales/en.json';
import { NAMCHE, padsOf } from '../../src/data/namche.js';
import { LANE_KINDS, readCity } from '../../src/world/cityFile.js';
import { mapAround } from '../../src/world/mapPlaces.js';
import { contains } from '../../src/world/shapes.js';
import { readHeights, Slope } from '../../src/world/Slope.js';

const unpack = (name) => { const bytes = gunzipSync(readFileSync(new URL(`../../src/assets/${name}`, import.meta.url))); return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength); };
const { toScene, toMap } = mapAround(NAMCHE.stall);
let city, ground;
const high = (x, y) => ground.height(...toScene(x, y));
beforeAll(() => {
  city = readCity(unpack('namche.city.gz'));
  ground = new Slope(readHeights(unpack('namche.heights.gz')), toMap, padsOf(NAMCHE));
});

describe('the map of Namche', () => {
  it('holds the houses and the trails of the real village, and no road', () => {
    expect(city.houses.length).toBeGreaterThan(350);
    expect(city.lanes.filter(({ kind }) => !['path', 'footway', 'steps', 'track', 'pedestrian'].includes(LANE_KINDS[kind])).length).toBe(0);
  });

  it('is as high as the map says at places with a known height', () => {
    // Sherpa Culture Museum 3517 m, Tenzing Norgay Sherpa Heritage Center 3563 m, Sagarmatha Next 3775 m.
    for (const [x, y, metres] of [[231, -4, 3517], [269, 205, 3563], [302, -620, 3775]]) expect(Math.abs(high(x, y) + ground.zero - metres)).toBeLessThan(25);
  });

  it('is level where the stall stands and where one sits, and has no jumps', () => {
    for (let angle = 0; angle < 6.3; angle += 0.4) expect(high(NAMCHE.stall.x + Math.cos(angle) * 9, NAMCHE.stall.y + Math.sin(angle) * 9)).toBeCloseTo(0, 3);
    for (const { x, y } of [...NAMCHE.eateries, ...NAMCHE.spots]) expect(Math.abs(high(x + 1, y) - high(x - 1, y - 1))).toBeLessThan(0.3);
    for (let x = -400; x < 400; x += 7.3) for (let y = -300; y < 300; y += 9.1) expect(Math.abs(high(x, y) - high(x + 0.1, y))).toBeLessThan(0.35);
  });

  it('has no house where somebody sits, arrives or walks with a yak', () => {
    const { eateries, spots, landmarks, stall, animals } = NAMCHE, trail = animals.flatMap((animal) => animal.trail ?? []).map(([x, y]) => ({ x, y }));
    expect([...eateries, ...spots, ...landmarks, stall, ...trail, ...animals].filter(({ x, y }) => city.houses.some(({ map }) => contains(map, x, y)))).toEqual([]);
  });

  it('has a name for every place and a price for every food', () => {
    for (const { id, food } of NAMCHE.eateries) expect([en[`quarter.${id}`], FOODS[food]]).not.toContain(undefined);
    for (const { id } of [...NAMCHE.quarters, ...NAMCHE.landmarks]) expect(en[`quarter.${id}`]).toBeTruthy();
    for (const { id } of NAMCHE.spots) expect(en[`spot.${id}`]).toBeTruthy();
  });
});
