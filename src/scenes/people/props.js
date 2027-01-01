import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/** Small things people hold. Shapes are shared, and hang in the palm of a hand that points down. */
function dyed(geometry, color) {
  const plain = geometry.index ? geometry.toNonIndexed() : geometry;
  const { r, g, b } = new THREE.Color(color), count = plain.attributes.position.count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) colors.set([r, g, b], i * 3);
  plain.deleteAttribute('uv');
  return plain.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}
const join = (...parts) => mergeGeometries(parts);

export const PROPS = {
  // A folded momo between the fingertips.
  momo: dyed(new THREE.SphereGeometry(0.021, 16, 12).scale(1, 0.85, 1).translate(-0.05, -0.15, 0.036), 0xf6ecd8),
  // A steel tumbler of water, as used all over Nepal.
  glass: join(
    dyed(new THREE.CylinderGeometry(0.031, 0.026, 0.1, 22, 1, true).rotateX(Math.PI / 2).translate(-0.042, -0.1, 0.02), 0xc9d0d4),
    dyed(new THREE.CircleGeometry(0.026, 22).rotateY(Math.PI).translate(-0.042, -0.1, -0.03), 0xb4bcc2),
    dyed(new THREE.CircleGeometry(0.029, 22).translate(-0.042, -0.1, 0.05), 0x8fc3d6),
  ),
  phone: join(
    dyed(new THREE.BoxGeometry(0.009, 0.145, 0.072).translate(-0.03, -0.105, 0.004), 0x1d2126),
    dyed(new THREE.BoxGeometry(0.001, 0.13, 0.063).translate(-0.0352, -0.105, 0.004), 0xa9d4e8),
  ),
  note: dyed(new THREE.BoxGeometry(0.0015, 0.1, 0.055).translate(-0.03, -0.185, 0.03), 0x7fae8a),
};
const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, side: THREE.DoubleSide });

export function createProp(name, arms) {
  const mesh = new THREE.Mesh(PROPS[name], material);
  arms[1].hand.add(mesh);
  return mesh;
}
/** The same glass, standing upright on a table. */
export function createGlass(parent) {
  const stand = new THREE.Group(), glass = new THREE.Mesh(PROPS.glass, material);
  glass.rotation.x = -Math.PI / 2;
  glass.position.set(0.042, 0, 0.1).applyEuler(glass.rotation).add(new THREE.Vector3(0, -0.02, 0));
  stand.add(glass);
  parent.add(stand);
  return stand;
}
