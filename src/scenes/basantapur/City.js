import * as THREE from 'three';
import { FLOORS } from '../../data/basantapur.js';
import { AREA_KINDS, CHUNK, LANE_KINDS, LANES } from '../../world/cityFile.js';
import { centre, contains, facingOut, Grid, grow, normal, toLine, wrap } from '../../world/shapes.js';
import { seededRandom } from '../textures.js';
import { buildGable, planHouse } from './houses.js';
import { Ground } from '../../world/Ground.js';
import { CELL } from '../../world/Slope.js';
import { frameAt, Shaper, tint } from './Shaper.js';
import { buildEatery } from './eateries.js';
import { buildMonument, closedAround } from './monuments.js';
import { buildTemple } from './temples.js';
import { METRES } from './tiles.js';

/** The old town, in map metres. Its houses are of brick with carved windows. */
const OLD_TOWN = { x: 190, y: -170, reach: 620 };
/** Below the paving of the square, so that the two never mix. */
const GROUND = -0.07;
const BAY = 2.4, RIVER = 9;
const CROWNS = [[0.3, 0.52, 0.22], [0.36, 0.56, 0.2], [0.24, 0.45, 0.24]];

/** What blocks are near: a house belongs to the block of its middle. */
const key = (i, j) => `${i}:${j}`;

/**
 * The city around the square. Only the blocks around the player exist as shapes. They are built one at a
 * time when somebody comes near, and thrown away when they are far behind.
 */
export class City {
  /** `toMap` turns a place in the scene into map metres. `reach` is how far one can see. */
  constructor(data, { material, obstacles, toMap, toScene, reach = 200, skip, monuments = [], eateries = [], ground = new Ground(), old = OLD_TOWN, base = 'dust', slope = null, villages = [], jungle = [], alpine = false }) {
    Object.assign(this, { material, obstacles, toMap, toScene, reach, skip, ground, limits: data.limits, data, old, base, slope, villages, jungle, alpine });
    /** Woods that are too large for a few single trees. They get trees block by block. */
    this.woods = data.areas.filter((area) => AREA_KINDS[area.kind] === 'green' && wrap(area.map).long > 260);
    this.root = new THREE.Group();
    this.blocks = new Map();
    this.lanes = data.lanes;
    this.areas = data.areas;
    this.ways = new Grid(20);
    for (const house of data.houses) this.#block(...centre(house.map)).houses.push(house);
    for (const lane of data.lanes) this.#cut(lane, 24, (block, piece) => block.pieces.push(piece));
    for (const area of data.areas) {
      if (area.kind === AREA_KINDS.indexOf('river')) this.#cut(area, 40, (block, piece) => block.water.push(piece));
      else if (!this.woods.includes(area)) this.#block(...centre(area.map)).areas.push(area);
    }
    // Large parks and ponds reach over many blocks, so they are always there.
    if (!ground.steep) this.root.add(...this.#buildAreas().children);
    this.monuments = monuments;
    for (const eatery of eateries) (this.#block(...eatery.map).eateries ??= []).push(eatery);
    for (const monument of monuments) this.#block(monument.x, monument.y).monument ??= [];
    for (const monument of monuments) this.#block(monument.x, monument.y).monument.push(monument);
  }

  #block(x, y) {
    const i = Math.floor(x / CHUNK), j = Math.floor(y / CHUNK), name = key(i, j);
    if (!this.blocks.has(name)) this.blocks.set(name, { i, j, houses: [], pieces: [], water: [], areas: [], mesh: null });
    return this.blocks.get(name);
  }

  /** Long lines are cut into pieces, each for the block where it lies. */
  #cut(line, longest, give) {
    let along = 0;
    for (let i = 1; i < line.map.length; i++) {
      const [ax, ay] = line.map[i - 1], [bx, by] = line.map[i], length = Math.hypot(bx - ax, by - ay), count = Math.max(1, Math.ceil(length / longest));
      for (let k = 0; k < count; k++) {
        const at = (share) => [ax + (bx - ax) * share, ay + (by - ay) * share], from = at(k / count), to = at((k + 1) / count);
        const piece = { line, from: this.toScene(...from), to: this.toScene(...to), along: along + (length * k) / count, map: [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2] };
        this.ways.add([piece.from, piece.to], piece, 12);
        give(this.#block(...piece.map), piece);
      }
      along += length;
    }
  }

  /** The nearest way: its name, how far away it is, and the nearest place on it. */
  nearestWay(x, z, good = () => true) {
    let best = null;
    for (const piece of this.ways.near(x, z)) {
      if (!('name' in piece.line) || !good(piece.line)) continue;
      const far = toLine(x, z, ...piece.from, ...piece.to);
      if (!best || far < best.far) best = { far, piece, name: piece.line.name };
    }
    return best;
  }

  /**
   * The front door of the house at this place on the map, or of the nearest one: on the wall that is closest to
   * a lane. Returns [x, y, turn] in map metres, with the direction in which one looks when coming out.
   */
  doorNear(mx, my, reach = 45) {
    const houses = [];
    for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) houses.push(...(this.blocks.get(key(Math.floor(mx / CHUNK) + i, Math.floor(my / CHUNK) + j))?.houses ?? []));
    const far = ({ map }) => (contains(map, mx, my) ? 0 : Math.min(...map.map(([x, y]) => Math.hypot(x - mx, y - my))));
    for (const [distance, house] of houses.map((each) => [far(each), each]).sort(([a], [b]) => a - b)) {
      if (distance > reach) return null;
      if (house.kind === 1) continue;
      const points = facingOut(house.points);
      let best = null;
      points.forEach((a, i) => {
        const b = points[(i + 1) % points.length], length = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (length < 1.8) return;
        const [nx, nz] = normal(...a, ...b), x = (a[0] + b[0]) / 2 + nx * 0.75, z = (a[1] + b[1]) / 2 + nz * 0.75, way = this.nearestWay(x, z);
        if (way && way.far < 11 && (!best || way.far < best.far) && !houses.some((other) => other !== house && contains(other.points, x, z))) best = { far: way.far, x, z, ahead: [x + nx, z + nz] };
      });
      if (!best) continue;
      const [x, y] = this.toMap(best.x, best.z), [ax, ay] = this.toMap(...best.ahead);
      return [x, y, Math.atan2(ax - x, ay - y)];
    }
    return null;
  }

