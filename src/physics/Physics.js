/** Real gravity makes small things look too fast on screen, so it is a little weaker here. */
export const GRAVITY = 7;
const STEP = 1 / 120;
const RESTING_SPEED = 0.12;

/** The speed needed to fly from one point to another in `seconds`. */
export function throwSpeed(from, to, seconds) {
  return {
    x: (to.x - from.x) / seconds,
    y: (to.y - from.y) / seconds + (GRAVITY * seconds) / 2,
    z: (to.z - from.z) / seconds,
  };
}

/**
 * Small solid balls that fall, bounce, roll, push each other apart and stay in bowls.
 * No 3D code in here: a view reads `position` and `spin` of every body.
 */
export class Physics {
  #rest = 0;

  /** `floorAt(x, z)` returns the height of whatever is below that point. */
  constructor(floorAt = () => 0) {
    this.floorAt = floorAt;
    this.bodies = [];
  }

  get busy() {
    return this.bodies.length > 0;
  }

  /** `bowl` is the ball that fits in the bowl: its middle and radius. Below its middle a body cannot leave it. */
  add({ position, velocity, radius, bounce = 0.4, grip = 3, life = 2, bowl = null, delay = 0 }) {
    const body = { position: { ...position }, velocity: { ...velocity }, spin: 0, radius, bounce, grip, life, bowl, age: -delay };
    this.bodies.push(body);
    return body;
  }

  clear() {
    this.bodies = [];
    this.#rest = 0;
  }

  update(delta) {
    // Always the same small steps, so the result does not depend on the frame rate.
    this.#rest = Math.min(this.#rest + delta, 0.25);
    while (this.#rest >= STEP) {
      this.#rest -= STEP;
      for (const body of this.bodies) this.#move(body);
      this.#separate();
    }
    this.bodies = this.bodies.filter(({ age, life }) => age < life);
  }

  #move(body) {
    body.age += STEP;
    if (body.age < 0) return;
    const { position: p, velocity: v, radius, bounce, bowl } = body;
    v.y -= GRAVITY * STEP;
    p.x += v.x * STEP;
    p.y += v.y * STEP;
    p.z += v.z * STEP;
    body.spin += Math.hypot(v.x, v.z) * STEP / radius;

    if (bowl && p.y < bowl.y) {
      const dx = p.x - bowl.x, dy = p.y - bowl.y, dz = p.z - bowl.z;
      const distance = Math.hypot(dx, dy, dz), most = bowl.radius - radius;
      if (distance > most) this.#hit(body, -dx / distance, -dy / distance, -dz / distance, distance - most);
      return;
    }
    const floor = this.floorAt(p.x, p.z) + radius;
    // Something thrown at the side of a table falls past it. It is not lifted on top.
    if (p.y < floor && p.y > floor - 0.25) this.#hit(body, 0, 1, 0, floor - p.y);
    else if (p.y < radius) this.#hit(body, 0, 1, 0, radius - p.y);
    if (v.y === 0 && Math.hypot(v.x, v.z) < RESTING_SPEED) v.x = v.z = 0;
  }

  /** Bounces off a surface with the given direction, after moving out of it. */
  #hit({ position: p, velocity: v, bounce, grip }, nx, ny, nz, depth) {
    p.x += nx * depth;
    p.y += ny * depth;
    p.z += nz * depth;
    const into = v.x * nx + v.y * ny + v.z * nz;
    if (into >= 0) return;
    // Very soft hits do not bounce, otherwise nothing would ever lie still.
    const push = into > -0.35 ? -into : -into * (1 + bounce);
    v.x += nx * push;
    v.y += ny * push;
    v.z += nz * push;
    const slow = Math.max(0, 1 - grip * STEP);
    v.x *= slow;
    v.z *= slow;
  }

  #separate() {
    for (let i = 0; i < this.bodies.length; i++) for (let j = i + 1; j < this.bodies.length; j++) {
      const a = this.bodies[i], b = this.bodies[j];
      if (a.age < 0 || b.age < 0) continue;
      const dx = b.position.x - a.position.x, dy = b.position.y - a.position.y, dz = b.position.z - a.position.z;
      const distance = Math.hypot(dx, dy, dz), overlap = a.radius + b.radius - distance;
      if (overlap <= 0 || distance === 0) continue;
      const nx = dx / distance, ny = dy / distance, nz = dz / distance;
      const closing = (b.velocity.x - a.velocity.x) * nx + (b.velocity.y - a.velocity.y) * ny + (b.velocity.z - a.velocity.z) * nz;
      const push = closing < 0 ? (-closing * (1 + Math.min(a.bounce, b.bounce))) / 2 : 0;
      for (const [body, side] of [[a, -1], [b, 1]]) {
        body.position.x += side * nx * overlap / 2;
        body.position.y += side * ny * overlap / 2;
        body.position.z += side * nz * overlap / 2;
        body.velocity.x += side * nx * push;
        body.velocity.y += side * ny * push;
        body.velocity.z += side * nz * push;
      }
    }
  }
}

/** Something hanging on a short cord. Wind and passing traffic push it. */
export class Pendulum {
  constructor(length, damping = 0.55) {
    this.length = length;
    this.damping = damping;
    this.angle = 0;
    this.speed = 0;
  }

  update(delta, push = 0) {
    for (let left = Math.min(delta, 0.25); left > 0; left -= STEP) {
      const step = Math.min(left, STEP);
      this.speed += (push - (GRAVITY / this.length) * Math.sin(this.angle) - this.damping * this.speed) * step;
      this.angle += this.speed * step;
    }
  }
}
