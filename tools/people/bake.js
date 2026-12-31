// Sculpts the customers and stores them in src/assets/people.bin. Run it with: npm run sculpt
import { writeFileSync } from 'node:fs';
import { writeShapes } from '../../src/scenes/people/shapeFile.js';
import { sculptPeople } from './bodyShapes.js';

const { eyeZ, browZ, ...geometries } = sculptPeople();
const file = writeShapes(geometries, { eyeZ, browZ });
writeFileSync(new URL('../../src/assets/people.bin', import.meta.url), file);
for (const [name, geometry] of Object.entries(geometries)) console.log(`${name}: ${geometry.index.count / 3} triangles`);
console.log(`Saved src/assets/people.bin, ${Math.round(file.length / 1024)} kB`);