  /** Puts up what is missing around this place, `most` blocks at a time, nearest first. Returns how many are still missing. */
  update(x, z, most = 1) {
    const [mx, my] = this.toMap(x, z), steps = Math.ceil(this.reach / CHUNK) + 1, ci = Math.floor(mx / CHUNK), cj = Math.floor(my / CHUNK);
    const away = (i, j) => Math.hypot(Math.max(i * CHUNK - mx, 0, mx - (i + 1) * CHUNK), Math.max(j * CHUNK - my, 0, my - (j + 1) * CHUNK));
    const missing = [];
    for (let i = ci - steps; i <= ci + steps; i++) for (let j = cj - steps; j <= cj + steps; j++) {
      const far = away(i, j);
      if (far > this.reach || (i + 1) * CHUNK < this.limits[0] || i * CHUNK > this.limits[2] || (j + 1) * CHUNK < this.limits[1] || j * CHUNK > this.limits[3]) continue;
      const block = this.#block((i + 0.5) * CHUNK, (j + 0.5) * CHUNK);
      // Nobody may run through a wall that is not drawn yet.
      if (far < 30) this.#close(block);
      if (!block.mesh) missing.push([far, block]);
    }
    missing.sort(([a], [b]) => a - b);
    for (const [, block] of missing.slice(0, most)) this.#build(block);
    for (const block of this.standing ?? []) {
      if (away(block.i, block.j) >= this.reach + CHUNK) this.#remove(block);
    }
    return Math.max(0, missing.length - most);
  }

  /** Takes everything down. It comes back with the next update. */
  clear() {
    for (const block of this.standing ?? []) this.#remove(block);
  }

