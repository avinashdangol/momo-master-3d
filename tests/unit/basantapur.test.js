import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LANDMARKS, STALL_PLACE } from '../../src/data/basantapur.js';
import { PATHS, QUEUE, SEATS } from '../../src/scenes/places.js';
import { readMap } from '../../src/scenes/basantapur/Basantapur.js';
import { toScene } from '../../src/world/mapPlaces.js';
import { createObstacles, routes } from '../../src/scenes/basantapur/district.js';
import { PACE, Walker } from '../../src/world/Walker.js';
import { Obstacles, rectangle } from '../../src/world/Obstacles.js';
import { area, contains, facingOut, wrap } from '../../src/world/shapes.js';

const data = JSON.parse(readFileSync(new URL('../../src/assets/basantapur.json', import.meta.url), 'utf8'));
const map = readMap(data), obstacles = createObstacles(map);
/** How far somebody has to step aside from a place. Ways may lead out of the area that can be explored. */
const moved = (x, z) => {
  const { limits } = obstacles;
  obstacles.limits = null;
  const [fx, fz] = obstacles.free(x, z, 0.3);
  obstacles.limits = limits;
  return Math.hypot(fx - x, fz - z);
};

describe('map of Basantapur', () => {
  it('names its source and licence', () => {
    expect(data.source).toMatch(/OpenStreetMap contributors.*Open Database Licence/);
  });

  it('has every landmark that the game knows', () => {
    const known = new Set(data.buildings.map(({ id }) => id));
    expect(Object.keys(LANDMARKS).filter((id) => !known.has(Number(id)))).toEqual([]);
  });

  it('puts the stall in the middle, looking to the palace', () => {
    expect(toScene(STALL_PLACE.x, STALL_PLACE.y).map(Math.round)).toEqual([0, 0]);
    const [, z] = toScene(20, 45);
    expect(z).toBeLessThan(-15);
  });
});

const angle = (STALL_PLACE.turn * Math.PI) / 180;

describe('the stall on the square', () => {
  it('has room for everybody who comes to it', () => {
    const places = [...Object.values(PATHS).flat(2), ...QUEUE].filter(({ x }) => Math.abs(x) < 9);
    const buildings = new Obstacles(map.buildings.map(({ points }) => ({ points, height: 9 })));
    for (const { x, z } of places) expect(buildings.free(x, z, 0.4), `${x}, ${z}`).toEqual([x, z]);
  });

  it('does not stand in a building, with its owner and its guests', () => {
    for (const [x, z] of [[0, 0], [0, 8], [-6, -4], [6, -4], ...SEATS.map((seat) => [seat.x, seat.z])]) {
      expect(map.buildings.some(({ points }) => contains(points, x, z))).toBe(false);
    }
  });
});

it.each(Object.entries(routes))('ways for %s never lead through a building', (_, lanes) => {
  for (const { points } of lanes) {
    for (let i = 1; i < points.length; i++) {
      for (let share = 0; share <= 1; share += 0.02) {
        const [x, z] = [0, 1].map((axis) => points[i - 1][axis] + (points[i][axis] - points[i - 1][axis]) * share);
        if (moved(x, z) > 0.05) {
          const back = [x * Math.cos(angle) - z * Math.sin(angle) + STALL_PLACE.x, x * Math.sin(angle) + z * Math.cos(angle) + STALL_PLACE.y].map(Math.round);
          expect.soft(moved(x, z), `near ${back} on the map`).toBeLessThan(0.05);
        }
      }
    }
  }
});

describe('walking', () => {
  const walk = (walker, seconds, wish) => { for (let t = 0; t < seconds; t += 1 / 60) walker.update(1 / 60, wish); };

  it('goes ahead in the direction of the view, and faster when running', () => {
    const walker = new Walker(new Obstacles([]));
    walk(walker, 2, { ahead: 1, view: 0 });
    expect(walker.z).toBeGreaterThan(3);
    expect(Math.abs(walker.x)).toBeLessThan(0.01);
    expect(walker.speed).toBeCloseTo(PACE.walk, 1);
    walk(walker, 1, { ahead: 1, run: true, view: 0 });
    expect(walker.speed).toBeCloseTo(PACE.run, 1);
    walk(walker, 1, {});
    expect(walker.speed).toBeLessThan(0.05);
  });

  it('goes to the right hand of the view', () => {
    const walker = new Walker(new Obstacles([]));
    // Looking along -z, as at the start of the game, the right hand is at +x.
    walk(walker, 1, { right: 1, view: Math.PI });
    expect(walker.x).toBeGreaterThan(1);
  });

  it('stops at walls, slides along them and never gets through, even at a low frame rate', () => {
    const walker = new Walker(new Obstacles([{ points: rectangle(0, 3, 40, 0.4), height: 3 }]));
    for (let i = 0; i < 40; i++) walker.update(0.1, { ahead: 1, right: 0.5, run: true, view: 0 });
    expect(walker.z).toBeLessThan(2.5);
    expect(Math.abs(walker.x)).toBeGreaterThan(3);
  });

  it('never enters a building and never leaves the map, wherever one runs', () => {
    let value = 7;
    const random = () => ((value = (value * 16807) % 2147483647) - 1) / 2147483646;
    const walker = new Walker(obstacles), solid = map.buildings.filter(({ landmark }) => landmark?.kind !== 'temple');
    for (let run = 0; run < 12; run++) {
      walker.place(-3.9, 2.2, 0);
      for (let i = 0; i < 400; i++) {
        if (i % 40 === 0) walker.wish = { ahead: 1, right: random() - 0.5, run: true, view: random() * 6.28 };
        walker.update(0.05, walker.wish);
        if (i % 10 === 0) expect(solid.some(({ points }) => contains(points, walker.x, walker.z))).toBe(false);
      }
      expect(Math.hypot(walker.x, walker.z)).toBeLessThan(260);
    }
  });
});

it('measures outlines', () => {
  const house = rectangle(4, -2, 10, 6, 0.4);
  expect(Math.abs(area(house))).toBeCloseTo(60);
  expect(area(facingOut(house))).toBeLessThan(0);
  const around = wrap(house);
  expect([around.long, around.short, around.filled, around.x, around.z].map((n) => Math.round(n * 100) / 100)).toEqual([10, 6, 1, 4, -2]);
});
