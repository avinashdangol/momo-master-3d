import { LANE_KINDS, LANES } from '../world/cityFile.js';

const key = ([x, z]) => `${Math.round(x)}:${Math.round(z)}`;
/** In metres: how near and how far from the player somebody may appear, in front and behind, and where they are forgotten. */
const AHEAD = [55, 95], BEHIND = [24, 60], GONE = 115;

/**
 * People or vehicles on the real lanes of the city, always around the player. Whoever comes to the end of a
 * lane goes on along the next one. It has the same `items` as StreetFlow. Contains no 3D code.
 */
export class CityFlow {
  /** `variants` need a speed, a length and `least`, the width of the narrowest lane they use. `aside` is how far from the middle they keep. */
  constructor(city, variants, { most, aside, random = Math.random }) {
    Object.assign(this, { city, variants, most, aside, random, items: [], limit: Infinity, id: 1e6, wait: 0 });
    // Lanes that meet share a corner.
    this.corners = new Map();
    for (const line of city.lanes) line.points.forEach((point, i) => {
      const name = key(point);
      if (!this.corners.has(name)) this.corners.set(name, []);
      this.corners.get(name).push([line, i]);
    });
  }

  /** Where the player is, and where they look. */
  follow(x, z, turn) {
    this.player = { x, z, turn };
  }

  clear() {
    this.items = [];
  }

  update(delta) {
    const { player } = this;
    if (!player || delta <= 0) return;
    for (const item of this.items) this.#move(item, delta);
    this.items = this.items.filter(({ x, z }) => Math.hypot(x - player.x, z - player.z) < GONE);
    this.wait -= delta;
    if (this.wait > 0 || this.items.length >= Math.min(this.most, this.limit)) return;
    this.wait = 0.15;
    this.#enter();
  }

  #enter() {
    const { player, random } = this, turned = (random() * 2 - 1) * Math.PI, [from, to] = Math.abs(turned) < 1.3 ? AHEAD : BEHIND;
    const far = from + random() * (to - from), x = player.x + Math.sin(player.turn + turned) * far, z = player.z + Math.cos(player.turn + turned) * far;
    const free = this.variants.filter((variant) => !this.items.some((item) => item.variant === variant)), variant = free[Math.floor(random() * free.length)];
    const way = variant && this.city.nearestWay(x, z, (line) => this.#fits(line, variant));
    if (!way || way.far > 20) return;
    const { line, from: start } = way.piece, next = line.points.findIndex((point, i) => i > 0 && onPart(line.points[i - 1], point, start));
    if (next < 1) return;
    const forth = random() < 0.5, item = { id: this.id++, variant, line, next: forth ? next : next - 1, step: forth ? 1 : -1, mx: start[0], mz: start[1], speed: variant.speed };
    this.#place(item);
    const { x: ix, z: iz } = item, away = Math.hypot(ix - player.x, iz - player.z);
    if (away < BEHIND[0] - 4 || this.items.some((other) => Math.hypot(other.x - ix, other.z - iz) < 5)) return;
    this.items.push(item);
  }

  #fits({ kind }, { least = 0, most = Infinity }) {
    const [width] = LANES[LANE_KINDS[kind]];
    return width >= least && width <= most && LANE_KINDS[kind] !== 'steps';
  }

  #move(item, delta) {
    item.speed += ((this.#blocked(item) ? 0 : item.variant.speed) - item.speed) * Math.min(1, delta * 4);
    let left = item.speed * delta;
    for (let round = 0; round < 6 && left > 0; round++) {
      const [x, z] = item.line.points[item.next], dx = x - item.mx, dz = z - item.mz, length = Math.hypot(dx, dz);
      if (length > left) {
        item.mx += (dx / length) * left;
        item.mz += (dz / length) * left;
        break;
      }
      left -= length;
      [item.mx, item.mz] = [x, z];
      this.#turn(item);
    }
    this.#place(item);
  }

  /** At a corner: straight on, or into another lane. At a dead end, back again. */
  #turn(item) {
    const { line, next, step } = item, end = !line.points[next + step];
    if (!end && this.random() > 0.25) { item.next += step; return; }
    const ways = (this.corners.get(key(line.points[next])) ?? []).filter(([other]) => other !== line && this.#fits(other, item.variant))
      .flatMap(([other, i]) => [1, -1].filter((way) => other.points[i + way]).map((way) => ({ line: other, next: i + way, step: way })));
    if (ways.length) Object.assign(item, ways[Math.floor(this.random() * ways.length)]);
    else if (!end) item.next += step;
    else Object.assign(item, { step: -step, next: next - step });
  }

  /** Beside the middle of the lane. Nepal drives on the left. */
  #place(item) {
    const [x, z] = item.line.points[item.next], dx = x - item.mx, dz = z - item.mz, length = Math.hypot(dx, dz);
    if (length > 0.01) {
      const angle = Math.atan2(dx, dz), turned = item.angle === undefined ? 0 : Math.atan2(Math.sin(angle - item.angle), Math.cos(angle - item.angle));
      item.angle = item.angle === undefined ? angle : item.angle + turned * 0.14;
    }
    const aside = this.aside(LANES[LANE_KINDS[item.line.kind]][0], item) * (item.id % 2 && !item.variant.engine && item.variant.who ? -1 : 1);
    item.x = item.mx + Math.cos(item.angle ?? 0) * aside;
    item.z = item.mz - Math.sin(item.angle ?? 0) * aside;
    item.y = this.city.ground.height(item.x, item.z);
    item.direction = Math.sin(item.angle ?? 0) >= 0 ? 1 : -1;
  }

  /** Somebody is right in front: the player, or the next one in the lane. */
  #blocked({ x, z, angle, variant, id }) {
    const sin = Math.sin(angle), cos = Math.cos(angle), close = (other, length) => {
      const dx = other.x - x, dz = other.z - z, ahead = dx * sin + dz * cos;
      return ahead > 0 && ahead < (variant.length + length) / 2 + 1.3 && Math.abs(dx * cos - dz * sin) < 1.1;
    };
    return close(this.player, 0.8) || this.items.some((other) => other.id < id && close(other, other.variant.length));
  }
}

/** Whether a place lies on the line between two corners. */
function onPart([ax, az], [bx, bz], [x, z]) {
  const length = Math.hypot(bx - ax, bz - az) || 1, along = ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / length;
  return along > -0.05 && along < length + 0.05 && Math.abs((x - ax) * (bz - az) - (z - az) * (bx - ax)) / length < 0.1;
}
