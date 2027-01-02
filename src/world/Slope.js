/** The ground of a mountain town from measured heights. Zero is the height of the stall. No 3D code. */

/** The ground consists of flat triangles of this size, in metres. People stand exactly on them. */
export const CELL = 5;

/** Unpacks a file of tools/map/build-heights.mjs. */
export function readHeights(buffer) {
  const view = new DataView(buffer), [left, top, step, columns, rows, lowest] = [0, 1, 2, 3, 4, 5].map((i) => view.getInt16(i * 2, true));
  return { left, top, step, columns, rows, values: Float32Array.from({ length: columns * rows }, (_, i) => lowest + view.getUint16(14 + i * 2, true) / 10) };
}

export class Slope {
  /** The ground is uneven everywhere, so houses, lanes and trees need its height. */
  steep = true;

  /** `pads` are level places for the stall and for benches, in map metres: { x, y, flat, foot }. The first one is the stall. */
  constructor(heights, toMap, pads) {
    Object.assign(this, { heights, toMap, pads: pads.map((pad) => ({ ...pad, height: this.#measured(heights, pad.x, pad.y) })), known: new Map() });
    this.zero = this.pads[0].height;
    // The stall comes last, so that no other place tilts it.
    this.pads.reverse();
  }

  #measured({ left, top, step, columns, rows, values }, x, y) {
    const u = Math.max(0, Math.min(columns - 1.001, (x - left) / step)), v = Math.max(0, Math.min(rows - 1.001, (y - top) / step)), i = Math.floor(u), j = Math.floor(v), at = (a, b) => values[(j + b) * columns + i + a];
    return (at(0, 0) * (i + 1 - u) + at(1, 0) * (u - i)) * (j + 1 - v) + (at(0, 1) * (i + 1 - u) + at(1, 1) * (u - i)) * (v - j);
  }

  /** At a corner of the triangles. */
  #corner(i, j) {
    const name = i * 100000 + j;
    let height = this.known.get(name);
    if (height !== undefined) return height;
    const x = i * CELL, y = j * CELL;
    height = this.#measured(this.heights, x, y);
    for (const pad of this.pads) {
      const far = Math.hypot(x - pad.x, y - pad.y);
      if (far >= pad.foot) continue;
      const share = Math.min(1, (pad.foot - far) / (pad.foot - pad.flat));
      height += (pad.height - height) * share * share * (3 - 2 * share);
    }
    this.known.set(name, height -= this.zero);
    return height;
  }

  height(x, z) {
    const [mx, my] = this.toMap(x, z), i = Math.floor(mx / CELL), j = Math.floor(my / CELL), u = mx / CELL - i, v = my / CELL - j;
    const right = this.#corner(i + 1, j), down = this.#corner(i, j + 1);
    if (u + v < 1) { const here = this.#corner(i, j); return here + (right - here) * u + (down - here) * v; }
    const far = this.#corner(i + 1, j + 1);
    return far + (down - far) * (1 - u) + (right - far) * (1 - v);
  }

  /** No hill with temples on its top here. */
  rest() { return 0; }

  rises() { return true; }
}
