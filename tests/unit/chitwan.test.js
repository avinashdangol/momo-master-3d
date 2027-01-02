import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { beforeAll, describe, expect, it } from 'vitest';
import { CHITWAN } from '../../src/data/chitwan.js';
import { FOODS } from '../../src/data/food.js';
import en from '../../src/data/locales/en.json';
import { AREA_KINDS, LANE_KINDS, readCity } from '../../src/world/cityFile.js';
import { contains, toLine } from '../../src/world/shapes.js';

let city, rivers;
beforeAll(() => {
  const bytes = gunzipSync(readFileSync(new URL('../../src/assets/chitwan.city.gz', import.meta.url)));
  city = readCity(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
  rivers = city.areas.filter((area) => AREA_KINDS[area.kind] === 'lake').map(({ map }) => map);
});
const wet = (x, y) => rivers.some((river) => contains(river, x, y));

describe('the map of Chitwan', () => {
  it('holds the houses and the rivers of the real Sauraha', () => {
    expect(city.houses.length).toBeGreaterThan(2500);
    expect(wet(-320, 300)).toBe(true);
    expect(wet(-206, 418)).toBe(false);
  });

  it('has everything that one can reach on dry land, without a house in its place', () => {
    const { eateries, landmarks, spots, boats, stall } = CHITWAN, places = [...eateries, ...landmarks, ...spots, ...boats, ...boats.map(({ to: [x, y] }) => ({ x, y })), stall];
    expect(places.filter(({ x, y }) => wet(x, y))).toEqual([]);
    expect(places.filter(({ x, y }) => city.houses.some(({ map }) => contains(map, x, y)))).toEqual([]);
  });

  it('lets canoes swim and large animals stand in the jungle, away from the trails', () => {
    for (const { x, y } of CHITWAN.monuments.filter(({ kind }) => kind === 'boat')) expect([x, y, wet(x, y)]).toEqual([x, y, true]);
    for (const { kind, x, y } of CHITWAN.animals.filter((animal) => animal.kind !== 'gharial')) {
      expect([kind, x, y, CHITWAN.jungle.some((piece) => contains(piece, x, y)), wet(x, y)]).toEqual([kind, x, y, true, false]);
      if (kind === 'deer') continue;
      const nearest = Math.min(...city.lanes.flatMap(({ map }) => map.slice(1).map((to, i) => toLine(x, y, ...map[i], ...to))));
      expect([kind, x, y, nearest > 3]).toEqual([kind, x, y, true]);
    }
  });

  it('has no road for cars in the jungle', () => {
    const roads = city.lanes.filter(({ kind, map }) => !['path', 'footway', 'steps'].includes(LANE_KINDS[kind]) && map.some(([x, y]) => CHITWAN.jungle.some((piece) => contains(piece, x, y))));
    expect(roads.length).toBe(0);
  });

  it('has a name for every place and a price for every food', () => {
    for (const { id, food } of CHITWAN.eateries) expect([en[`quarter.${id}`], FOODS[food]]).not.toContain(undefined);
    for (const { id } of [...CHITWAN.quarters, ...CHITWAN.landmarks, ...CHITWAN.boats]) expect(en[`quarter.${id}`]).toBeTruthy();
    for (const { id } of CHITWAN.spots) expect(en[`spot.${id}`]).toBeTruthy();
  });
});
