import { describe, expect, it } from 'vitest';
import en from '../../src/data/locales/en.json';
import { CITIES } from '../../src/data/shop.js';
import { LENGTH, SHOTS, shotAt } from '../../src/scenes/introShots.js';

describe('the intro', () => {
  it('shows each shot in turn, dark at every cut and clear in between', () => {
    expect(shotAt(0)).toMatchObject({ shot: SHOTS[0], share: 0, dark: 1 });
    let end = 0;
    for (const shot of SHOTS.slice(0, -1)) {
      expect(shotAt(end + shot.seconds / 2)).toMatchObject({ shot, dark: 0 });
      end += shot.seconds;
      expect(shotAt(end - 0.001).dark).toBeGreaterThan(0.9);
      expect(shotAt(end + 0.001).dark).toBeGreaterThan(0.9);
    }
  });

  it('ends bright, with the title, where the start screen begins', () => {
    for (const time of [LENGTH, LENGTH + 5]) expect(shotAt(time)).toMatchObject({ share: 1, title: true, dark: 0 });
    expect(SHOTS.at(-1).to).toBeNull();
    expect(LENGTH).toBeLessThan(10);
  });
});

it('every stall has a name, a description and words for the intro', () => {
  for (const id of ['street', 'basantapur', ...Object.keys(CITIES).slice(1)]) for (const key of [`place.${id}`, `place.${id}.text`, `intro.${id}`]) expect(en[key], key).toBeTruthy();
});
