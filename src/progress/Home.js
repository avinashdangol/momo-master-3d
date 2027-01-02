const isDoor = (door) => Array.isArray(door) && door.length === 3 && door.every(Number.isFinite) && Math.hypot(door[0], door[1]) < 5000;

/** Where the owner lives: a door in every city, in map metres. Contains no 3D code. */
export class Home {
  constructor() {
    /** The city one is in. */
    this.city = 'kathmandu';
    this.load();
  }

  load({ home = null, homes = {} } = {}) {
    this.doors = Object.fromEntries(Object.entries({ ...homes, kathmandu: home }).filter(([, door]) => isDoor(door)));
  }

  get door() {
    return this.doors[this.city] ?? null;
  }

  /** `turn` is the direction in which one looks when coming out. */
  move(x, y, turn) {
    this.doors[this.city] = [x, y, turn].map((value) => Math.round(value * 100) / 100);
  }

  /** The home in Kathmandu was there first, so it keeps its own name in saved games. */
  get progress() {
    const { kathmandu = null, ...homes } = this.doors;
    return { home: kathmandu, ...(Object.keys(homes).length && { homes }) };
  }
}
