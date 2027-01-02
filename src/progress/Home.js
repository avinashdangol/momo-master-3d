/** Where the owner lives: a door somewhere in Kathmandu, in map metres. Contains no 3D code. */
export class Home {
  constructor() {
    this.load();
  }

  load({ home = null } = {}) {
    this.door = Array.isArray(home) && home.length === 3 && home.every(Number.isFinite) && Math.hypot(home[0], home[1]) < 5000 ? home : null;
  }

  /** `turn` is the direction in which one looks when coming out. */
  move(x, y, turn) {
    this.door = [x, y, turn].map((value) => Math.round(value * 100) / 100);
  }

  get progress() {
    return { home: this.door };
  }
}
