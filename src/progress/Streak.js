import { GameEvent } from '../core/events.js';
import { STREAK } from '../data/goals.js';

/** Counts perfect plates in a row. A lesser plate or a lost customer ends the row. */
export class Streak {
  constructor(bus) {
    this.load();
    bus.on(GameEvent.ORDER_SERVED, ({ stars }) => {
      this.count = stars === 3 ? this.count + 1 : 0;
      this.best = Math.max(this.best, this.count);
    });
    bus.on(GameEvent.ORDER_CANCELLED, () => { this.count = 0; });
  }

  load({ streak = 0, bestStreak = 0 } = {}) {
    this.count = streak;
    this.best = Math.max(streak, bestStreak);
  }

  /** What the row adds to the tip of the plate that was just served. */
  get tip() {
    return Math.min(STREAK.most, Math.max(0, this.count - 1) * STREAK.tip);
  }

  get progress() {
    return { streak: this.count, bestStreak: this.best };
  }
}
