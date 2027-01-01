/** Flat geometry for the map: points are [x, z], outlines are lists of points. No 3D code. */

export const toPoints = (numbers) => Array.from({ length: numbers.length / 2 }, (_, i) => [numbers[i * 2], numbers[i * 2 + 1]]);

export function area(points) {
  let sum = 0;
  points.forEach(([x, z], i) => {
    const [nx, nz] = points[(i + 1) % points.length];
    sum += x * nz - nx * z;
  });
  return sum / 2;
}

/** In the direction in which the outside of every wall is on the left hand of (x, z), so that [-dz, dx] points outwards. */
export const facingOut = (points) => (area(points) > 0 ? [...points].reverse() : points);

export const centre = (points) => points.reduce(([x, z], [px, pz]) => [x + px / points.length, z + pz / points.length], [0, 0]);

export function contains(points, x, z) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, az] = points[i], [bx, bz] = points[j];
    if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) inside = !inside;
  }
  return inside;
}

/** The smallest turned rectangle around an outline: its middle, direction, long and short side. */
export function wrap(points) {
  let best = null;
  points.forEach(([x, z], i) => {
    const [nx, nz] = points[(i + 1) % points.length], length = Math.hypot(nx - x, nz - z);
    if (length < 0.5) return;
    const cos = (nx - x) / length, sin = (nz - z) / length;
    let [l, r, b, f] = [Infinity, -Infinity, Infinity, -Infinity];
    for (const [px, pz] of points) {
      const along = px * cos + pz * sin, across = -px * sin + pz * cos;
      l = Math.min(l, along); r = Math.max(r, along); b = Math.min(b, across); f = Math.max(f, across);
    }
    const size = (r - l) * (f - b);
    if (!best || size < best.size - 0.01) best = { size, cos, sin, l, r, b, f };
  });
  const { size, cos, sin, l, r, b, f } = best, mx = (l + r) / 2, mz = (b + f) / 2;
  const turned = r - l < f - b, angle = Math.atan2(sin, cos) + (turned ? Math.PI / 2 : 0);
  return {
    x: mx * cos - mz * sin, z: mx * sin + mz * cos, turn: angle,
    long: Math.max(r - l, f - b), short: Math.min(r - l, f - b), filled: Math.abs(area(points)) / size,
  };
}

/** Moves every wall by `by` metres: outwards, or inwards if it is negative. Needs an outline that faces out. */
export function grow(points, by) {
  return points.map(([x, z], i) => {
    const [ax, az] = points.at(i - 1), [bx, bz] = points[(i + 1) % points.length];
    const one = normal(ax, az, x, z), two = normal(x, z, bx, bz);
    let mx = one[0] + two[0], mz = one[1] + two[1];
    const length = Math.hypot(mx, mz) || 1;
    mx /= length; mz /= length;
    // Sharp corners would shoot far out, so they are cut.
    const reach = Math.min(1.8, 1 / Math.max(0.2, mx * one[0] + mz * one[1]));
    return [x + mx * by * reach, z + mz * by * reach];
  });
}

export function normal(ax, az, bx, bz) {
  const length = Math.hypot(bx - ax, bz - az) || 1;
  return [-(bz - az) / length, (bx - ax) / length];
}

/** Distance from a point to a line between two points. */
export function toLine(x, z, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az;
  const share = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(x - ax - dx * share, z - az - dz * share);
}

/** Finds outlines near a place quickly. */
export class Grid {
  constructor(size = 12) {
    this.size = size;
    this.cells = new Map();
  }

  add(points, item, margin = 0) {
    const xs = points.map(([x]) => x), zs = points.map(([, z]) => z), cell = (value) => Math.floor(value / this.size);
    for (let i = cell(Math.min(...xs) - margin); i <= cell(Math.max(...xs) + margin); i++) {
      for (let j = cell(Math.min(...zs) - margin); j <= cell(Math.max(...zs) + margin); j++) {
        const key = `${i}:${j}`;
        if (!this.cells.has(key)) this.cells.set(key, []);
        this.cells.get(key).push(item);
      }
    }
  }

  near(x, z) {
    return this.cells.get(`${Math.floor(x / this.size)}:${Math.floor(z / this.size)}`) ?? [];
  }
}
