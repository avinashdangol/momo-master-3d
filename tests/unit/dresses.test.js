import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { CHARACTERS, dressUp } from '../../src/data/characters.js';
import { DRESSES, DRESS_IDS, wear } from '../../src/data/dresses.js';
import { OWNER_NAMES, cleanOwner, createOwner } from '../../src/data/owner.js';
import en from '../../src/data/locales/en.json';
import { readShapes } from '../../src/scenes/people/shapeFile.js';

const shapes = vi.hoisted(() => ({ all: null }));
vi.mock('../../src/scenes/people/bodyShapes.js', () => ({ bodyShapes: () => shapes.all }));
let Person;
beforeAll(async () => {
  const file = gunzipSync(readFileSync(new URL('../../src/assets/people.bin.gz', import.meta.url)));
  shapes.all = readShapes(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength));
  ({ Person } = await import('../../src/scenes/Person.js'));
});

describe('traditional dress', () => {
  it('covers the communities the project owner asked for, for women and men', () => {
    expect(DRESS_IDS).toEqual(expect.arrayContaining(['newar', 'magar', 'gurung', 'tharu', 'bahun', 'chhetri', 'tamang', 'limbu']));
    for (const id of DRESS_IDS) expect(en[`dress.${id}`], id).toBeTruthy();
  });

  it('keeps the person and changes only the clothes', () => {
    const look = dressUp(CHARACTERS[1]), dressed = wear(look, 'newar');
    expect(dressed).toMatchObject({ skin: look.skin, hairStyle: look.hairStyle, build: look.build, costume: { id: 'newar', legs: 'none' } });
    expect(wear(look, 'unknown')).toBe(look);
  });

  it('can be sewn for every build, without holes in the numbers, and follows the joints', () => {
    for (const { id } of DRESSES) {
      for (const who of ['Prakash', 'Sujal', 'Kabita', 'Mina']) {
        const person = new Person({ type: { accessory: 'topi' }, look: wear(dressUp(CHARACTERS.find(({ name }) => name === who)), id) });
        person.root.traverse((part) => {
          if (!part.isMesh) return;
          const { position, skinWeight } = part.geometry.attributes;
          expect([...position.array].every(Number.isFinite), `${id} ${who}`).toBe(true);
          if (!part.isSkinnedMesh) return;
          for (let i = 0; i < skinWeight.count; i += 7) expect(skinWeight.getX(i) + skinWeight.getY(i) + skinWeight.getZ(i) + skinWeight.getW(i)).toBeCloseTo(1, 2);
        });
        person.pose({ time: 1, sit: 1 });
        person.setSimple(true);
        expect(person.plain.mesh).toBeInstanceOf(THREE.SkinnedMesh);
        person.dispose();
      }
    }
  }, 60_000);
});

describe('the player', () => {
  it('falls back to the stall clothes for anything unknown', () => {
    expect(cleanOwner({ who: 'Nobody', dress: 'crown' })).toEqual({ who: OWNER_NAMES[0], dress: 'stall', extra: null });
    expect(createOwner({}).type.accessory).toBe('topi');
    expect(createOwner({ who: 'Anisha', dress: 'gurung' })).toMatchObject({ type: { accessory: null }, look: { costume: { id: 'gurung' } } });
    expect(createOwner({ extra: 'scarf' }).look.costume).toMatchObject({ id: 'stall+scarf', pieces: [['stole', 0xf0e6d0, { pattern: 'dhaka' }]] });
    expect(createOwner({ dress: 'newar', extra: 'topi' }).look.costume.hat[2]).toBe('dhaka');
  });
});
