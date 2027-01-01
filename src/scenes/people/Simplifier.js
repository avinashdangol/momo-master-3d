import * as THREE from 'three';

/** Merges neighbouring corners of a shape. `size` is how close together they are, in metres. */
export function reduceShape(geometry, size) {
  const { position, normal, color, skinIndex, skinWeight } = geometry.attributes;
  const cells = new Map(), target = [];
  const positions = [], normals = [], colors = [], joints = [], weights = [], corners = [];
  const point = new THREE.Vector3(), direction = new THREE.Vector3();
  // Three whole numbers in one: a person is far smaller than 2048 cells in every direction.
  const cellOf = (value) => Math.round(value / size) + 1024;
  for (let i = 0; i < position.count; i++) {
    point.fromBufferAttribute(position, i);
    direction.fromBufferAttribute(normal, i);
    const key = (cellOf(point.x) * 2048 + cellOf(point.y)) * 2048 + cellOf(point.z);
    let cell = cells.get(key);
    if (!cell) {
      cell = { count: 0, at: cells.size, sum: new THREE.Vector3(), normal: new THREE.Vector3(), color: [0, 0, 0] };
      cells.set(key, cell);
      // The first corner decides which joints move the merged one.
      for (let j = 0; skinIndex && j < 4; j++) {
        joints.push(skinIndex.getComponent(i, j));
        weights.push(skinWeight.getComponent(i, j));
      }
    }
    cell.count += 1;
    cell.sum.add(point);
    cell.normal.add(direction);
    for (let j = 0; j < 3; j++) cell.color[j] += color ? color.getComponent(i, j) : 1;
    target.push(cell.at);
  }
  for (const cell of cells.values()) {
    cell.sum.divideScalar(cell.count).toArray(positions, cell.at * 3);
    cell.normal.normalize().toArray(normals, cell.at * 3);
    cell.color.forEach((sum, i) => { colors[cell.at * 3 + i] = sum / cell.count; });
  }
  const { index } = geometry;
  const total = index ? index.count : position.count;
  for (let i = 0; i < total; i += 3) {
    const [a, b, c] = [0, 1, 2].map((j) => target[index ? index.getX(i + j) : i + j]);
    if (a !== b && b !== c && a !== c) corners.push(a, b, c);
  }
  return assemble({ positions, normals, colors, joints, weights, index: corners });
}

function assemble({ positions, normals, colors, joints, weights, index }) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  if (joints.length) {
    geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(joints, 4));
    geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(weights, 4));
  }
  geometry.setIndex(index);
  return geometry;
}

const reduced = new WeakMap();
/** Sculpted parts bring their own simple version. Hats and bags are reduced here, once. */
function simpleShapeOf(mesh, size) {
  if (mesh.userData.simple) return mesh.userData.simple;
  const { geometry } = mesh;
  if (!reduced.has(geometry)) reduced.set(geometry, reduceShape(geometry, size));
  return reduced.get(geometry);
}

/** Joins parts that hang on a skeleton into one shape that follows all of its joints. */
export class Joiner {
  positions = []; normals = []; colors = []; joints = []; weights = []; index = [];
  /** For every corner, the material it came from. */
  materials = [];

  constructor(size) {
    this.size = size;
  }

  add(mesh, bones) {
    let bone = 0;
    if (!mesh.isSkinnedMesh) {
      let owner = mesh.parent;
      while (!owner.isBone) owner = owner.parent;
      bone = bones.indexOf(owner);
    }
    const geometry = simpleShapeOf(mesh, this.size);
    const { position, normal, color, skinIndex, skinWeight } = geometry.attributes;
    const start = this.positions.length / 3;
    const place = mesh.isSkinnedMesh ? new THREE.Matrix4() : mesh.matrixWorld;
    const turn = new THREE.Matrix3().getNormalMatrix(place);
    const point = new THREE.Vector3();
    for (let i = 0; i < position.count; i++) {
      this.positions.push(...point.fromBufferAttribute(position, i).applyMatrix4(place));
      this.normals.push(...point.fromBufferAttribute(normal, i).applyMatrix3(turn).normalize());
      this.colors.push(color.getX(i), color.getY(i), color.getZ(i));
      for (let j = 0; j < 4; j++) {
        this.joints.push(skinIndex ? skinIndex.getComponent(i, j) : j ? 0 : bone);
        this.weights.push(skinWeight ? skinWeight.getComponent(i, j) : j ? 0 : 1);
      }
      this.materials.push(mesh.material);
    }
    // A mirrored part, such as the left eyebrow, needs its corners in the other order.
    const order = place.determinant() < 0 ? [0, 2, 1] : [0, 1, 2];
    for (let i = 0; i < geometry.index.count; i += 3) for (const j of order) this.index.push(start + geometry.index.getX(i + j));
  }

  build() {
    return assemble(this);
  }
}