  #remove(block) {
    block.mesh.removeFromParent();
    block.mesh.traverse(({ geometry }) => geometry?.dispose());
    block.mesh = null;
    this.standing.delete(block);
  }

  #close(block) {
    if (block.closed) return;
    block.closed = true;
    this.obstacles.add(block.houses.map(({ points }) => ({ points, height: 7 + this.ground.height(...points[0]) })));
    for (const { solid } of block.eateries ?? []) this.obstacles.add(solid);
    for (const monument of block.monument ?? []) {
      const [x, z] = this.toScene(monument.x, monument.y), reach = closedAround(monument);
      if (!reach) continue;
      this.obstacles.add([{ points: Array.from({ length: 12 }, (_, i) => [x + Math.sin((i / 6) * Math.PI) * reach, z + Math.cos((i / 6) * Math.PI) * reach]), height: 9 + this.ground.height(x, z) }]);
    }
  }

  #build(block) {
    const shaper = new Shaper(1e6).at(1, 1), { i, j } = block;
    this.#close(block);
    const corner = (x, y) => { const [sx, sz] = this.toScene(x, y); return [sx, GROUND, sz]; };
    const [l, t] = [i * CHUNK, j * CHUNK], m = CHUNK / METRES[this.base];
    const middle = corner(l + CHUNK / 2, t + CHUNK / 2), hilly = this.ground.rises(middle[0], middle[2], CHUNK), cells = hilly ? CHUNK / CELL : 1, cell = CHUNK / cells;
    for (let a = 0; a < cells; a++) for (let b = 0; b < cells; b++) {
      const at = (u, v) => { const [x, , z] = corner(l + (a + u) * cell, t + (b + v) * cell); return [x, GROUND + this.ground.height(x, z), z]; };
      const wild = hilly && this.ground.height(...[0, 2].map((k) => at(0.5, 0.5)[k])) > 0.5, place = (u, v) => [((a + u) / cells) * m, ((b + v) / cells) * m];
      if (this.ground.steep) { this.#meadow(shaper, [at(0, 1), at(1, 1), at(1, 0), at(0, 0)], [place(0, 0), place(1, 0), place(1, 1), place(0, 1)]); continue; }
      shaper.quad([at(0, 1), at(1, 1), at(1, 0), at(0, 0)], wild && this.slope ? this.slope : wild && Math.abs(at(0, 0)[1] - at(1, 1)[1]) > 0.3 ? 'grass' : wild ? 'stone' : this.base, tint(1), [place(0, 0), place(1, 0), place(1, 1), place(0, 1)]);
    }
    for (const piece of block.water) strip(shaper, piece, RIVER * 2, GROUND + 0.02, 'water');
    for (const piece of block.pieces) {
      // The lanes of the square are in its own file.
      if (this.#inside(piece.map, this.skip, -2)) continue;
      const [width, tile] = LANES[LANE_KINDS[piece.line.kind]], old = this.#old(...piece.map) && width < 5;
      strip(shaper, piece, width, GROUND + 0.03 + width * 0.0016 + (piece.line.index % 5) * 0.002, old ? 'lane' : tile, hilly ? this.ground : null);
    }
    for (const house of block.houses) {
      // On a slope a house stands on its lowest corner.
      const under = hilly ? house.points.map(([x, z]) => this.ground.height(x, z)) : [0], lowest = Math.min(...under);
      // On a steep slope it is half cut into the ground, with a stone wall below on the other side.
      const wall = this.alpine ? (Math.max(...under) - lowest) * 0.5 : 0;
      shaper.lift = lowest + wall;
      if (this.alpine) this.#lodge(shaper, house, wall + 0.4); else this.#house(shaper, house);
    }
    for (const monument of block.monument ?? []) {
      const [x, z] = this.toScene(monument.x, monument.y), [nx, nz] = this.toScene(monument.x + 1, monument.y);
      shaper.lift = this.ground.height(x, z);
      buildMonument(shaper, { x, z, turn: Math.atan2(nz - z, nx - x) }, monument);
    }
    shaper.lift = 0;
    for (const eatery of block.eateries ?? []) { shaper.lift = this.ground.height(eatery.x, eatery.z); buildEatery(shaper, eatery); }
    shaper.lift = 0;
    const wild = (map) => contains(map, l + CHUNK / 2, t + CHUNK / 2) || [[0, 0], [CHUNK, 0], [CHUNK, CHUNK], [0, CHUNK]].some(([x, y]) => contains(map, l + x, t + y));
    if (this.jungle.some(wild)) this.#jungle(shaper, l, t);
    if (hilly || this.woods.some(({ map }) => contains(map, l + CHUNK / 2, t + CHUNK / 2) || map.some(([x, y]) => x > l && x < l + CHUNK && y > t && y < t + CHUNK))) this.#forest(shaper, l, t, hilly);
    for (const area of block.areas) if (area.kind === AREA_KINDS.indexOf('green')) this.#trees(shaper, area);
    block.mesh = shaper.build(this.material);
    this.root.add(block.mesh);
    (this.standing ??= new Set()).add(block);
  }

  #inside([x, y], area, margin = 0) {
    return Boolean(area) && x > area.west - margin && x < area.east + margin && y > area.north - margin && y < area.south + margin;
  }

  #old(x, y) {
    return Boolean(this.old) && Math.hypot(x - this.old.x, y - this.old.y) < this.old.reach;
  }

  /** A house with painted windows: every wall is two surfaces. */
  #house(shaper, house) {
    const old = this.#old(...centre(house.map)), random = seededRandom(house.index * 7 + 3);
    random();
    // On the hills and in the villages stand small farm houses, without shops.
    const [mx, my] = centre(house.map), rural = this.slope === 'grass' && (this.ground.height(...centre(house.points)) > 0.5 || this.villages.some(({ x, y, reach }) => Math.hypot(x - mx, y - my) < reach));
    const floors = rural ? 1 + Math.round(random()) : house.floors || (old ? 3 + Math.floor(random() * 2.2) : 2 + Math.floor(random() * 3.4));
    const plan = planHouse({ id: house.index + 11, levels: floors, points: house.points });
    const points = facingOut(house.points), { around } = plan, [x, z] = [around.x, around.z];
    if (house.kind === 1 && around.short > 2.5) return this.#temple(shaper, around);
    const brick = old && plan.old, eaves = FLOORS.ground + (floors - 1) * FLOORS.upper, pitched = (brick && plan.pitched && floors < 6) || (rural && plan.around.filled > 0.8 && plan.around.short < 15);
    const color = brick ? tint(0.9 + random() * 0.2) : plan.look === 'plaster' ? plan.color : tint(...[[0.95, 0.86, 0.78], [0.9, 0.72, 0.62], [0.97, 0.95, 0.9], [0.8, 0.86, 0.9], [0.98, 0.88, 0.66]][Math.floor(random() * 5)]);
    const low = color.map((value) => value * 0.66), top = pitched ? eaves : eaves + 0.8, front = brick ? 'oldFront' : 'newFront';
    points.forEach(([ax, az], i) => {
      const [bx, bz] = points[(i + 1) % points.length], length = Math.hypot(bx - ax, bz - az);
      if (length < 0.3) return;
      const wall = (from, to) => [[ax, from, az], [bx, from, bz], [bx, to, bz], [ax, to, az]];
      if (length < 1.5) return shaper.quad(wall(GROUND, top), brick ? 'oldBrick' : 'plaster', color, null, low);
      const bays = Math.max(1, Math.round(length / BAY)), shift = Math.floor(random() * 4);
      const near = this.nearestWay((ax + bx) / 2, (az + bz) / 2), shops = !rural && near && near.far < 9 && random() < 0.85;
      const across = (count) => [[0, 0], [count, 0], [count, 1], [0, 1]].map(([u, v]) => [u + shift / (shops ? 4 : 2), v]);
      shaper.quad(wall(GROUND, FLOORS.ground), shops ? 'shopFront' : front, shops ? tint(1) : color, across(bays / (shops ? 4 : 2)), shops ? tint(0.85) : low);
      if (floors > 1) shaper.quad(wall(FLOORS.ground, eaves), front, color, across(bays / 2).map(([u, v]) => [u, v * (floors - 1)]));
      if (!pitched) shaper.quad(wall(eaves, top), brick ? 'oldBrick' : 'plaster', color);
    });
    if (pitched) return buildGable(shaper, around, eaves, { look: 'oldBrick', color, old: false });
    shaper.floor(points, [], eaves + 0.05, 'stone', tint(0.95, 0.8, 0.7));
    if (around.short > 5 && random() < 0.6) {
      const frame = frameAt(x, z, around.turn);
      shaper.box(frame, 0, eaves, 0, 1.4, 1.1, 1.3, 'plaster', { tint: color, faces: 'fklr' });
      shaper.round(frame, 0, 0, [[0.6, eaves + 1.1], [0.6, eaves + 2.1], [0.05, eaves + 2.4]], 7, 'plain', random() < 0.7 ? tint(0.09) : tint(0.25, 0.4, 0.6));
    }
  }

  /** Dry grass of the mountains, with earth and rock where it is steep. */
  #meadow(shaper, corners, places) {
    const heights = corners.map(([, y]) => y), steep = (Math.max(...heights) - Math.min(...heights)) / CELL, [x, , z] = corners[0], odd = Math.sin(x * 0.31 + z * 0.17) * 0.06 + Math.sin(x * 1.7 + z * 2.3) * 0.03;
    const rock = Math.max(0, Math.min(1, (steep - 0.62) / 0.35));
    shaper.quad(corners, rock > 0.6 ? 'dust' : 'grass', rock > 0.6 ? tint(0.8 + odd, 0.78 + odd, 0.74 + odd) : tint(1.6 + odd + rock * 0.2, 1 + odd - rock * 0.1, 0.85 + odd), places);
  }

  /** A Sherpa house or a lodge: walls of stone or painted white, colourful windows, and a roof of blue, green or red metal. */
  #lodge(shaper, house, below) {
    const random = seededRandom(house.index * 7 + 3), monastery = house.kind === 1;
    random();
    const floors = monastery ? 2 : house.floors || 2 + Math.floor(random() * 1.5), plan = planHouse({ id: house.index + 11, levels: floors, points: house.points }), points = facingOut(house.points), { around } = plan;
    const stones = monastery || random() < 0.4, color = monastery ? tint(0.98, 0.96, 0.92) : [[0.78, 0.76, 0.72], [0.96, 0.94, 0.88], [0.7, 0.68, 0.64], [0.93, 0.88, 0.74], [0.86, 0.9, 0.92]][Math.floor(random() * 5)], low = color.map((value) => value * 0.66);
    const eaves = FLOORS.ground + (floors - 1) * FLOORS.upper, pitched = around.filled > 0.75 && around.short < 18, top = pitched ? eaves : eaves + 0.5;
    points.forEach(([ax, az], i) => {
      const [bx, bz] = points[(i + 1) % points.length], length = Math.hypot(bx - ax, bz - az);
      if (length < 0.3) return;
      const wall = (from, to) => [[ax, from, az], [bx, from, bz], [bx, to, bz], [ax, to, az]];
      shaper.quad(wall(-below, GROUND), 'stone', tint(0.8));
      if (length < 1.5) return shaper.quad(wall(GROUND, top), stones ? 'stone' : 'plaster', color, null, low);
      const bays = Math.max(1, Math.round(length / BAY)), shift = Math.floor(random() * 4), near = this.nearestWay((ax + bx) / 2, (az + bz) / 2), shops = !monastery && near && near.far < 6 && random() < 0.7;
      const across = (count) => [[0, 0], [count, 0], [count, 1], [0, 1]].map(([u, v]) => [u + shift / (shops ? 4 : 2), v]);
      shaper.quad(wall(GROUND, FLOORS.ground), shops ? 'shopFront' : 'newFront', shops ? tint(1) : color, across(bays / (shops ? 4 : 2)), shops ? tint(0.85) : low);
      shaper.quad(wall(FLOORS.ground, eaves), 'newFront', color, across(bays / 2).map(([u, v]) => [u, v * (floors - 1)]));
      // The dark red band below the roof of a monastery.
      if (monastery) for (const [out, from, to, paint] of [[0.06, eaves - 0.75, eaves, tint(0.42, 0.1, 0.09)], [0.1, eaves - 0.86, eaves - 0.74, tint(0.95, 0.72, 0.2)]]) { const [nx, nz] = normal(ax, az, bx, bz).map((value) => value * out); shaper.quad(wall(from, to).map(([x, y, z]) => [x + nx, y, z + nz]), 'plain', paint); }
      if (!pitched) shaper.quad(wall(eaves, top), 'plaster', color);
    });
    const paint = monastery ? tint(0.78, 0.56, 0.16) : [[0.16, 0.4, 0.68], [0.16, 0.4, 0.68], [0.18, 0.5, 0.36], [0.66, 0.2, 0.15], [0.42, 0.46, 0.5]][Math.floor(random() * 5)];
    if (pitched) buildGable(shaper, around, eaves, { look: 'plaster', color, old: false, roof: ['plain', paint] });
    else shaper.floor(points, [], eaves + 0.05, 'stone', tint(0.8));
  }

  /** A small temple with two roofs, as they stand at many corners. Our own design on the real place. */
  #temple(shaper, { x, z, turn, short }) {
    const w = Math.min(short, 9);
    buildTemple(shaper, { x, z, turn }, {
      steps: [[w, 0.45], [w * 0.84, 0.9]], body: w * 0.52, stairs: 'south',
      roofs: [[w * 0.98, 0.9 + w * 0.36, 0.9 + w * 0.62], [w * 0.62, 0.9 + w * 0.72, 0.9 + w * 1.05]],
    });
  }

  #trees(shaper, { points, map, index }) {
    const random = seededRandom(index * 13 + 5), xs = points.map(([x]) => x), zs = points.map(([, z]) => z);
    const [l, r, b, f] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
    const inner = grow(facingOut(points), -2.5);
    for (let i = 0; i < Math.min(70, ((r - l) * (f - b)) / 150); i++) {
      const x = l + random() * (r - l), z = b + random() * (f - b);
      if (!contains(points, x, z) || !contains(inner, x, z) || this.nearestWay(x, z)?.far < 3.5) continue;
      shaper.lift = this.ground.height(x, z);
      (this.alpine ? pine : tree)(shaper, x, z, 3.6 + random() * 3.6, random);
      shaper.lift = 0;
      this.obstacles.add([{ points: [[x - 0.25, z - 0.25], [x + 0.25, z - 0.25], [x + 0.25, z + 0.25], [x - 0.25, z + 0.25]], height: 0.5 }]);
    }
  }

  /** The slopes of a hill are covered with trees, as at Swayambhu. */
  /** Tall trees, bushes and grass as high as a person. The trails and the clearings stay free. */
  #jungle(shaper, left, top) {
    const random = seededRandom(Math.abs(left * 13 + top * 29) + 5);
    for (let i = 0; i < 150; i++) {
      const spot = [left + random() * CHUNK, top + random() * CHUNK], [x, z] = this.toScene(...spot), high = i < 34;
      if (!this.jungle.some((map) => contains(map, ...spot)) || this.obstacles.wet(x, z) || (this.nearestWay(x, z)?.far ?? 99) < (high ? 3.4 : 2) || this.obstacles.near(x, z, high ? 4 : 2)) continue;
      if (high) { tree(shaper, x, z, 7 + random() * 6, random); continue; }
      // A tuft of thin blades that lean to all sides.
      const size = 0.9 + random() * 1.1, color = i % 3 ? [0.34, 0.4, 0.1] : [0.13, 0.3, 0.08];
      for (let blade = 0; blade < 8; blade++) {
        const angle = blade * 0.785 + random(), lean = 0.15 + random() * 0.4, high = size * (0.6 + random() * 0.5), bx = x + Math.cos(angle) * 0.16, bz = z + Math.sin(angle) * 0.16, wx = -Math.sin(angle) * 0.075, wz = Math.cos(angle) * 0.075;
        const shape = [[bx - wx, GROUND, bz - wz], [bx + wx, GROUND, bz + wz], [bx + Math.cos(angle) * lean + wx * 0.2, high, bz + Math.sin(angle) * lean + wz * 0.2], [bx + Math.cos(angle) * lean - wx * 0.2, high, bz + Math.sin(angle) * lean - wz * 0.2]], shade = 0.75 + random() * 0.5;
        for (const side of [shape, [shape[1], shape[0], shape[3], shape[2]]]) shaper.quad(side, 'plain', tint(...color.map((value) => value * shade * 1.35)), null, tint(...color.map((value) => value * shade * 0.6)));
      }
    }
  }

  #forest(shaper, left, top, hilly) {
    const random = seededRandom(Math.abs(left * 31 + top * 17) + 1);
    for (let i = 0; i < 46; i++) {
      const place = [left + random() * CHUNK, top + random() * CHUNK], [x, z] = this.toScene(...place), height = this.ground.height(x, z), wood = this.woods.some(({ map }) => contains(map, ...place));
      // Nobody plants trees on the top, where the temples are.
      if (!wood && (!hilly || height < 2 || this.ground.rest(x, z) < 12) || this.obstacles.wet(x, z) || this.nearestWay(x, z)?.far < 4 || this.obstacles.near(x, z, 2)) continue;
      shaper.lift = height - 0.2;
      (this.alpine ? pine : tree)(shaper, x, z, 5 + random() * 4, random);
    }
    shaper.lift = 0;
  }

  /** A lake with a stone edge, or an island in it. Where the map ends, the lake goes on. */
  #shore(shaper, points, island) {
    const [west, north, east, south] = this.limits, top = island ? 0.16 : 0.07, edge = facingOut(points);
    shaper.at(...centre(points)).floor(points, [], GROUND + (island ? 0.1 : 0.022), island ? 'stone' : 'water');
    edge.forEach((a, i) => {
      const b = edge[(i + 1) % edge.length], [x, y] = this.toMap((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), length = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (length < 0.1 || x < west + 1 || x > east - 1 || y < north + 1 || y > south - 1) return;
      const nx = ((b[1] - a[1]) / length) * 0.55, nz = (-(b[0] - a[0]) / length) * 0.55, turn = [[a, -1], [b, -1], [b, 1], [a, 1]].map(([[px, pz], side]) => [px + nx * side, top, pz + nz * side]);
      shaper.quad(turn, 'stone', tint(0.9)).quad([...turn].reverse(), 'stone', tint(0.9));
      for (const side of [-1, 1]) for (const [one, two] of [[a, b], [b, a]]) shaper.quad([[one, GROUND], [two, GROUND], [two, top], [one, top]].map(([[px, pz], h]) => [px + nx * side, h, pz + nz * side]), 'stone', tint(0.75));
    });
    if (island) {
      // Old trees along the shore, with gaps to look at the lake.
      const random = seededRandom(points.length), middle = centre(points);
      for (let i = 0; i < edge.length; i += 2) {
        const inwards = 0.72 + random() * 0.14, x = middle[0] + (edge[i][0] - middle[0]) * inwards, z = middle[1] + (edge[i][1] - middle[1]) * inwards;
        if (!this.obstacles.near(x, z, 2.6)) tree(shaper, x, z, 5.5 + random() * 2.5, random);
      }
      return;
    }
    // Beyond the edge of the map the water reaches to the hills.
    for (const [[x1, y1], [x2, y2]] of [[[west, north], [west, south]], [[west, north], [east, north]], [[east, south], [west, south]]].filter(([a, b]) => points.some((point, i) => { const p = this.toMap(...point), q = this.toMap(...points[(i + 1) % points.length]); return [0, 1].some((k) => a[k] === b[k] && Math.abs(p[k] - a[k]) < 1 && Math.abs(q[k] - a[k]) < 1); }))) {
      const side = x1 === x2 ? 0 : 1, line = points.map((point) => this.toMap(...point)).filter((p) => Math.abs(p[side] - [x1, y1][side]) < 1).map((p) => p[1 - side]), from = Math.min(...line), to = Math.max(...line), out = (side ? (y1 === north ? -1 : 1) : -1) * 420, at = (along, off) => (side ? [along, y1 + off] : [x1 + off, along]);
      const corners = [at(from, 0), at(to, 0), at(to, out), at(from, out)].map((p) => { const [sx, sz] = this.toScene(...p); return [sx, GROUND + 0.022, sz]; });
      for (const quad of [corners, [...corners].reverse()]) shaper.quad(quad, 'water', tint(1), [[0, 0], [(to - from) / METRES.water, 0], [(to - from) / METRES.water, 420 / METRES.water], [0, 420 / METRES.water]]);
    }
  }

  #buildAreas() {
    const shaper = new Shaper(400);
    for (const { kind, points, index } of this.areas) {
      if (AREA_KINDS[kind] === 'river') continue;
      if (AREA_KINDS[kind] === 'lake' || AREA_KINDS[kind] === 'island') { this.#shore(shaper, points, AREA_KINDS[kind] === 'island'); continue; }
      const water = AREA_KINDS[kind] === 'water';
      shaper.at(...centre(points)).floor(points, [], GROUND + (water ? 0.02 : 0.008) + (index % 4) * 0.002, water ? 'water' : 'grass');
      if (!water) continue;
      // A low wall around every pond, so that nobody falls in.
      const edge = facingOut(points);
      edge.forEach((a, i) => {
        const b = edge[(i + 1) % edge.length];
        for (const [one, two] of [[a, b], [b, a]]) shaper.quad([[one[0], GROUND, one[1]], [two[0], GROUND, two[1]], [two[0], 0.55, two[1]], [one[0], 0.55, one[1]]], 'stone', tint(1), null, tint(0.75));
      });
      this.obstacles.add([{ points, height: 0.5 }]);
    }
    return shaper.build(this.material);
  }
}

