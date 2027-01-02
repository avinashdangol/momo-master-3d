import * as THREE from 'three';
import { Joiner } from './Simplifier.js';

/** Corners of hats and bags closer together than this become one. */
const DETAIL = 0.011;
const cloth = new THREE.MeshLambertMaterial({ vertexColors: true });
/** Finished shapes that nobody wears at the moment, by kind of person. */
const wardrobe = new Map(), blueprints = new Map();

/**
 * One simple mesh for a whole person: the same body and movements with a fraction of the work.
 * The shape is put together once for each kind of person, and after that only dyed.
 * Returns the mesh and a function that puts it back.
 */
export function wearSimpleBody(person, material = cloth) {
  const { kind } = person;
  if (!wardrobe.has(kind)) wardrobe.set(kind, []);
  const free = wardrobe.get(kind);
  const shape = free.pop() ?? build(person);
  const dyes = Object.values(person.mat).map(({ color, userData }) => userData.dye ?? color), { color } = shape.geometry.attributes;
  shape.slots.forEach((slot, i) => {
    const dye = dyes[slot];
    color.setXYZ(i, shape.shade[i * 3] * dye.r * 1.15, shape.shade[i * 3 + 1] * dye.g * 1.15, shape.shade[i * 3 + 2] * dye.b * 1.15);
  });
  color.needsUpdate = true;
  const mesh = new THREE.SkinnedMesh(shape.geometry, material);
  mesh.castShadow = true;
  mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.85, 0), 1.2);
  return { mesh, giveBack: () => free.push(shape) };
}

function build(person) {
  let blueprint = blueprints.get(person.kind);
  if (!blueprint) {
    const materials = Object.values(person.mat);
    const joiner = new Joiner(DETAIL);
    for (const part of person.parts) if (!part.isInstancedMesh) joiner.add(part, person.skeleton.bones);
    const geometry = joiner.build();
    blueprint = { geometry, slots: joiner.materials.map((material) => materials.indexOf(material)), shade: geometry.attributes.color.array.slice() };
    blueprints.set(person.kind, blueprint);
  }
  return { ...blueprint, geometry: blueprint.geometry.clone() };
}
