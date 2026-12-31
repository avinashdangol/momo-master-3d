import * as THREE from 'three';
import { CUSTOMER_LOOKS } from '../../data/customers.js';
import { Person } from '../Person.js';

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
    this.mesh.frustumCulled = false;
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

/** Joins meshes and merges neighbouring corners, separately for every mesh so that colours stay crisp. */
class Simplifier {
  positions = []; normals = []; colors = []; joints = []; weights = []; index = [];

  constructor(size) {
    this.size = size;
  }

  add(mesh, bones) {
    const { position, normal, color, skinIndex, skinWeight } = mesh.geometry.attributes;
    const place = mesh.isSkinnedMesh ? new THREE.Matrix4() : mesh.matrixWorld;
    const turn = new THREE.Matrix3().getNormalMatrix(place);
    let bone = 0;
    if (!mesh.isSkinnedMesh) {
      let owner = mesh.parent;
      while (!owner.isBone) owner = owner.parent;
      bone = bones.indexOf(owner);
    }
    const cells = new Map(), target = [];
    const point = new THREE.Vector3(), direction = new THREE.Vector3(), tint = new THREE.Color();
    for (let i = 0; i < position.count; i++) {
      point.fromBufferAttribute(position, i).applyMatrix4(place);
      direction.fromBufferAttribute(normal, i).applyMatrix3(turn).normalize();
      if (color) tint.fromBufferAttribute(color, i).multiply(mesh.material.color);
      else tint.copy(mesh.material.color);
      const key = `${Math.round(point.x / this.size)},${Math.round(point.y / this.size)},${Math.round(point.z / this.size)}`;
      let cell = cells.get(key);
      if (!cell) {
        cell = { count: 0, at: this.positions.length / 3, sum: new THREE.Vector3(), normal: new THREE.Vector3(), color: [0, 0, 0] };
        cells.set(key, cell);
        this.positions.push(0, 0, 0);
        // The first corner decides which joints move the merged one.
        for (let j = 0; j < 4; j++) {
          this.joints.push(skinIndex && mesh.isSkinnedMesh ? skinIndex.getComponent(i, j) : j ? 0 : bone);
          this.weights.push(skinWeight && mesh.isSkinnedMesh ? skinWeight.getComponent(i, j) : j ? 0 : 1);
        }
      }
      cell.count += 1;
      cell.sum.add(point);
      cell.normal.add(direction);
      cell.color[0] += tint.r; cell.color[1] += tint.g; cell.color[2] += tint.b;
      target.push(cell.at);
    }
    for (const cell of cells.values()) {
      cell.sum.divideScalar(cell.count).toArray(this.positions, cell.at * 3);
      cell.normal.normalize().toArray(this.normals, cell.at * 3);
      cell.color.forEach((sum, i) => { this.colors[cell.at * 3 + i] = sum / cell.count; });
    }
    const { index } = mesh.geometry;
    const total = index ? index.count : position.count;
    for (let i = 0; i < total; i += 3) {
      const corners = [0, 1, 2].map((j) => target[index ? index.getX(i + j) : i + j]);
      if (new Set(corners).size === 3) this.index.push(...corners);
    }
  }

  build() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(this.normals, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3));
    geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.joints, 4));
    geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(this.weights, 4));
    geometry.setIndex(this.index);
    return geometry;
  }
}