export function tree(shaper, x, z, height, random, base = GROUND) {
  const frame = frameAt(x, z, random() * 6), wide = height * (0.26 + random() * 0.1), color = CROWNS[Math.floor(random() * CROWNS.length)];
  shaper.round(frame, 0, 0, [[0.2, base], [0.13, base + height * 0.45]], 5, 'wood', tint(1));
  shaper.round(frame, 0, 0, [[wide * 0.5, base + height * 0.34], [wide, base + height * 0.52]], 7, 'plain', tint(...color.map((value) => value * 0.62)));
  shaper.round(frame, 0, 0, [[wide, base + height * 0.52], [wide * 0.8, base + height * 0.78], [0.02, base + height]], 7, 'plain', tint(...color));
}

/** A pine or a juniper of the mountains. */
function pine(shaper, x, z, height, random) {
  const frame = frameAt(x, z, random() * 6), wide = height * (0.2 + random() * 0.05), shade = 0.8 + random() * 0.4, color = tint(0.16 * shade, 0.3 * shade, 0.17 * shade);
  shaper.round(frame, 0, 0, [[0.18, GROUND], [0.12, height * 0.3]], 5, 'wood', tint(1));
  for (const [from, to, share] of [[0.18, 0.56, 1], [0.42, 0.78, 0.76], [0.64, 1, 0.5]]) shaper.round(frame, 0, 0, [[wide * share, height * from], [wide * share * 0.1, height * to]], 7, 'plain', color);
}

