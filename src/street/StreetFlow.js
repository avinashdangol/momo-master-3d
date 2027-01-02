/**
 * Moves things along lanes: vehicles on the road, people on the pavement.
 * Nothing overtakes. Whoever catches up slows down and follows.
 * A lane is straight, with a `z` and a `direction`, or a way along `points`, which are [x, z].
 */
export class StreetFlow {
  #nextId = 1;

  /** `variants` need a speed and a length. Each one is on the street at most once at a time. */
  constructor(lanes, variants, edge, random = Math.random) {
    this.variants = variants;
    this.edge = edge;
    this.random = random;
    /** The most that may be on the street at once. Slow devices lower it. */
    this.limit = Infinity;
    this.closed = false;
    this.lanes = lanes.map((lane) => ({ ...lane, length: lane.points ? length(lane.points) : edge * 2, wait: random() * lane.pause[0], items: [] }));
    // Start with a street that is already busy.
    const longest = Math.max(...this.lanes.map((lane) => lane.length));
    for (let i = 0; i < Math.max(100, longest * 4); i++) this.update(0.2);
  }

  get items() {
    return this.lanes.flatMap(({ items }) => items);
  }

  /** Nothing comes along a closed street. */
  close(closed) {
    this.closed = closed;
    if (closed) for (const lane of this.lanes) lane.items = [];
  }

  update(delta) {
    if (delta <= 0 || this.closed) return;
    for (const lane of this.lanes) {
      this.#move(lane, delta);
      lane.wait -= delta;
      if (lane.wait <= 0) this.#enter(lane);
    }
  }

  /** Items are ordered from the front of the lane to the back. */
  #move(lane, delta) {
    let ahead = null;
    for (const item of lane.items) {
      let travelled = item.travelled + item.variant.speed * delta;
      if (ahead) travelled = Math.max(item.travelled, Math.min(travelled, this.#behind(lane, ahead, item.variant)));
      item.speed = (travelled - item.travelled) / delta;
      item.travelled = travelled;
      this.#place(lane, item);
      ahead = item;
    }
    lane.items = lane.items.filter((item) => item.travelled < lane.length);
  }

  /** `angle` is the direction in which it moves, 0 is along +z. */
  #place(lane, item) {
    if (!lane.points) {
      item.x = lane.direction * (item.travelled - this.edge);
      return;
    }
    let left = item.travelled, i = 1;
    const { points } = lane, size = (at) => Math.hypot(points[at][0] - points[at - 1][0], points[at][1] - points[at - 1][1]);
    while (i < points.length - 1 && left > size(i)) left -= size(i++);
    const [ax, az] = points[i - 1], [bx, bz] = points[i], share = left / size(i);
    item.x = ax + (bx - ax) * share;
    item.z = az + (bz - az) * share;
    item.direction = bx > ax ? 1 : -1;
    const angle = Math.atan2(bx - ax, bz - az);
    // Turns a corner little by little.
    item.angle = item.angle === undefined ? angle : item.angle + Math.atan2(Math.sin(angle - item.angle), Math.cos(angle - item.angle)) * 0.12;
  }

  #behind(lane, ahead, variant) {
    return ahead.travelled - (ahead.variant.length + variant.length) / 2 - lane.gap;
  }

  #enter(lane) {
    if (this.items.length >= this.limit) return;
    const busy = new Set(this.items.map(({ variant }) => variant));
    const free = this.variants.filter((variant) => !busy.has(variant));
    if (!free.length) return;
    const variant = free[Math.floor(this.random() * free.length)];
    const last = lane.items.at(-1);
    if (last && this.#behind(lane, last, variant) < 0) return; // The entrance is blocked. Try again next time.
    const item = {
      id: this.#nextId++, variant, z: lane.z, direction: lane.direction,
      travelled: 0, speed: variant.speed, angle: lane.points ? undefined : (lane.direction * Math.PI) / 2,
    };
    this.#place(lane, item);
    lane.items.push(item);
    const [from, to] = lane.pause;
    lane.wait = from + this.random() * (to - from);
  }
}

const length = (points) => points.slice(1).reduce((sum, [x, z], i) => sum + Math.hypot(x - points[i][0], z - points[i][1]), 0);
