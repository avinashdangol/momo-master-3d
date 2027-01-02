/** How high the ground is. Everything is flat except for hills. No 3D code. */
export class Ground {
  /** `hills` are round: flat within `top` metres of the middle, down to zero at `foot`. */
  constructor(hills = []) {
    this.hills = hills;
  }

  height(x, z) {
    let most = 0;
    for (const hill of this.hills) {
      const far = Math.hypot(x - hill.x, z - hill.z);
      if (far >= hill.foot) continue;
      const share = Math.min(1, (hill.foot - far) / (hill.foot - hill.top));
      most = Math.max(most, hill.height * share * share * (3 - 2 * share));
    }
    return most;
  }

  /** How far below the top of its hill a place is, in metres. */
  rest(x, z) {
    return Math.min(Infinity, ...this.hills.filter((hill) => Math.hypot(x - hill.x, z - hill.z) < hill.foot).map((hill) => hill.height - this.height(x, z)));
  }

  /** Whether the ground is uneven within `reach` metres. */
  rises(x, z, reach = 0) {
    return this.hills.some((hill) => Math.hypot(x - hill.x, z - hill.z) < hill.foot + reach);
  }
}
