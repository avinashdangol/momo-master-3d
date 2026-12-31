import { expect, it } from 'vitest';
import { bodyShapes, JOINTS } from '../../src/scenes/people/bodyShapes.js';

it('every body shape is complete, and every point follows a joint', () => {
  const shapes = bodyShapes();
  for (const name of ['shirt', 'trousers', 'shoes', 'collar', 'skin', 'head', 'hairShort', 'hairLong', 'hairBun']) {
    const { position, skinWeight, skinIndex } = shapes[name].attributes;
    expect(position.count, name).toBeGreaterThan(100);
    expect(position.array.every(Number.isFinite), name).toBe(true);
    if (!skinWeight) continue;
    for (let i = 0; i < position.count; i++) {
      const total = [0, 1, 2, 3].reduce((sum, k) => sum + skinWeight.getComponent(i, k), 0);
      if (Math.abs(total - 1) > 0.001) throw new Error(`${name}: point ${i} has weight ${total}`);
      if (skinIndex.getX(i) >= JOINTS.length) throw new Error(`${name}: point ${i} follows an unknown joint`);
    }
  }
});
