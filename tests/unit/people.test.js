import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { CHARACTERS } from '../../src/data/characters.js';
import { JOINTS } from '../../src/scenes/people/joints.js';
import { readShapes } from '../../src/scenes/people/shapeFile.js';

it('every body shape is complete, and every point follows a joint', () => {
  const file = gunzipSync(readFileSync('src/assets/people.bin.gz'));
  const shapes = readShapes(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
  const worn = CHARACTERS.flatMap(({ top, hairStyle }) => [`top_${top}`, `trim_${top}`, `hair_${hairStyle}`]);
  for (const name of new Set([...worn, 'trousers', 'shoes', 'arms', 'skin', 'head', 'eye', 'upperLid', 'lowerLid', 'brow'])) {
    expect(shapes[`simple_${name}`].index.count, name).toBeLessThanOrEqual(shapes[name].index.count);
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
