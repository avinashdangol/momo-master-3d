import * as THREE from 'three';
import { CUSTOMER_LOOKS } from '../../data/customers.js';
import { Person } from '../Person.js';
import { Simplifier } from './Simplifier.js';

/** Corners closer together than this become one. Nobody sees the difference from across the road. */
const DETAIL = 0.017;

/**
 * Somebody who walks past in the distance: the same body and walk as a customer, but joined
 * into a single simplified mesh, so that a busy pavement stays cheap to draw.
 */
export class Passerby {
  constructor(variant, material) {
    const look = {
      skin: CUSTOMER_LOOKS.skin[variant.skin], hair: CUSTOMER_LOOKS.hair[variant.hair],
      shirt: CUSTOMER_LOOKS.shirt[variant.shirt], hairStyle: variant.hairStyle,
    };
    this.person = new Person({ type: { accessory: variant.accessory }, look });
    this.root = this.person.root;
    this.root.updateMatrixWorld(true);
    const { skeleton } = this.person;
    const parts = [];
    this.root.traverse((object) => {
      if (object.isMesh && !object.isInstancedMesh && object !== this.person.openMouth) parts.push(object);
    });
    const simplifier = new Simplifier(DETAIL);
    for (const part of parts) simplifier.add(part, skeleton.bones);
    // The originals are only a model for the simple version.
    parts.forEach((part) => part.removeFromParent());
    this.mesh = new THREE.SkinnedMesh(simplifier.build(), material);
    this.mesh.bind(skeleton, new THREE.Matrix4());
    this.mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.85, 0), 1.2);
    this.root.add(this.mesh);
    this.time = variant.speed * 7;
    this.stride = 0;
  }

  update(delta, distance) {
    this.time += delta;
    this.stride += distance * 4.6;
    this.person.pose({ time: this.time, walk: 1, stride: this.stride });
  }
}
