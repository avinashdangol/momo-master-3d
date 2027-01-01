import * as THREE from 'three';

/**
 * A small sculpting kit. A shape is a function that returns the distance from a point to its
 * surface, negative inside. Such shapes can be blended like clay and then turned into a mesh.
 */
const { clamp, lerp } = THREE.MathUtils;

export const ellipsoid = (cx, cy, cz, rx, ry, rz) => (x, y, z) => {
  const px = x - cx, py = y - cy, pz = z - cz;
  const k0 = Math.hypot(px / rx, py / ry, pz / rz);
  const k1 = Math.hypot(px / (rx * rx), py / (ry * ry), pz / (rz * rz));
  return k1 === 0 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1;
};

/** A limb between two points, with its own thickness at each end. */
export const limb = (a, b, ra, rb = ra) => {
  const bx = b.x - a.x, by = b.y - a.y, bz = b.z - a.z;
  const length = bx * bx + by * by + bz * bz;
  return (x, y, z) => {
    const px = x - a.x, py = y - a.y, pz = z - a.z;
    const t = clamp((px * bx + py * by + pz * bz) / length, 0, 1);
    return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - lerp(ra, rb, t);
  };
};

export const join = (a, b, k) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - (h * h * k) / 4;
};
export const cut = (a, b, k) => -join(-a, b, k);

/** Blends a list of [shape, softness] pairs. */
export const blend = (parts) => (x, y, z) => {
  let d = parts[0][0](x, y, z);
  for (let i = 1; i < parts.length; i++) d = join(d, parts[i][0](x, y, z), parts[i][1]);
  return d;
};

const E = 0.0008;
function normalAt(shape, x, y, z, target) {
  return target.set(
    shape(x + E, y, z) - shape(x - E, y, z),
    shape(x, y + E, z) - shape(x, y - E, z),
    shape(x, y, z + E) - shape(x, y, z - E),
  ).normalize();
}

/** Adds normals taken from the shape itself, and darkens creases through vertex colours. */
function finish(geometry, shape, creaseSize) {
  const p = geometry.attributes.position;
  const normals = new Float32Array(p.count * 3), colors = new Float32Array(p.count * 3);
  const n = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    normalAt(shape, x, y, z, n).toArray(normals, i * 3);
    const open = shape(x + n.x * creaseSize, y + n.y * creaseSize, z + n.z * creaseSize) / creaseSize;
    colors.fill(lerp(0.45, 1, clamp(open, 0, 1)), i * 3, i * 3 + 3);
  }
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geometry;
}

/** The 12 edges of a cell, as pairs of corners. */
const EDGES = [];
for (const u of [0, 1]) for (const v of [0, 1]) EDGES.push([[0, u, v], [1, u, v]], [[u, 0, v], [u, 1, v]], [[u, v, 0], [u, v, 1]]);

