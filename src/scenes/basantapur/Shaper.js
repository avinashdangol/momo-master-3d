import * as THREE from 'three';
import { METRES, TILE } from './tiles.js';

/** Blocks of this size are drawn together. What is behind the player is not drawn at all. */
const BLOCK = 46;

/**
 * Collects walls, roofs and boxes, and turns them into a few large meshes.
 * `frame` is a place with a direction: x runs along a wall, y up, and z out of it, towards the viewer.
 */
export class Shaper {
  /** `block` is how large the pieces are, in metres. */
  constructor(block = BLOCK) {
    this.size = block;
    this.blocks = new Map();
    /** Everything is put this much higher, in metres. */
    this.lift = 0;
    this.at(0, 0);
  }

  /** Everything after this belongs to the block around this place. */
  at(x, z) {
    const key = `${Math.floor(x / this.size)}:${Math.floor(z / this.size)}`;
    if (!this.blocks.has(key)) this.blocks.set(key, { position: [], normal: [], place: [], color: [], layer: [] });
    this.block = this.blocks.get(key);
    return this;
  }

  get triangles() {
    return [...this.blocks.values()].reduce((sum, { layer }) => sum + layer.length / 3, 0);
  }

  /** `tints` is one tint for all corners, or one for each. A tint is [red, green, blue], 1 is unchanged. */
  triangle(points, name, places, tints) {
    const [a, b, c] = points, { position, normal, place, color, layer } = this.block;
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const length = Math.hypot(nx, ny, nz) || 1;
    nx /= length; ny /= length; nz /= length;
    for (let i = 0; i < 3; i++) {
      position.push(points[i][0], points[i][1] + this.lift, points[i][2]);
      normal.push(nx * 127, ny * 127, nz * 127);
      place.push(places[i][0], places[i][1]);
      const tint = Array.isArray(tints[0]) ? tints[i] : tints;
      color.push(Math.min(255, tint[0] * 200), Math.min(255, tint[1] * 200), Math.min(255, tint[2] * 200));
      layer.push(TILE[name]);
    }
  }

  /** Four corners, seen from the front: lower left, lower right, upper right, upper left. */
  quad([a, b, c, d], name, tint = WHITE, places = null, low = tint) {
    if (!places) {
      const size = METRES[name];
      if (size) {
        const width = distance(a, b) / size, height = distance(a, d) / size, top = distance(d, c) / size;
        // Starts at the same height everywhere, so rows of bricks meet at the corners.
        const from = Math.abs(a[1] - b[1]) < 0.01 && Math.abs(a[1] - d[1]) > height * size * 0.9 ? a[1] / size : 0;
        const shift = (width - top) / 2;
        places = [[0, from], [width, from], [width - shift, from + height], [shift, from + height]];
      } else places = WHOLE;
    }
    this.triangle([a, b, c], name, [places[0], places[1], places[2]], [low, low, tint]);
    this.triangle([a, c, d], name, [places[0], places[2], places[3]], [low, tint, tint]);
    return this;
  }

  /** A box in a frame. `x` and `z` are its middle, `y` its lower side. `faces` leaves out what nobody sees. */
  box(frame, x, y, z, width, height, depth, name, { tint = WHITE, faces = 'flrt', front = name, low = tint } = {}) {
    const l = x - width / 2, r = x + width / 2, t = y + height, f = z + depth / 2, b = z - depth / 2;
    const p = (px, py, pz) => point(frame, px, py, pz);
    if (faces.includes('f')) this.quad([p(l, y, f), p(r, y, f), p(r, t, f), p(l, t, f)], front, tint, null, low);
    if (faces.includes('k')) this.quad([p(r, y, b), p(l, y, b), p(l, t, b), p(r, t, b)], name, tint, null, low);
    if (faces.includes('l')) this.quad([p(l, y, b), p(l, y, f), p(l, t, f), p(l, t, b)], name, tint, null, low);
    if (faces.includes('r')) this.quad([p(r, y, f), p(r, y, b), p(r, t, b), p(r, t, f)], name, tint, null, low);
    if (faces.includes('t')) this.quad([p(l, t, f), p(r, t, f), p(r, t, b), p(l, t, b)], name, tint);
    if (faces.includes('b')) this.quad([p(l, y, b), p(r, y, b), p(r, y, f), p(l, y, f)], name, tint);
  }

