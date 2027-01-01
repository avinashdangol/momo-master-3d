/** Metres per second. */
export const PACE = { walk: 2.1, run: 4.9 };
const RADIUS = 0.34, EAGER = 9, TURNING = 10;
/** Long steps are split, so that nobody runs through a thin wall. */
const LONGEST_STEP = 0.15;

/** How the owner moves through the streets. Contains no 3D code. */
export class Walker {
  constructor(obstacles) {
    this.obstacles = obstacles;
    this.place(0, 0, 0);
  }

  /** `turn` 0 looks along +z, as the people in this game do. */
  place(x, z, turn) {
    Object.assign(this, { x, z, turn, vx: 0, vz: 0, speed: 0 });
  }

  /**
   * `right` and `ahead` are wishes from -1 to 1, seen from the camera. `view` is the direction
   * in which the camera looks.
   */
  update(delta, { right = 0, ahead = 0, run = false, view = 0 }) {
    if (delta <= 0) return;
    const wish = Math.min(1, Math.hypot(right, ahead)), pace = wish * (run ? PACE.run : PACE.walk);
    const angle = view - Math.atan2(right, ahead), share = 1 - Math.exp(-EAGER * delta);
    this.vx += (Math.sin(angle) * pace - this.vx) * share;
    this.vz += (Math.cos(angle) * pace - this.vz) * share;
    const steps = Math.max(1, Math.ceil((Math.hypot(this.vx, this.vz) * delta) / LONGEST_STEP)), [fromX, fromZ] = [this.x, this.z];
    for (let i = 0; i < steps; i++) [this.x, this.z] = this.obstacles.free(this.x + (this.vx * delta) / steps, this.z + (this.vz * delta) / steps, RADIUS);
    // What was really covered: nobody walks on the spot against a wall.
    this.speed = Math.hypot(this.x - fromX, this.z - fromZ) / delta;
    if (wish < 0.05) return;
    const difference = Math.atan2(Math.sin(angle - this.turn), Math.cos(angle - this.turn));
    this.turn += difference * (1 - Math.exp(-TURNING * delta));
  }
}