/** Turns a shape into a mesh by walking through a grid of small cells ("surface nets"). */
export function meshShape(shape, min, max, cell, creaseSize = 0.04) {
  const size = [0, 1, 2].map((i) => Math.ceil((max[i] - min[i]) / cell) + 1);
  const [nx, ny, nz] = size;
  const at = (i, j, k) => i + nx * (j + ny * k);
  const values = new Float32Array(nx * ny * nz);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    values[at(i, j, k)] = shape(min[0] + i * cell, min[1] + j * cell, min[2] + k * cell);
  }

  const vertexOf = new Int32Array(values.length).fill(-1);
  const positions = [], index = [];
  const n = new THREE.Vector3();
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let inside = 0;
    for (let c = 0; c < 8; c++) if (values[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))] < 0) inside++;
    if (inside === 0 || inside === 8) continue; // The surface does not pass through this cell.
    let x = 0, y = 0, z = 0, crossings = 0;
    for (const [a, b] of EDGES) {
      const va = values[at(i + a[0], j + a[1], k + a[2])], vb = values[at(i + b[0], j + b[1], k + b[2])];
      if (va < 0 === vb < 0) continue;
      const t = va / (va - vb);
      x += a[0] + (b[0] - a[0]) * t;
      y += a[1] + (b[1] - a[1]) * t;
      z += a[2] + (b[2] - a[2]) * t;
      crossings++;
    }
    x = min[0] + (i + x / crossings) * cell;
    y = min[1] + (j + y / crossings) * cell;
    z = min[2] + (k + z / crossings) * cell;
    // Move the point onto the real surface.
    const d = clamp(shape(x, y, z), -cell / 2, cell / 2);
    normalAt(shape, x, y, z, n);
    vertexOf[at(i, j, k)] = positions.length / 3;
    positions.push(x - n.x * d, y - n.y * d, z - n.z * d);
  }

  const quad = (a, b, c, d, flip) => (flip ? index.push(a, c, b, a, d, c) : index.push(a, b, c, a, c, d));
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const inside = values[at(i, j, k)] < 0;
    const cellAt = (di, dj, dk) => vertexOf[at(i - di, j - dj, k - dk)];
    if (inside !== values[at(i + 1, j, k)] < 0) quad(cellAt(0, 0, 0), cellAt(0, 1, 0), cellAt(0, 1, 1), cellAt(0, 0, 1), !inside);
    if (inside !== values[at(i, j + 1, k)] < 0) quad(cellAt(0, 0, 0), cellAt(0, 0, 1), cellAt(1, 0, 1), cellAt(1, 0, 0), !inside);
    if (inside !== values[at(i, j, k + 1)] < 0) quad(cellAt(0, 0, 0), cellAt(1, 0, 0), cellAt(1, 1, 0), cellAt(0, 1, 0), !inside);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(index);
  return finish(geometry, shape, creaseSize);
}

/** Distance from the centre to the surface in one direction. */
export function reach(shape, x, y, z, far) {
  let near = 0, distance = far;
  for (let i = 0; i < 40; i++) {
    const middle = (near + distance) / 2;
    if (shape(x * middle, y * middle, z * middle) < 0) near = middle;
    else distance = middle;
    if (distance - near < 0.0001) break;
  }
  return near;
}

/** Spreads `count` steps from `from` to `to`, closer together around each [place, width, extra]. */
function focused(count, from, to, places) {
  const N = 1500, sums = [0];
  for (let i = 0; i < N; i++) {
    const value = from + ((i + 0.5) / N) * (to - from);
    sums.push(sums[i] + 1 + places.reduce((sum, [place, width, extra]) => sum + extra * Math.exp(-(((value - place) / width) ** 2)), 0));
  }
  const result = [];
  for (let step = 0, i = 0; step <= count; step++) {
    const wanted = (step / count) * sums[N];
    while (i < N - 1 && sums[i + 1] < wanted) i++;
    result.push(from + ((i + (wanted - sums[i]) / (sums[i + 1] - sums[i])) / N) * (to - from));
  }
  return result;
}

/** Wraps a sphere around a rounded shape such as a head, with most points on the front. */
export function wrapShape(shape, { far = 0.3, across = 84, down = 84, creaseSize = 0.012, radius = null, detail = 4, heights: places = [[2.05, 0.5, detail * 0.7]] } = {}) {
  const geometry = new THREE.SphereGeometry(1, across, down);
  const p = geometry.attributes.position;
  const angles = focused(across, -Math.PI, Math.PI, [[0, 0.55, detail]]);
  const heights = focused(down, 0, Math.PI, places);
  for (let row = 0, i = 0; row <= down; row++) for (let column = 0; column <= across; column++, i++) {
    const ring = Math.sin(heights[row]), y = Math.cos(heights[row]);
    const x = Math.sin(angles[column]) * ring, z = Math.cos(angles[column]) * ring;
    const r = radius ? radius(x, y, z) : reach(shape, x, y, z, far);
    p.setXYZ(i, x * r, y * r, z * r);
  }
  geometry.deleteAttribute('uv');
  if (!radius) return finish(geometry, shape, creaseSize);
  geometry.computeVertexNormals();
  return geometry;
}
