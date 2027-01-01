// Sculpts the people and stores them in src/assets/people.bin.gz. Run it with: npm run sculpt
import { writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { reduceShape } from '../../src/scenes/people/Simplifier.js';
import { writeShapes } from '../../src/scenes/people/shapeFile.js';
import { sculptPeople } from './bodyShapes.js';

/** Corners closer together than this become one in the simple version. Heads are drawn larger than they are sculpted. */
const BODY = 0.027, HEAD = 0.0095, HAIR = 0.0155;

const { geometries, numbers } = sculptPeople();
const triangles = (geometry) => geometry.index.count / 3;
for (const [name, geometry] of Object.entries(geometries)) {
  const simple = (geometries[`simple_${name}`] = reduceShape(geometry, geometry.attributes.skinIndex ? (/skin|shoes/.test(name) ? BODY * 0.7 : BODY) : name.startsWith('hair') ? HAIR : HEAD));
  console.log(`${name}: ${triangles(geometry)} triangles, simple ${triangles(simple)}`);
}
const file = gzipSync(writeShapes(geometries, numbers), { level: 9 });
writeFileSync(new URL('../../src/assets/people.bin.gz', import.meta.url), file);
console.log(`Saved src/assets/people.bin.gz, ${Math.round(file.length / 1024)} kB`);
