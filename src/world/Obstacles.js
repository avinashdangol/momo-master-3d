import { contains, Grid, toLine } from './shapes.js';

/** Where people cannot walk: buildings, platforms, tables. No 3D code. */
export class Obstacles {
  /** `solids` are outlines with a height, `limits` is the outline of the area that can be explored. */
  constructor(solids, limits = null) {
    this.limits = limits;
    this.waters = [];
    this.grid = new Grid(10);
    this.add(solids);
  }

  add(solids) {
    for (const solid of solids) this.grid.add(solid.points, solid, 1);
  }

  /** A lake. Whoever is on one of its islands stays there, everybody else stays on the shore. */
  addWater(points, islands = []) {
    this.waters.push({ points, islands });
  }

  /** Whether this place is in the water. */
  wet(x, z) {
    return this.waters.some(({ points, islands }) => contains(points, x, z) && !islands.some((island) => contains(island, x, z)));
  }

  /** The nearest free place for somebody who is `radius` metres wide to each side. */
  free(x, z, radius) {
    // Leaving one wall can lead into the next, as in a corner, so this is done a few times.
    for (let round = 0; round < 5; round++) {
      let moved = false;
      for (const { points } of this.grid.near(x, z)) {
        const push = this.#push(points, x, z, radius, 1);
        if (push) [x, z, moved] = [x + push[0], z + push[1], true];
      }
      for (const { points, islands } of this.waters) {
        const island = islands.find((each) => contains(each, x, z)), push = island ? this.#push(island, x, z, radius, -1) : this.#push(points, x, z, radius, 1);
        if (push) [x, z, moved] = [x + push[0], z + push[1], true];
      }
      if (this.limits) {
        const push = this.#push(this.limits, x, z, radius, -1);
        if (push) [x, z, moved] = [x + push[0], z + push[1], true];
      }
      if (!moved) break;
    }
    return [x, z];
  }

  /** `side` 1 keeps people outside of an outline, -1 keeps them inside. */
  #push(points, x, z, radius, side) {
    let least = Infinity, px = 0, pz = 0;
    for (let i = 0; i < points.length; i++) {
      const [ax, az] = points[i], [bx, bz] = points[(i + 1) % points.length], dx = bx - ax, dz = bz - az;
      const share = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
      const ox = x - ax - dx * share, oz = z - az - dz * share, distance = Math.hypot(ox, oz);
      if (distance < least) [least, px, pz] = [distance, ox, oz];
    }
    const wrong = contains(points, x, z) === side > 0;
    if (!wrong && least >= radius - 1e-6) return null;
    const scale = (wrong ? -(radius + least) : radius - least) / (least || 1);
    return least ? [px * scale, pz * scale] : [radius, 0];
  }

  /** Whether anything stands within `reach` metres. */
  near(x, z, reach) {
    return this.grid.near(x, z).some(({ points }) => contains(points, x, z) || points.some((point, i) => toLine(x, z, ...point, ...points[(i + 1) % points.length]) < reach));
  }

  /** Whether something stands at this place that is higher than `y`. Used by the camera. */
  blocked(x, z, y, margin = 0.25) {
    return this.grid.near(x, z).some(({ points, height }) => height > y
      && (contains(points, x, z) || points.some((point, i) => toLine(x, z, ...point, ...points[(i + 1) % points.length]) < margin)));
  }
}

/** A turned rectangle as an outline. */
export function rectangle(x, z, width, depth, turn = 0) {
  const cos = Math.cos(turn), sin = Math.sin(turn);
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => {
    const px = (i * width) / 2, pz = (j * depth) / 2;
    return [x + px * cos - pz * sin, z + px * sin + pz * cos];
  });
}
