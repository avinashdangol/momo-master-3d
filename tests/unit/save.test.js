import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS, SaveManager } from '../../src/save/SaveManager.js';

const KEY = 'momo-master-3d/progress';
const progress = { money: 450, platesServed: 5, perfectPlates: 2, customersLost: 1, day: 4, city: 'kathmandu', levels: { tables: 2, cook: 1 }, streak: 2, bestStreak: 6, goalsReached: 9, restedGuests: 3, souvenirs: ['flute'], home: [120.5, -80.25, 1.57] };
function memory(initial = {}) {
  const data = { ...initial };
  return { data, getItem: (key) => data[key] ?? null, setItem: (key, value) => { data[key] = value; } };
}

describe('progress', () => {
  it('comes back the same', () => {
    const storage = memory();
    expect(new SaveManager(storage).saveProgress(progress)).toBe(true);
    expect(new SaveManager(storage).loadProgress()).toEqual(progress);
  });

  it.each([
    ['nothing saved', null],
    ['damaged text', '{oops'],
    ['wrong shape', '[]'],
    ['newer version', JSON.stringify({ version: 99, data: progress })],
    ['negative money', JSON.stringify({ version: 1, data: { ...progress, money: -5 } })],
    ['text as money', JSON.stringify({ version: 1, data: { ...progress, money: '999' } })],
    ['missing field', JSON.stringify({ version: 1, data: { money: 5 } })],
  ])('ignores %s', (_, text) => {
    expect(new SaveManager(memory(text === null ? {} : { [KEY]: text })).loadProgress()).toBeNull();
  });

  it('survives storage that is missing or full', () => {
    expect(new SaveManager(null).loadProgress()).toBeNull();
    expect(new SaveManager(null).saveProgress(progress)).toBe(false);
    const full = { getItem: () => null, setItem: () => { throw new Error('QuotaExceededError'); } };
    expect(new SaveManager(full).saveProgress(progress)).toBe(false);
  });
});

it('replaces invalid sound settings with the defaults', () => {
  const save = new SaveManager(memory({ 'momo-master-3d/settings': '{"music":0.3,"street":7,"effects":0.2,"muted":"yes","fog":"maybe"}' }));
  expect(save.loadSettings()).toEqual({ street: DEFAULT_SETTINGS.street, effects: 0.2, meaning: true, landscape: true, muted: false, vibration: true, fog: true, reflections: true, place: 'street', ride: 'bicycle', who: 'Hari', dress: 'stall', extra: null });
});

it('leaves heavy effects off on phones until the player chooses', () => {
  expect(new SaveManager(memory()).loadSettings(false)).toMatchObject({ fog: false, reflections: false, vibration: true });
  const chosen = new SaveManager(memory({ 'momo-master-3d/settings': '{"fog":true}' }));
  expect(chosen.loadSettings(false)).toMatchObject({ fog: true, reflections: false });
});