/** A piece of a road or of the river. It reaches a little over its ends, so that curves have no gaps. */
function strip(shaper, { from: [ax, az], to: [bx, bz], along }, width, y, tile, ground = null) {
  const length = Math.hypot(bx - ax, bz - az);
  if (length < 0.05) return;
  const half = width / 2, size = METRES[tile], ux = (bx - ax) / length, uz = (bz - az) / length, over = half * 0.45, [nx, nz] = [-uz * half, ux * half];
  const [u, v, w] = [(along - over) / size, (along + length + over) / size, half / size];
  const corners = [[ax + nx - ux * over, az + nz - uz * over], [bx + nx + ux * over, bz + nz + uz * over], [bx - nx + ux * over, bz - nz + uz * over], [ax - nx - ux * over, az - nz - uz * over]];
  const parts = ground ? Math.ceil(length / 3) : 1, mix = (one, two, share) => one.map((value, i) => value + (two[i] - value) * share);
  for (let i = 0; i < parts; i++) {
    const [f, t] = [i / parts, (i + 1) / parts], [u1, u2] = [u + (v - u) * f, u + (v - u) * t];
    const four = [mix(corners[0], corners[1], f), mix(corners[0], corners[1], t), mix(corners[3], corners[2], t), mix(corners[3], corners[2], f)];
    shaper.quad(four.map(([x, z]) => [x, y + (ground ? ground.height(x, z) + 0.16 : 0), z]), tile, tint(1), [[u1, -w], [u2, -w], [u2, w], [u1, w]]);
  }
}
