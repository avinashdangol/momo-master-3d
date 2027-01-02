import * as THREE from 'three';
import { seededRandom } from './textures.js';

// Lambert is much cheaper than Standard, and nobody inspects the street up close.
export const lit = (options) => new THREE.MeshLambertMaterial(options);

export function box(width, height, depth, material, x, y, z) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

export const flatBox = (width, depth, material, x, y, z) => {
  const mesh = box(width, 0.01, depth, material, x, y, z);
  mesh.castShadow = false;
  return mesh;
};

// Shared by all trees, so that they can be drawn together.
const BARK = lit({ color: 0x6a4630 }), LEAVES = [0x4e8a45, 0x5f9a4c, 0x3f7a3f].map((color) => lit({ color }));

export function createTree(x, z, height, seed) {
  const random = seededRandom(Math.round(seed * 10));
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, height * 0.6, 10), BARK);
  trunk.position.y = height * 0.3;
  group.add(trunk);
  for (let i = 0; i < 11; i++) {
    const angle = random() * Math.PI * 2, radius = random() * 0.85;
    const leaves = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5 + random() * 0.35, 1), LEAVES[i % 3]);
    leaves.position.set(Math.cos(angle) * radius, height * 0.62 + random() * height * 0.38, Math.sin(angle) * radius * 0.7);
    group.add(leaves);
  }
  group.position.set(x, 0, z);
  return group;
}

/** A flat outline far away, such as a row of hills. */
export function createRidge(points, z, material) {
  const mesh = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)))), material);
  mesh.position.z = z;
  return mesh;
}
