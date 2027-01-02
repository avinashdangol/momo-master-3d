import * as THREE from 'three';
import { lit } from './streetParts.js';
import { Builder } from './vehicles.js';

/** The animals of Chitwan, our own simple shapes. They look to +x, in metres. */
const v = (x, y, z) => new THREE.Vector3(x, y, z);

export function rhino() {
  const b = new Builder(), skin = 0x85817c, dark = 0x6f6b67;
  b.ball(0.62, skin, 0, 0.98, 0, [1.5, 0.86, 0.9]).ball(0.5, skin, 0.62, 1.02, 0, [1, 0.98, 0.95]).ball(0.5, skin, -0.62, 1, 0, [1, 1, 0.98]);
  b.ball(0.3, skin, 1.18, 0.86, 0, [1.35, 0.85, 0.78]).ball(0.19, dark, 1.52, 0.72, 0, [1.1, 0.85, 0.95]);
  b.add(new THREE.ConeGeometry(0.075, 0.3, 14).rotateZ(-0.2), 0x4d4843, 1.6, 0.95, 0);
  for (const z of [-0.17, 0.17]) b.ball(0.085, dark, 0.98, 1.17, z, [0.6, 1.2, 0.5]).ball(0.022, 0x1d1a18, 1.34, 0.93, z * 1.25);
  for (const x of [-0.68, 0.6]) for (const z of [-0.27, 0.27]) b.add(new THREE.CylinderGeometry(0.17, 0.15, 0.72, 16), skin, x, 0.36, z).add(new THREE.CylinderGeometry(0.165, 0.17, 0.08, 16), dark, x, 0.04, z);
  // Folds of the skin that look like plates.
  for (const [x, size] of [[0.33, 0.56], [-0.3, 0.56]]) b.add(new THREE.TorusGeometry(size, 0.035, 10, 30).rotateY(Math.PI / 2).scale(1, 0.95, 0.94), dark, x, 0.99, 0);
  return b.bar(v(-1.08, 1.2, 0), v(-1.17, 0.8, 0), 0.03, dark);
}

export function deer() {
  const b = new Builder(), coat = 0xb0703c, light = 0xe9d8bd;
  b.ball(0.24, coat, 0, 0.74, 0, [1.6, 0.9, 0.8]).bar(v(0.3, 0.8, 0), v(0.46, 1.12, 0), 0.075, coat).ball(0.1, coat, 0.52, 1.18, 0, [1.4, 0.85, 0.8]).ball(0.045, 0x3a2a20, 0.66, 1.16, 0);
  for (const z of [-0.08, 0.08]) b.ball(0.05, coat, 0.44, 1.27, z, [0.5, 1.3, 0.6]);
  for (const x of [-0.26, 0.24]) for (const z of [-0.09, 0.09]) b.bar(v(x, 0.62, z), v(x, 0.05, z), 0.032, coat);
  for (let i = 0; i < 14; i++) b.ball(0.018, light, -0.3 + (i % 7) * 0.09, 0.8 + (i > 6 ? 0.07 : 0), (i % 2 ? 1 : -1) * 0.19);
  return b.ball(0.06, light, -0.38, 0.78, 0);
}

/** An Asian elephant: small ears, a round back, and nobody riding it. */
function elephant() {
  const b = new Builder(), skin = 0x77736f, dark = 0x5f5b58, pink = 0xa88d84;
  b.ball(0.95, skin, 0, 1.75, 0, [1.35, 0.95, 0.88]).ball(0.72, skin, -0.75, 1.68, 0, [1, 1.02, 0.95]).ball(0.56, skin, 1.35, 2.15, 0, [0.95, 1.05, 0.9]).ball(0.3, skin, 1.3, 2.6, 0, [0.9, 0.6, 1.3]);
  for (const z of [-1, 1]) b.ball(0.42, dark, 1.12, 2.1, z * 0.56, [0.75, 1.1, 0.16]).ball(0.3, pink, 1.16, 2.02, z * 0.6, [0.7, 1, 0.12]).ball(0.035, 0x1d1a18, 1.76, 2.25, z * 0.33).bar(v(1.72, 1.85, z * 0.2), v(2.1, 1.66, z * 0.24), 0.045, 0xf1ead8);
  const trunk = [[1.72, 2.05, 0.22], [1.98, 1.65, 0.19], [2.05, 1.2, 0.155], [2.02, 0.75, 0.125], [2.12, 0.38, 0.1], [2.32, 0.24, 0.08]];
  trunk.slice(1).forEach(([x, y, r], i) => b.bar(v(trunk[i][0], trunk[i][1], 0), v(x, y, 0), (r + trunk[i][2]) / 2, skin).ball(r * 1.02, skin, x, y, 0));
  for (const x of [-0.85, 0.72]) for (const z of [-0.42, 0.42]) b.add(new THREE.CylinderGeometry(0.27, 0.24, 1.35, 16), skin, x, 0.68, z).add(new THREE.CylinderGeometry(0.26, 0.28, 0.1, 16), dark, x, 0.05, z);
  return b.bar(v(-1.42, 1.95, 0), v(-1.62, 1.05, 0), 0.04, dark).ball(0.08, 0x2d2926, -1.63, 0.98, 0, [0.7, 1.5, 0.7]);
}

