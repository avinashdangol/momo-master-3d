import { describe, expect, it } from 'vitest';
import { chatter, engine, rainfall, rumble } from '../../src/audio/streetBuffers.js';
import { PASSERSBY, ROAD_LANES, STREET_EDGE, VEHICLES, WALKING_LANES } from '../../src/data/street.js';
import { StreetFlow } from '../../src/street/StreetFlow.js';

/** Repeatable, so a failure can be looked into. */
function seeded(seed) {
  let value = seed;
  return () => ((value = (value * 16807) % 2147483647) - 1) / 2147483646;
}

describe.each([
  ['vehicles', ROAD_LANES, VEHICLES],
  ['passers-by', WALKING_LANES, PASSERSBY.map((person) => ({ ...person, length: 0.6 }))],
])('%s', (_, lanes, variants) => {
  it.each([0.016, 0.8])('never overlap, turn back or appear twice, with steps of %s s', (step) => {
    for (let seed = 1; seed < 9; seed++) {
      const flow = new StreetFlow(lanes, variants, STREET_EDGE, seeded(seed * 977));
      expect(flow.items.length).toBeGreaterThan(0);
      let passed = 0;
      const problems = []; // Collected, because checking each frame with expect is slow.
      for (let time = 0; time < 120; time += step) {
        const before = new Map(flow.items.map((item) => [item.id, item.travelled]));
        flow.update(step);
        const now = flow.items;
        if (new Set(now.map(({ variant }) => variant)).size !== now.length) problems.push(`twice at ${time}`);
        for (const { items } of flow.lanes) {
          items.forEach((item, i) => {
            if (item.travelled < (before.get(item.id) ?? 0)) problems.push(`backwards at ${time}`);
            if (i && items[i - 1].travelled - item.travelled <= (items[i - 1].variant.length + item.variant.length) / 2) problems.push(`overlap at ${time}`);
          });
        }
        passed += [...before.keys()].filter((id) => !now.some((item) => item.id === id)).length;
      }
      expect(problems).toEqual([]);
      expect(passed).toBeGreaterThan(4);
    }
  });

  it('stand still while the game is paused', () => {
    const flow = new StreetFlow(lanes, variants, STREET_EDGE, seeded(5));
    const before = flow.items.map(({ x }) => x);
    flow.update(0);
    expect(flow.items.map(({ x }) => x)).toEqual(before);
  });
});

it('keeps traffic on the left side of the road, as in Nepal', () => {
  const [near, far] = ROAD_LANES;
  expect(near.z).toBeGreaterThan(far.z);
  expect([near.direction, far.direction]).toEqual([-1, 1]);
});

describe('street sounds', () => {
  it.each([
    ['rumble', rumble], ['chatter', chatter], ['rainfall', rainfall],
    ...['scooter', 'car', 'bus', 'electric'].map((name) => [name, (random) => engine(name, random)]),
  ])('%s is loud enough, never too loud, and repeats without a click', (_, make) => {
    const samples = make(seeded(42));
    let peak = 0, sum = 0, jump = 0;
    samples.forEach((value, i) => {
      peak = Math.max(peak, Math.abs(value));
      sum += value * value;
      if (i) jump = Math.max(jump, Math.abs(value - samples[i - 1]));
    });
    expect(peak).toBeLessThanOrEqual(1);
    expect(Math.sqrt(sum / samples.length)).toBeGreaterThan(0.05);
    expect(Math.abs(samples[0] - samples.at(-1))).toBeLessThanOrEqual(jump * 1.05);
  });
});

it('nothing drives on a closed street, until it opens again', () => {
  const flow = new StreetFlow(ROAD_LANES, VEHICLES, STREET_EDGE, seeded(5));
  flow.close(true);
  for (let i = 0; i < 200; i++) flow.update(0.2);
  expect(flow.items).toEqual([]);
  flow.close(false);
  for (let i = 0; i < 200; i++) flow.update(0.2);
  expect(flow.items.length).toBeGreaterThan(0);
});
