import * as THREE from 'three';
import { Simplifier } from './Simplifier.js';

/** Corners closer together than this become one. */
const DETAIL = 0.011;
const cloth = new THREE.MeshLambertMaterial({ vertexColors: true });
/** Finished shapes that nobody wears at the moment, by kind of person. */
const wardrobe = new Map();

/**
 * One simple mesh for a whole person: the same body and movements with a fraction of the work.
 * The shape is calculated once for each kind of person, and after that only dyed.
 * Returns the mesh and a function that puts it back.
 */
export function wearSimpleBody(person, kind) {
  if (!wardrobe.has(kind)) wardrobe.set(kind, []);
  const free = wardrobe.get(kind);
  const shape = free.pop() ?? build(person, kind);
  const names = Object.keys(person.mat), { color } = shape.geometry.attributes;
  const dyes = names.map((name) => person.mat[name].color);
  shape.slots.forEach((slot, i) => {
    const dye = dyes[slot];
    color.setXYZ(i, shape.shade[i * 3] * dye.r * 1.15, shape.shade[i * 3 + 1] * dye.g * 1.15, shape.shade[i * 3 + 2] * dye.b * 1.15);
  });
  color.needsUpdate = true;
  const mesh = new THREE.SkinnedMesh(shape.geometry, cloth);
  mesh.castShadow = true;
  mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.85, 0), 1.2);
  return { mesh, giveBack: () => free.push(shape) };
}

const blueprints = new Map();
const partsOf = (person) => person.parts.filter((part) => !part.isInstancedMesh && part !== person.openMouth);

/** Reduces the shared parts one at a time, so that the picture keeps moving meanwhile. The person must stand as it was made. */
export async function prepareSimpleBodies(person, nextFrame) {
  person.root.updateMatrixWorld(true);
  for (const part of partsOf(person)) {
    await nextFrame();
    new Simplifier(DETAIL, false).add(part, person.skeleton.bones);
  }
}

function build(person, kind) {
  let blueprint = blueprints.get(kind);
  if (!blueprint) {
    const names = Object.values(person.mat);
    const simplifier = new Simplifier(DETAIL, false);
    for (const part of partsOf(person)) simplifier.add(part, person.skeleton.bones);
    const geometry = simplifier.build();
    blueprint = { geometry, slots: simplifier.materials.map((material) => names.indexOf(material)), shade: geometry.attributes.color.array.slice() };
    blueprints.set(kind, blueprint);
  }
  return { ...blueprint, geometry: blueprint.geometry.clone() };
}
