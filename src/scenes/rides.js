import * as THREE from 'three';
import { RIDES } from '../data/rides.js';
import { restWhileHidden } from './people/rest.js';
import { createVehicleGeometry } from './vehicles.js';

/** The owner's own vehicle. All face +z, like people. */
export function createRide(id) {
  const { parts, paint } = RIDES[id], root = new THREE.Group();
  const mesh = new THREE.Mesh(createVehicleGeometry({ type: parts, paint }), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.08 }));
  mesh.rotation.y = -Math.PI / 2;
  mesh.castShadow = mesh.receiveShadow = true;
  root.add(mesh);
  restWhileHidden(root);
  return root;
}

/** A helmet that goes over the cap. Safety first, also in a game. */
export function createHelmet() {
  const root = new THREE.Group(), shell = new THREE.Mesh(new THREE.SphereGeometry(0.128, 26, 18, 0, Math.PI * 2, 0, Math.PI * 0.62), new THREE.MeshStandardMaterial({ roughness: 0.28, side: THREE.DoubleSide }));
  const edge = new THREE.Mesh(new THREE.TorusGeometry(0.1195, 0.006, 8, 30).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2b2c30, roughness: 0.6 }));
  edge.position.y = -0.046;
  shell.castShadow = true;
  root.add(shell, edge);
  // Further back than the face, which stays visible.
  root.position.set(0, 0.052, -0.014);
  root.rotation.x = -0.3;
  root.scale.set(0.94, 1, 1.08);
  root.userData.shell = shell.material;
  return root;
}