  /** A bar between two points in a frame, such as a roof strut. */
  bar(frame, from, to, thickness, name, tint = WHITE) {
    const half = thickness / 2, [x1, y1, z1] = from, [x2, y2, z2] = to;
    const p = (px, py, pz) => point(frame, px, py, pz);
    // The front faces out and down, which is the side that people see from the street.
    this.quad([p(x1 - half, y1, z1 + half), p(x1 + half, y1, z1 + half), p(x2 + half, y2, z2 + half), p(x2 - half, y2, z2 + half)], name, tint);
    this.quad([p(x1 - half, y1, z1 - half), p(x1 - half, y1, z1 + half), p(x2 - half, y2, z2 + half), p(x2 - half, y2, z2 - half)], name, tint);
    this.quad([p(x1 + half, y1, z1 + half), p(x1 + half, y1, z1 - half), p(x2 + half, y2, z2 - half), p(x2 + half, y2, z2 + half)], name, tint);
  }

  /** Something round: a list of [radius, height] from the bottom to the top. */
  round(frame, x, z, profile, sides, name, tint = WHITE) {
    const ring = ([radius, y], i) => point(frame, x + Math.sin((i / sides) * Math.PI * 2) * radius, y, z + Math.cos((i / sides) * Math.PI * 2) * radius);
    for (let step = 0; step < profile.length - 1; step++) {
      for (let i = 0; i < sides; i++) this.quad([ring(profile[step], i), ring(profile[step], i + 1), ring(profile[step + 1], i + 1), ring(profile[step + 1], i)], name, tint);
    }
  }

  /** A flat shape at one height, with optional holes. Points are [x, z]. */
  floor(points, holes, y, name, tint = WHITE) {
    const toVector = ([x, z]) => new THREE.Vector2(x, -z);
    const all = [...points, ...holes.flat()], size = METRES[name] ?? 1;
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(points.map(toVector), holes.map((hole) => hole.map(toVector)))) {
      let corners = [all[a], all[b], all[c]];
      const [p, q, r] = corners;
      if ((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]) > 0) corners = [p, r, q];
      this.triangle(corners.map(([x, z]) => [x, y, z]), name, corners.map(([x, z]) => [x / size, -z / size]), tint);
    }
  }

  /** The finished meshes. */
  build(material) {
    const group = new THREE.Group();
    for (const { position, normal, place, color, layer } of this.blocks.values()) {
      if (!layer.length) continue;
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
      geometry.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(normal), 3, true));
      geometry.setAttribute('place', new THREE.Float32BufferAttribute(place, 2));
      geometry.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(color), 3, true));
      geometry.setAttribute('layer', new THREE.BufferAttribute(new Uint8Array(layer), 1));
      geometry.computeBoundingSphere();
      const mesh = new THREE.Mesh(geometry, material);
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }
}

const WHITE = [1.27, 1.27, 1.27];
/** A picture as it is, a little darker or lighter, or with a colour. Full brightness is 1. */
export const tint = (r, g = r, b = r) => [r * 1.27, g * 1.27, b * 1.27];
/** A little inside the picture, or its opposite edge would show. */
const E = 0.006, WHOLE = [[E, E], [1 - E, E], [1 - E, 1 - E], [E, 1 - E]];
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** A frame that stands at [x, z] and looks along `turn`. At 0 it looks to the south. */
export const frameAt = (x, z, turn, y = 0) => ({ x, y, z, cos: Math.cos(turn), sin: Math.sin(turn) });
/** From a place in the frame to a place in the world. */
export const point = ({ x, y, z, cos, sin }, px, py, pz) => [x + px * cos - pz * sin, y + py, z + px * sin + pz * cos];
