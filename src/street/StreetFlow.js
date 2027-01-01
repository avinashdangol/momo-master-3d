/**
 * Moves things along lanes: vehicles on the road, people on the pavement.
 * Nothing overtakes. Whoever catches up slows down and follows.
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
    this.lanes = lanes.map((lane) => ({ ...lane, wait: random() * lane.pause[0], items: [] }));
    // Start with a street that is already busy.
    for (let i = 0; i < 100; i++) this.update(0.2);
  }

  get items() {
    return this.lanes.flatMap(({ items }) => items);
  }

  update(delta) {
    if (delta <= 0) return;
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
      item.x = lane.direction * (travelled - this.edge);
      ahead = item;
    }
    lane.items = lane.items.filter((item) => item.travelled < this.edge * 2);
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
    lane.items.push({
      id: this.#nextId++, variant, z: lane.z, direction: lane.direction,
      travelled: 0, x: -lane.direction * this.edge, speed: variant.speed,
    });
    const [from, to] = lane.pause;
    lane.wait = from + this.random() * (to - from);
  }
}
