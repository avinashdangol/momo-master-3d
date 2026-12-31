import { DAY } from '../data/day.js';

/** Repeatable chance, so that a day has the same weather after reloading the page. */
const chance = (day) => {
  const x = Math.sin(day * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};

export const festivalOn = (day, config = DAY) => config.festivals[((day - 1) % config.yearDays) + 1] ?? null;
/** The first day is always dry, and festivals too. */
export const rainsOn = (day, config = DAY) => day > 1 && !festivalOn(day, config) && chance(day) < config.rainChance;

/** Time, weather and festivals. Knows nothing about how they look. */
export class DayClock {
  constructor(config = DAY) {
    this.config = config;
    this.start(1);
  }

  start(day) {
    this.day = day;
    this.hour = this.config.opens;
    this.festival = festivalOn(day, this.config);
    this.raining = rainsOn(day, this.config);
  }

  update(delta) {
    this.hour = Math.min(this.config.closes, this.hour + delta / this.config.secondsPerHour);
  }

  get closed() {
    return this.hour >= this.config.closes;
  }

  /** The very first lunch is calm, so that a new player can learn. */
  get rush() {
    return this.config.rushHours.some(([from, to], i) => this.hour >= from && this.hour < to && (this.day > 1 || i > 0));
  }

  get tips() {
    return (this.rush ? this.config.rushTips : 1) * (this.festival ? this.config.festivalTips : 1);
  }

  /** Such as 14:20. The minutes move in tens, so the number does not flicker. */
  get text() {
    const minutes = Math.floor((this.hour % 1) * 6 + 1e-6) * 10;
    return `${Math.floor(this.hour + 1e-9)}:${String(minutes).padStart(2, '0')}`;
  }
}
