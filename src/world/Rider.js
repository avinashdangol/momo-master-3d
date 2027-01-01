/** The front and the back wheel are kept out of walls, `HALF` metres before and behind the middle. */
const HALF = 0.55, RADIUS = 0.36, LONGEST_STEP = 0.15;
/** Somebody is in the way: this close ahead, and this far to the side. In metres. */
const AHEAD = 3.4, ASIDE = 0.85, CAREFUL = 0.9;

const clamp = (value, from, to) => Math.max(from, Math.min(to, value));

/** How a bicycle or a scooter moves through the streets. Contains no 3D code. `turn` is as in Walker. */
export class Rider {
  constructor(obstacles) {
    this.obstacles = obstacles;
    this.place(0, 0, 0);
  }

  place(x, z, turn, ride = this.ride) {
    Object.assign(this, { x, z, turn, ride, speed: 0, steer: 0, careful: false });
    [this.x, this.z] = this.#free(x, z);
  }

  /** Both wheels push the middle away from a wall. */
  #free(x, z) {
    const dx = Math.sin(this.turn) * HALF, dz = Math.cos(this.turn) * HALF;
    for (let round = 0; round < 6; round++) {
      let moved = 0;
      for (const end of [1, -1]) {
        const [fx, fz] = this.obstacles.free(x + dx * end, z + dz * end, RADIUS);
        const px = fx - x - dx * end, pz = fz - z - dz * end;
        [x, z] = [x + px, z + pz];
        moved += Math.hypot(px, pz);
      }
      if (moved < 1e-4) break;
    }
    return [x, z];
  }

  /** `gas` and `right` are wishes from -1 to 1. `people` are places that must not be run over. */
  update(delta, { gas = 0, right = 0 }, people = []) {
    if (delta <= 0) return;
    const { top, back, pull, brake, turning } = this.ride;
    const sin = Math.sin(this.turn), cos = Math.cos(this.turn);
    this.careful = this.speed > 0.2 && people.some(({ x, z }) => {
      const ahead = (x - this.x) * sin + (z - this.z) * cos, aside = (x - this.x) * cos - (z - this.z) * sin;
      return ahead > 0 && ahead < AHEAD + this.speed * 0.35 && Math.abs(aside) < ASIDE;
    });
    const wish = gas >= 0 ? gas * top : gas * back, goal = this.careful ? Math.min(wish, CAREFUL) : wish;
    const slowing = Math.abs(goal) < Math.abs(this.speed) || goal * this.speed < 0;
    // Without gas it rolls out. With the brake, or for somebody in the way, it stops quickly.
    const change = (slowing ? (gas < 0 || this.careful ? brake : 2.6) : pull) * delta;
    this.speed += clamp(goal - this.speed, -change, change);
    this.steer += (clamp(right, -1, 1) - this.steer) * (1 - Math.exp(-8 * delta));
    // Turning needs movement. At high speed the curves are wider.
    const fast = Math.abs(this.speed), grip = (fast / (fast + 0.9)) * (1 - 0.45 * Math.min(1, fast / top));
    this.turn -= this.steer * turning * grip * Math.sign(this.speed) * delta;
    const steps = Math.max(1, Math.ceil((fast * delta) / LONGEST_STEP)), part = (this.speed * delta) / steps;
    const [fromX, fromZ] = [this.x, this.z];
    for (let i = 0; i < steps; i++) [this.x, this.z] = this.#free(this.x + Math.sin(this.turn) * part, this.z + Math.cos(this.turn) * part);
    // A wall takes the speed away.
    const covered = ((this.x - fromX) * Math.sin(this.turn) + (this.z - fromZ) * Math.cos(this.turn)) / delta;
    if (Math.abs(covered) < fast * 0.9) this.speed = Math.sign(this.speed) * Math.max(0, Math.abs(covered)) * 0.9;
  }
}
