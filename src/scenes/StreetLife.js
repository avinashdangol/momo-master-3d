import * as THREE from 'three';
import { PASSERSBY, ROAD_LANES, STREET_EDGE, VEHICLES, WALKING_LANES } from '../data/street.js';
import { StreetFlow } from '../street/StreetFlow.js';
import { Passerby } from './people/passerby.js';
import { createVehicleGeometry } from './vehicles.js';

/** The street behind the stall, as it is in the first way to play. */
const STREET = { vehicles: VEHICLES, passersby: PASSERSBY, riding: ROAD_LANES, walking: WALKING_LANES };

/** Traffic on the road and people on the pavement behind the stall. */
export class StreetLife {
  /** `guests` are vehicles that only drive elsewhere, see CityFlow.js. */
  constructor({ vehicles, passersby, riding, walking, guests = [] } = STREET) {
    const walkers = passersby.map((person) => ({ ...person, length: 0.6 }));
    this.root = new THREE.Group();
    this.traffic = new StreetFlow(riding, vehicles, STREET_EDGE);
    this.walking = new StreetFlow(walking, walkers, STREET_EDGE);
    this.time = 0;

    // Two materials, because people with a skeleton and vehicles without one are drawn by different programs.
    const material = new THREE.MeshLambertMaterial({ vertexColors: true }), cloth = material.clone();
    this.walkers = walkers;
    this.vehicles = new Map([...vehicles, ...guests].map((variant) => {
      const mesh = new THREE.Mesh(createVehicleGeometry(variant), material);
      this.root.add(mesh);
      return [variant, mesh];
    }));
    this.people = new Map(walkers.map((variant) => {
      const passerby = new Passerby(variant, cloth);
      this.root.add(passerby.root);
      return [variant, passerby];
    }));

    // Soft dark patches on the ground are far cheaper than real shadows.
    this.shadows = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), shadowMaterial(), vehicles.length + guests.length + walkers.length);
    this.shadows.frustumCulled = false;
    this.root.add(this.shadows);
    this.matrix = new THREE.Matrix4();
    this.size = new THREE.Vector3();
    this.sight = new THREE.Frustum();
    this.bounds = new THREE.Sphere(new THREE.Vector3(), 1.3);
    this.update(0.001);
  }

  dispose() {
    this.root.removeFromParent();
    this.root.traverse(({ geometry }) => geometry?.dispose());
  }

  /** The push of air from vehicles passing the stall, from -1 to 1. */
  get wind() {
    return this.traffic.items.reduce((sum, { x, z, speed, direction, variant }) =>
      sum + (z < -11 ? 0 : 1) * direction * Math.min(1, speed / 6) * (variant.length / 4) * Math.exp(-((x / 1.6) ** 2)), 0);
  }

  /** Without a camera everybody moves. With one, only those whom it sees: nobody notices the legs of the others. */
  update(delta, camera = null) {
    if (delta <= 0) return;
    if (camera) this.sight.setFromProjectionMatrix(this.matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    this.time += delta;
    this.traffic.update(delta);
    this.walking.update(delta);
    let shadow = 0;
    const drop = ({ x, z, angle, y = 0 }, length, width) => {
      this.matrix.makeRotationY(angle - Math.PI / 2).scale(this.size.set(length, 1, width)).setPosition(x, y + 0.04, z);
      this.shadows.setMatrixAt(shadow++, this.matrix);
    };

    this.vehicles.forEach((mesh) => { mesh.visible = false; });
    for (const item of this.traffic.items) {
      const mesh = this.vehicles.get(item.variant);
      mesh.visible = true;
      mesh.position.set(item.x, (item.y ?? 0) + 0.02 + Math.sin(this.time * 17 + item.id) * 0.004, item.z);
      mesh.rotation.y = item.angle - Math.PI / 2;
      const narrow = item.variant.type === 'scooter' || item.variant.type === 'bicycle';
      drop(item, item.variant.length * 1.2, narrow ? 0.9 : 2.1);
    }

    this.people.forEach(({ root }) => { root.visible = false; });
    for (const item of this.walking.items) {
      const passerby = this.people.get(item.variant);
      this.bounds.center.set(item.x, (item.y ?? 0) + 0.9, item.z);
      if (camera && !this.sight.intersectsSphere(this.bounds)) continue;
      passerby.root.visible = true;
      passerby.root.position.set(item.x, item.y ?? 0, item.z);
      passerby.root.rotation.y = item.angle;
      passerby.update(delta, item.speed * delta);
      drop(item, 0.75, 0.6);
    }
    this.shadows.count = shadow;
    this.shadows.instanceMatrix.needsUpdate = true;
  }
}

function shadowMaterial() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const context = canvas.getContext('2d');
  const glow = context.createRadialGradient(32, 32, 4, 32, 32, 32);
  glow.addColorStop(0, 'rgba(30,12,8,0.62)');
  glow.addColorStop(0.55, 'rgba(30,12,8,0.4)');
  glow.addColorStop(1, 'rgba(30,12,8,0)');
  context.fillStyle = glow;
  context.fillRect(0, 0, 64, 64);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false });
}
