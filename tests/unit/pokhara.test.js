import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { beforeAll, describe, expect, it } from 'vitest';
import { FOODS } from '../../src/data/food.js';
import en from '../../src/data/locales/en.json';
import { POKHARA } from '../../src/data/pokhara.js';
import { Home } from '../../src/progress/Home.js';
import { AREA_KINDS, readCity } from '../../src/world/cityFile.js';
import { Ground } from '../../src/world/Ground.js';
import { mapAround } from '../../src/world/mapPlaces.js';
import { Obstacles } from '../../src/world/Obstacles.js';
import { contains } from '../../src/world/shapes.js';

let city, lake, island;
const { toScene, toMap } = mapAround(POKHARA.stall);
beforeAll(() => {
  const bytes = gunzipSync(readFileSync(new URL('../../src/assets/pokhara.city.gz', import.meta.url)));
  city = readCity(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
  [lake, island] = ['lake', 'island'].map((kind) => city.areas.find((area) => AREA_KINDS[area.kind] === kind).map);
});
const inLake = (x, y) => contains(lake, x, y) && !contains(island, x, y);

describe('the map of Pokhara', () => {
  it('holds the houses, the lake and the island of the real town', () => {
    expect(city.houses.length).toBeGreaterThan(6000);
    expect(city.lanes.length).toBeGreaterThan(600);
    expect(inLake(-700, -100)).toBe(true);
    expect(contains(island, -445, 170)).toBe(true);
  });

  it('turns map places into places in the game and back', () => {
    for (const [x, y] of [[0, 0], [-1301, 883]]) toMap(...toScene(x, y)).forEach((value, i) => expect(value).toBeCloseTo([x, y][i], 6));
  });

  it('has everything that one can reach on dry land, and the boats on the water', () => {
    const { eateries, landmarks, spots, boats, stall, monuments } = POKHARA;
    for (const { x, y } of [...eateries, ...landmarks, ...spots, ...boats, stall]) expect([x, y, inLake(x, y)]).toEqual([x, y, false]);
    for (const { to } of boats) expect(inLake(...to)).toBe(false);
    for (const { x, y, kind } of monuments) expect([x, y, inLake(x, y)]).toEqual([x, y, kind === 'boat']);
    expect([...eateries, ...spots].filter(({ x, y }) => !contains(island, x, y) && city.houses.some(({ map }) => contains(map, x, y)))).toEqual([]);
  });

  it('has a name for every place and a price for every food', () => {
    for (const { id, food } of POKHARA.eateries) expect([en[`quarter.${id}`], FOODS[food]]).not.toContain(undefined);
    for (const { id } of [...POKHARA.quarters, ...POKHARA.landmarks, ...POKHARA.boats]) expect(en[`quarter.${id}`]).toBeTruthy();
    for (const { id } of POKHARA.spots) expect(en[`spot.${id}`]).toBeTruthy();
  });

  it('carries the pagoda on its hill, and the lake stays level', () => {
    const ground = new Ground(POKHARA.hills.map((hill) => { const [x, z] = toScene(hill.x, hill.y); return { ...hill, x, z }; }));
    expect(ground.height(...toScene(-1301, 883))).toBe(72);
    for (const [x, y] of lake) expect(ground.height(...toScene(x, y))).toBeLessThan(0.5);
  });
});

describe('the lake', () => {
  const square = [[0, 0], [100, 0], [100, 100], [0, 100]], middle = [[40, 40], [60, 40], [60, 60], [40, 60]];
  const obstacles = new Obstacles([]);
  obstacles.addWater(square, [middle]);

  it('keeps everybody on the shore', () => {
    const [x, z] = obstacles.free(1, 50, 0.34);
    expect(x).toBeLessThanOrEqual(-0.33);
    expect(z).toBeCloseTo(50);
    expect(obstacles.free(-3, 50, 0.34)).toEqual([-3, 50]);
  });

  it('keeps people on the island once they are there', () => {
    expect(obstacles.free(50, 50, 0.34)).toEqual([50, 50]);
    const [x] = obstacles.free(59.9, 50, 0.34);
    expect(x).toBeLessThanOrEqual(59.67);
  });
});

describe('homes', () => {
  it('are separate in every city, and older saved games keep theirs', () => {
    const home = new Home();
    home.load({ home: [1, 2, 3] });
    home.city = 'pokhara';
    expect(home.door).toBeNull();
    home.move(5, 6, 1);
    expect(home.progress).toEqual({ home: [1, 2, 3], homes: { pokhara: [5, 6, 1] } });
    const next = new Home();
    next.load(home.progress);
    expect(next.door).toEqual([1, 2, 3]);
    next.city = 'pokhara';
    expect(next.door).toEqual([5, 6, 1]);
  });
});
