import { GameEvent } from '../core/events.js';
import { REST } from '../data/rides.js';

/** Whoever has rested is friendlier, and guests notice: their tips are higher for a while. */
export class Rest {
  constructor(bus) {
    this.load();
    bus.on(GameEvent.CUSTOMER_PAID, () => { this.guests = Math.max(0, this.guests - 1); });
  }

  load({ restedGuests = 0 } = {}) {
    this.guests = Math.min(REST.most, restedGuests);
    this.startDay();
  }

  /** Every place helps once a day. */
  startDay() {
    this.visited = new Set();
  }

  /** Returns true when the rest brought something new. */
  relax(place, guests = REST.guests) {
    if (this.visited.has(place)) return false;
    this.visited.add(place);
    this.guests = Math.min(REST.most, this.guests + guests);
    return true;
  }

  /** Something good from the market is a very short rest. */
  snack() {
    this.guests = Math.min(REST.most, this.guests + 1);
  }

  get tips() {
    return this.guests > 0 ? REST.tips : 1;
  }

  get progress() {
    return { restedGuests: this.guests };
  }
}
