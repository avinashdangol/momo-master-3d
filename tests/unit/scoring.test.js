import { describe, expect, it } from 'vitest';
import { evaluatePlate, steamQuality, steamTemperature } from '../../src/cooking/scoring.js';
import { RECIPES } from '../../src/data/recipes.js';

const recipe = RECIPES.veg_momo;
const plate = (changes) => evaluatePlate({ recipe, quality: 'perfect', acharAdded: true, mistakes: 0, ...changes });

describe('zone borders', () => {
  it.each([
    [8.99, 'undercooked'], [9, 'good'], [11.99, 'good'], [12, 'perfect'],
    [15.59, 'perfect'], [15.6, 'good'], [18.6, 'overcooked'], [24, 'burnt'],
  ])('%f seconds is %s', (seconds, expected) => {
    expect(steamQuality(seconds, 12)).toBe(expected);
  });
});

describe('payment', () => {
  it('a perfect plate earns three stars', () => {
    expect(plate()).toMatchObject({ food: 120, tip: 30, total: 150, stars: 3 });
  });
  it('mistakes reduce the tip but never below zero', () => {
    expect(plate({ mistakes: 1 })).toMatchObject({ tip: 20, stars: 2 });
    expect(plate({ mistakes: 9 })).toMatchObject({ tip: 0, total: 120 });
  });
  it('a burnt plate never costs money, even without achar', () => {
    expect(plate({ quality: 'burnt', acharAdded: false })).toMatchObject({ total: 0, stars: 0 });
  });
  it('undercooked and overcooked plates earn part of the price', () => {
    expect(plate({ quality: 'undercooked' }).total).toBe(60);
    expect(plate({ quality: 'overcooked' }).total).toBe(72);
  });
});

describe('temperature', () => {
  it.each([[0, 0], [9, 65], [12, 75], [15.6, 85], [18.6, 92], [24, 100], [60, 100]])('%f seconds is %i degrees', (seconds, degrees) => {
    expect(steamTemperature(seconds, 12)).toBeCloseTo(degrees);
  });
  it('is between 75 and 85 exactly when the result is perfect, and never falls', () => {
    let last = -1;
    for (let seconds = 0; seconds < 30; seconds += 0.07) {
      const degrees = steamTemperature(seconds, 12);
      expect(degrees >= 75 && degrees < 85).toBe(steamQuality(seconds, 12) === 'perfect');
      expect(degrees).toBeGreaterThanOrEqual(last);
      last = degrees;
    }
  });
});
