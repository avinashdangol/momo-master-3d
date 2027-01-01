import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { EventBus } from '../../src/core/EventBus.js';
import { GameEvent } from '../../src/core/events.js';
import { REST, RIDE_IDS, RIDES } from '../../src/data/rides.js';
import { Rest } from '../../src/progress/Rest.js';
import { SaveManager } from '../../src/save/SaveManager.js';
import { readMap } from '../../src/scenes/basantapur/Basantapur.js';
import { createObstacles } from '../../src/scenes/basantapur/district.js';
import { beforeBench, spots } from '../../src/scenes/basantapur/spots.js';
import { Obstacles, rectangle } from '../../src/world/Obstacles.js';
import { Rider } from '../../src/world/Rider.js';
import { contains } from '../../src/world/shapes.js';
import texts from '../../src/data/locales/en.json';

const map = readMap(JSON.parse(readFileSync(new URL('../../src/assets/basantapur.json', import.meta.url), 'utf8')));
const obstacles = createObstacles(map);
const go = (rider, seconds, wish, people) => { for (let t = 0; t < seconds; t += 1 / 60) rider.update(1 / 60, wish, people); };
const newRider = (id, walls = []) => {
  const rider = new Rider(new Obstacles(walls));
  rider.place(0, 0, 0, RIDES[id]);
  return rider;
};

describe.each(RIDE_IDS)('riding a %s', (id) => {
  it('reaches its top speed, rolls out and brakes quickly', () => {
    const rider = newRider(id);
    go(rider, 5, { gas: 1 });
    expect(rider.speed).toBeCloseTo(RIDES[id].top, 1);
    expect(rider.z).toBeGreaterThan(10);
    const before = rider.z;
    go(rider, 1.6, { gas: -1 });
    expect(rider.speed).toBeLessThanOrEqual(0);
    expect(rider.z - before).toBeLessThan(RIDES[id].top * 1.2);
  });

  it('steers only while it moves, and to the right side', () => {
    const rider = newRider(id);
    go(rider, 1, { right: 1 });
    expect(rider.turn).toBe(0);
    go(rider, 1.2, { gas: 1, right: 1 });
    // Looking along +z, the right hand is at -x.
    expect(rider.x).toBeLessThan(-0.3);
  });

  it('stops at a wall, also at a low frame rate', () => {
    const rider = newRider(id, [{ points: rectangle(0, 12, 40, 0.4), height: 3 }]);
    for (let i = 0; i < 60; i++) rider.update(0.1, { gas: 1 });
    expect(rider.z).toBeLessThan(11.5);
    expect(rider.speed).toBeLessThan(1.5);
  });

  it('slows down for people', () => {
    const rider = newRider(id), person = { x: 0.2, z: 22 };
    let speed = null;
    for (let i = 0; i < 1200 && rider.z < 21.3; i++) { rider.update(1 / 60, { gas: 1 }, [person]); speed = rider.speed; }
    expect(speed).toBeLessThan(1.2);
  });

  it('never gets into a building', () => {
    let value = 11;
    const random = () => ((value = (value * 16807) % 2147483647) - 1) / 2147483646;
    const rider = new Rider(obstacles), solid = map.buildings.filter(({ landmark }) => landmark?.kind !== 'temple');
    for (let run = 0; run < 6; run++) {
      rider.place(-5.6, 2.6, random() * 6.28, RIDES[id]);
      for (let i = 0; i < 400; i++) {
        if (i % 25 === 0) rider.wish = { gas: random() < 0.15 ? -1 : 1, right: random() * 2 - 1 };
        rider.update(0.05, rider.wish);
        if (i % 10 === 0) expect(solid.some(({ points }) => contains(points, rider.x, rider.z))).toBe(false);
      }
    }
  });
});

describe('places to relax', () => {
  it('have a name, and room in front of the bench', () => {
    for (const spot of spots) {
      expect(texts[`spot.${spot.id}`]).toBeTruthy();
      const [x, z] = beforeBench(spot), [fx, fz] = obstacles.free(x, z, 0.36);
      expect(Math.hypot(fx - x, fz - z), spot.id).toBeLessThan(0.05);
      expect(map.buildings.some(({ points }) => contains(points, spot.x, spot.z)), spot.id).toBe(false);
    }
  });

  it('can all be reached from the stall on a vehicle', () => {
    const key = (x, z) => `${x},${z}`, size = 1, seen = new Set([key(-6, 3)]), queue = [[-6, 3]];
    const open = (x, z) => Math.hypot(...obstacles.free(x, z, 0.6).map((value, i) => value - [x, z][i])) < 0.02;
    while (queue.length) {
      const [x, z] = queue.shift();
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const next = [x + dx * size, z + dz * size];
        if (seen.has(key(...next)) || !open(...next)) continue;
        seen.add(key(...next));
        queue.push(next);
      }
    }
    for (const spot of spots) {
      const near = [...seen].some((place) => { const [x, z] = place.split(',').map(Number); return Math.hypot(x - spot.x, z - spot.z) < 2.2; });
      expect(near, spot.id).toBe(true);
    }
  }, 30_000);
});

describe('a rest', () => {
  it('raises the tips of the next guests, once a day at every place', () => {
    const bus = new EventBus(), rest = new Rest(bus);
    expect(rest.tips).toBe(1);
    expect(rest.relax('tea')).toBe(true);
    expect(rest.relax('tea')).toBe(false);
    expect(rest.tips).toBe(REST.tips);
    for (let i = 0; i < REST.guests; i++) bus.emit(GameEvent.CUSTOMER_PAID, {});
    expect(rest.tips).toBe(1);
    rest.startDay();
    expect(rest.relax('tea')).toBe(true);
    for (let i = 0; i < 9; i++) rest.relax(`place ${i}`);
    expect(rest.guests).toBe(REST.most);
  });

  it('is saved, and so is the chosen vehicle', () => {
    const memory = new Map(), save = new SaveManager({ getItem: (key) => memory.get(key) ?? null, setItem: (key, value) => memory.set(key, value) });
    save.saveProgress({ money: 1, platesServed: 0, perfectPlates: 0, customersLost: 0, restedGuests: 5 });
    expect(save.loadProgress().restedGuests).toBe(5);
    expect(save.loadSettings().ride).toBe('bicycle');
    save.saveSettings({ ride: 'electric' });
    expect(save.loadSettings().ride).toBe('electric');
    save.saveSettings({ ride: 'rocket' });
    expect(save.loadSettings().ride).toBe('bicycle');
  });
});
