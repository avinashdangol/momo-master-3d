import * as THREE from 'three';

/** Parts that were reduced before, by their original shape. */
const known = new WeakMap();
/** Corners handled between two pauses. */
const SLICE = 1200;

/** Joins meshes and merges neighbouring corners, separately for every mesh so that colours stay crisp. */
export class Simplifier {
  positions = []; normals = []; colors = []; joints = []; weights = []; index = [];
  /** For every corner, the material it came from. */
  materials = [];

  /** With `tinted` off, colours hold only the shading, so that one shape can be dyed again and again. */
  constructor(size, tinted = true) {
    this.size = size;
    this.tinted = tinted;
  }

  add(mesh, bones) {
    const steps = this.#reduced(mesh, bones);
    let step = steps.next();
    while (!step.done) step = steps.next();
    const block = step.value;
    const start = this.positions.length / 3;
    for (const name of ['positions', 'normals', 'colors', 'joints', 'weights']) for (const value of block[name]) this[name].push(value);
    for (let i = 0; i < block.positions.length / 3; i++) this.materials.push(mesh.material);
    for (const corner of block.index) this.index.push(start + corner);
  }

  /** Reduces a part for later, a slice at a time, with a pause after every slice. */
  async prepare(mesh, bones, pause) {
    for (const _ of this.#reduced(mesh, bones)) await pause();
  }

  /** Everybody shares the same body, so a part that was reduced before is used again. */
  *#reduced(mesh, bones) {
    let bone = 0;
    if (!mesh.isSkinnedMesh) {
      let owner = mesh.parent;
      while (!owner.isBone) owner = owner.parent;
      bone = bones.indexOf(owner);
    }
    if (this.tinted) return yield* this.#reduce(mesh, bone);
    const place = mesh.isSkinnedMesh ? 'skin' : [bone, ...mesh.matrixWorld.elements.map((value) => value.toFixed(4))].join();
    const key = `${this.size}:${place}`;
    if (!known.has(mesh.geometry)) known.set(mesh.geometry, new Map());
    const blocks = known.get(mesh.geometry);
    if (!blocks.has(key)) blocks.set(key, yield* this.#reduce(mesh, bone));
    return blocks.get(key);
  }

  *#reduce(mesh, bone) {
    const { position, normal, color, skinIndex, skinWeight } = mesh.geometry.attributes;
    const skinned = mesh.isSkinnedMesh;
    const place = skinned ? new THREE.Matrix4() : mesh.matrixWorld;
    const turn = new THREE.Matrix3().getNormalMatrix(place);
    const block = { positions: [], normals: [], colors: [], joints: [], weights: [], index: [] };
    const cells = new Map(), target = [];
    const point = new THREE.Vector3(), direction = new THREE.Vector3(), tint = new THREE.Color();
    // Three whole numbers in one: a person is far smaller than 2048 cells in every direction.
    const cellOf = (value) => Math.round(value / this.size) + 1024;
    for (let i = 0; i < position.count; i++) {
      if (i % SLICE === SLICE - 1) yield;
      point.fromBufferAttribute(position, i).applyMatrix4(place);
      direction.fromBufferAttribute(normal, i).applyMatrix3(turn).normalize();
      tint.setRGB(1, 1, 1);
      if (color) tint.fromBufferAttribute(color, i);
      if (this.tinted) tint.multiply(mesh.material.color);
      const key = (cellOf(point.x) * 2048 + cellOf(point.y)) * 2048 + cellOf(point.z);
      let cell = cells.get(key);
      if (!cell) {
        cell = { count: 0, at: cells.size, sum: new THREE.Vector3(), normal: new THREE.Vector3(), color: [0, 0, 0] };
        cells.set(key, cell);
        // The first corner decides which joints move the merged one.
        for (let j = 0; j < 4; j++) {
          block.joints.push(skinned ? skinIndex.getComponent(i, j) : j ? 0 : bone);
          block.weights.push(skinned ? skinWeight.getComponent(i, j) : j ? 0 : 1);
        }
      }
      cell.count += 1;
      cell.sum.add(point);
      cell.normal.add(direction);
      cell.color[0] += tint.r; cell.color[1] += tint.g; cell.color[2] += tint.b;
      target.push(cell.at);
    }
    for (const cell of cells.values()) {
      cell.sum.divideScalar(cell.count).toArray(block.positions, cell.at * 3);
      cell.normal.normalize().toArray(block.normals, cell.at * 3);
      cell.color.forEach((sum, i) => { block.colors[cell.at * 3 + i] = sum / cell.count; });
    }
    const { index } = mesh.geometry;
    const total = index ? index.count : position.count;
    yield;
    for (let i = 0; i < total; i += 3) {
      if (i % (SLICE * 12) === 0) yield;
      const a = target[index ? index.getX(i) : i], b = target[index ? index.getX(i + 1) : i + 1], c = target[index ? index.getX(i + 2) : i + 2];
      if (a !== b && b !== c && a !== c) block.index.push(a, b, c);
    }
    return block;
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