/** The fish-eating crocodile of the Rapti, with its long thin snout. */
function gharial() {
  const b = new Builder(), skin = 0x6c6d4c, light = 0xb0a878;
  b.ball(0.3, skin, 0, 0.2, 0, [3.1, 0.62, 1]).ball(0.27, light, 0, 0.13, 0, [3, 0.5, 0.9]).ball(0.17, skin, 1.05, 0.24, 0, [1.4, 0.75, 1]).bar(v(1.2, 0.22, 0), v(1.95, 0.17, 0), 0.05, skin).ball(0.07, skin, 1.97, 0.18, 0);
  for (let i = 0; i < 6; i++) b.ball(0.2 - i * 0.03, skin, -0.95 - i * 0.24, 0.17 - i * 0.015, Math.sin(i * 0.7) * 0.12, [1.1, 0.75, 0.75]);
  for (let i = 0; i < 12; i++) b.add(new THREE.ConeGeometry(0.035, 0.08, 6), 0x555639, 0.75 - i * 0.24, 0.4 - Math.abs(4 - i) * 0.02, 0);
  for (const x of [-0.6, 0.62]) for (const z of [-1, 1]) b.bar(v(x, 0.16, z * 0.24), v(x + 0.14, 0.03, z * 0.5), 0.05, skin);
  for (const z of [-0.09, 0.09]) b.ball(0.035, 0xc9b24a, 1.1, 0.36, z);
  return b;
}

/** With a load on both sides, as they carry everything up to Namche. */
export function yak(load) {
  const b = new Builder(), coat = 0x2f2622, light = 0x4a3c34;
  b.ball(0.5, coat, 0, 0.95, 0, [1.55, 0.85, 0.85]).ball(0.4, coat, 0.48, 1.15, 0, [1, 0.95, 0.9]).ball(0.22, coat, 1.02, 0.95, 0, [1.3, 0.95, 0.9]).ball(0.13, 0x9b8a7c, 1.25, 0.86, 0, [0.9, 0.85, 1]);
  // Long hair hangs down at the sides.
  for (let i = 0; i < 11; i++) for (const z of [-1, 1]) b.add(new THREE.ConeGeometry(0.11, 0.62, 8).rotateX(Math.PI), i % 2 ? coat : light, -0.68 + i * 0.13, 0.62, z * 0.34);
  for (const x of [-0.5, 0.5]) for (const z of [-0.2, 0.2]) b.add(new THREE.CylinderGeometry(0.09, 0.075, 0.5, 12), coat, x, 0.25, z);
  for (const z of [-1, 1]) b.bar(v(1, 1.12, z * 0.14), v(1.02, 1.2, z * 0.36), 0.032, 0xd9ccb4).bar(v(1.02, 1.2, z * 0.36), v(1.08, 1.42, z * 0.4), 0.022, 0xd9ccb4).ball(0.022, 0x0f0c0b, 1.17, 1.03, z * 0.17).ball(0.03, load, 0.9, 1.1, z * 0.2);
  b.ball(0.16, light, -0.85, 0.75, 0, [0.7, 1.9, 0.7]);
  return b.box(0.62, 0.07, 0.95, 0xb5342b, 0, 1.4, 0).box(0.55, 0.42, 0.3, load, 0, 1.2, 0.52).box(0.55, 0.42, 0.3, load, 0, 1.2, -0.52).box(0.45, 0.24, 0.6, 0xd9b36a, 0, 1.54, 0);
}

const SHAPES = { rhino, deer, elephant, gharial, yak: () => yak(0xb5522b) }, geometries = {};
let material = null;
export function createAnimal(kind) {
  material ??= lit({ vertexColors: true });
  const mesh = new THREE.Mesh(geometries[kind] ??= SHAPES[kind]().build(), material);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
