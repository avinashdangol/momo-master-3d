import * as THREE from 'three';
import { COLOR } from './palette.js';
import { mergeStatic } from './mergeStatic.js';

const lit = (color, options) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...options });

/** Small models of the drinks and side dishes, by id. They stand on y = 0. */
export function createExtraDishes() {
  const steel = lit(COLOR.steel, { metalness: 0.75, roughness: 0.3 }), cream = lit(COLOR.cream, { roughness: 0.45 });
  const glass = lit(0xdfeef0, { transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false });
  const build = (...parts) => {
    const group = new THREE.Group();
    for (const [geometry, material, x = 0, y = 0, z = 0, rotation = [0, 0, 0]] of parts) {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      mesh.rotation.set(...rotation);
      mesh.castShadow = mesh.receiveShadow = material !== glass;
      group.add(mesh);
    }
    return mergeStatic(group);
  };
  const tube = (top, bottom, height) => new THREE.CylinderGeometry(top, bottom, height, 24);
  const saucer = [tube(0.17, 0.12, 0.025), cream, 0, 0.0125];
  const flat = [Math.PI / 2, 0, 0];
  const rice = lit(0xc98a45), syrup = lit(0xf08a1c, { roughness: 0.25 }), potato = lit(0xe2ad3a), leaf = lit(COLOR.green);
  return {
    tea: build([tube(0.082, 0.064, 0.17), glass, 0, 0.085], [tube(0.074, 0.058, 0.13), lit(0xb87440), 0, 0.07]),
    // A cup on a saucer, with milk foam, a dusting of cocoa and a handle.
    coffee: build(saucer, [tube(0.1, 0.066, 0.13), cream, 0, 0.088], [tube(0.09, 0.09, 0.012), lit(0xe9cfa6), 0, 0.151],
      [tube(0.045, 0.045, 0.008), lit(0x6b3a1e), 0, 0.157], [new THREE.TorusGeometry(0.036, 0.011, 8, 20), cream, 0.108, 0.094, 0]),
    soda: build(
      [tube(0.08, 0.066, 0.25), glass, 0, 0.125], [tube(0.072, 0.06, 0.19), lit(0xe6e58a), 0, 0.1],
      [tube(0.055, 0.055, 0.014), lit(0xf2d43a), 0.07, 0.25, 0, [0, 0, Math.PI / 2]], [tube(0.007, 0.007, 0.3), lit(COLOR.red), -0.02, 0.2, 0, [0, 0, 0.2]]),
    lassi: build([tube(0.088, 0.068, 0.22), steel, 0, 0.11], [tube(0.08, 0.08, 0.02), lit(0xfff6e2), 0, 0.216], [new THREE.SphereGeometry(0.016, 8, 6), leaf, 0.02, 0.23, 0.02]),
    sel_roti: build(saucer, [new THREE.TorusGeometry(0.1, 0.026, 10, 28), rice, 0, 0.05, 0, flat], [new THREE.TorusGeometry(0.095, 0.026, 10, 28), rice, 0.02, 0.095, 0.01, [flat[0] + 0.12, 0, 0]]),
    potatoes: build([tube(0.16, 0.1, 0.09), steel, 0, 0.045],
      ...Array.from({ length: 11 }, (_, i) => [new THREE.BoxGeometry(0.055, 0.05, 0.05), i % 5 ? potato : leaf, Math.cos(i * 2.4) * 0.034 * Math.sqrt(i), 0.115 - i * 0.002, Math.sin(i * 2.4) * 0.034 * Math.sqrt(i), [i, i * 2, 0]])),
    jeri: build(saucer, ...[0.034, 0.069, 0.104].map((radius) => [new THREE.TorusGeometry(radius, 0.017, 8, 24), syrup, 0, 0.042, 0, flat]),
      [new THREE.TorusGeometry(0.06, 0.017, 8, 24), syrup, 0.01, 0.074, 0.01, [flat[0] + 0.1, 0, 0]]),
  };
}
