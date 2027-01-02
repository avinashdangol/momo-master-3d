import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { beforeAll, describe, expect, it } from 'vitest';
import { musicAt } from '../../src/data/music.js';
import { CITY_VEHICLES } from '../../src/data/street.js';
import { EATERIES, FOODS } from '../../src/data/food.js';
import { HILL, LANDMARKS, MONUMENTS } from '../../src/data/kathmandu.js';
import { Home } from '../../src/progress/Home.js';
import { CityFlow } from '../../src/street/CityFlow.js';
import { LANE_KINDS, LANES, readCity } from '../../src/world/cityFile.js';
import { Ground } from '../../src/world/Ground.js';
import { toMap, toScene } from '../../src/world/mapPlaces.js';

let city;
beforeAll(() => {
  const bytes = gunzipSync(readFileSync(new URL('../../src/assets/kathmandu.city.gz', import.meta.url)));
  city = readCity(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
});
const inside = (points, x, y) => points.reduce((odd, [ax, ay], i) => {
  const [bx, by] = points.at(i - 1);
  return (ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax ? !odd : odd;
}, false);

describe('the map of Kathmandu', () => {
  it('holds the houses, lanes and parks of the real city', () => {
    expect(city.houses.length).toBeGreaterThan(20000);
    expect(city.lanes.length).toBeGreaterThan(1200);
    expect(city.areas.length).toBeGreaterThan(40);
    for (const lane of city.lanes) expect(LANES[LANE_KINDS[lane.kind]]).toBeDefined();
  });

  it('turns map places into places in the game and back', () => {
    for (const [x, y] of [[0, 0], [508, 417], [-1637, -1178]]) toMap(...toScene(x, y)).forEach((value, i) => expect(value).toBeCloseTo([x, y][i], 6));
  });

  it('has nothing else standing where a food stall, a well-known building or a landmark is', () => {
    const blocked = [...EATERIES, ...LANDMARKS, ...MONUMENTS].filter(({ x, y }) => city.houses.some(({ map }) => inside(map, x, y)));
    expect(blocked).toEqual([]);
  });

  it('has food at known prices in many parts of the city', () => {
    for (const { food } of EATERIES) expect(FOODS[food].price).toBeGreaterThan(0);
    expect(new Set(EATERIES.map(({ food }) => food)).size).toBe(4);
    // Something to eat near Dharahara and near the hill.
    for (const [x, y] of [[508, 417], [HILL.x, HILL.y]]) expect(EATERIES.some((place) => Math.hypot(place.x - x, place.y - y) < 320)).toBe(true);
  });

  it('is flat except for the hill of Swayambhu', () => {
    const [hx, hz] = toScene(HILL.x, HILL.y), ground = new Ground([{ ...HILL, x: hx, z: hz }]);
    expect(ground.height(...toScene(0, 0))).toBe(0);
    expect(ground.height(...toScene(HILL.x, HILL.y))).toBeCloseTo(HILL.height, 1);
    expect(ground.height(...toScene(HILL.x + HILL.foot + 5, HILL.y))).toBe(0);
  });
});

describe('people and traffic in the city', () => {
  const nearestWay = (lanes) => (x, z, fits) => {
    let best = null;
    for (const line of lanes.filter(fits)) line.points.slice(1).forEach(([bx, bz], i) => {
      const [ax, az] = line.points[i], dx = bx - ax, dz = bz - az, share = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
      const from = [ax + dx * share, az + dz * share], far = Math.hypot(from[0] - x, from[1] - z);
      if (!best || far < best.far) best = { far, piece: { line, from } };
    });
    return best;
  };

  it('stay on lanes that are wide enough, near the player, and do not run into the player', () => {
    let seed = 5;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647, [px, pz] = toScene(503, 112);
    const near = city.lanes.filter(({ points }) => points.some(([x, z]) => Math.hypot(x - px, z - pz) < 260));
    const flow = new CityFlow({ lanes: near, nearestWay: nearestWay(near), ground: new Ground() }, CITY_VEHICLES, { most: 7, aside: (width) => width * 0.24, random });
    flow.follow(px, pz, 0);
    let most = 0;
    for (let i = 0; i < 1500; i++) {
      flow.update(0.05);
      most = Math.max(most, flow.items.length);
      for (const { x, z, line, variant, speed } of flow.items) {
        expect(Number.isFinite(x + z)).toBe(true);
        expect(Math.hypot(x - px, z - pz)).toBeLessThan(120);
        expect(LANES[LANE_KINDS[line.kind]][0]).toBeGreaterThanOrEqual(variant.least);
        expect(speed).toBeLessThanOrEqual(variant.speed + 0.01);
      }
    }
    expect(most).toBeGreaterThan(3);
    flow.follow(px + 1000, pz, 0);
    flow.update(0.05);
    expect(flow.items).toEqual([]);
  });
});

describe('music at the temples', () => {
  it('is louder the nearer the player is, and silent far away', () => {
    const far = musicAt(-1637, -1000).mani.volume, near = musicAt(-1637, -1100).mani.volume, there = musicAt(-1637, -1178).mani.volume;
    expect(far).toBeGreaterThan(0);
    expect(near).toBeGreaterThan(far);
    expect(there).toBe(1);
    expect(musicAt(-700, -600)).toEqual({});
    expect(musicAt(9, -40).newari.volume).toBe(1);
    expect(musicAt(9, -40).mani).toBeUndefined();
  });

  it('comes from the side on which the temple stands', () => {
    expect(musicAt(-20, -47, [1, 0]).newari.side).toBeGreaterThan(0.3);
    expect(musicAt(-20, -47, [-1, 0]).newari.side).toBeLessThan(-0.3);
  });
});

describe('the home', () => {
  it('can be chosen, moved and saved', () => {
    const home = new Home();
    expect(home.door).toBeNull();
    home.move(12, 30, 1);
    const other = new Home();
    other.load(home.progress);
    expect(other.door).toEqual([12, 30, 1]);
  });
});
