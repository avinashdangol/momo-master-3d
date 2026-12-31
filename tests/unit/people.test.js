import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { JOINTS } from '../../src/scenes/people/joints.js';
import { readShapes } from '../../src/scenes/people/shapeFile.js';

it('every body shape is complete, and every point follows a joint', () => {
  const file = readFileSync('src/assets/people.bin');
  const shapes = readShapes(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
  for (const name of ['shirt', 'trousers', 'shoes', 'collar', 'skin', 'head', 'hairShort', 'hairLong', 'hairBun', 'brow']) {
    const { position, skinWeight, skinIndex } = shapes[name].attributes;
    expect(position.count, name).toBeGreaterThan(100);
    expect(position.array.every(Number.isFinite), name).toBe(true);
    if (!skinWeight) continue;
    for (let i = 0; i < position.count; i++) {
      const total = [0, 1, 2, 3].reduce((sum, k) => sum + skinWeight.getComponent(i, k), 0);
      if (Math.abs(total - 1) > 0.0001) throw new Error(`${name}: point ${i} has weight ${total}`);
      if (skinIndex.getX(i) >= JOINTS.length) throw new Error(`${name}: point ${i} follows an unknown joint`);
    }
  }
});
