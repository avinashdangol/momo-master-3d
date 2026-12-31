import { GameEvent } from '../core/events.js';
import { PAYMENT } from '../data/config.js';

/** Owns the player's money and counts plates. Nothing else is allowed to change them. */
export class EconomyManager {
  constructor(bus) {
    this.bus = bus;
    this.#set({});
    bus.on(GameEvent.CUSTOMER_PAID, ({ total, stars }) => {
      this.platesServed += 1;
      if (stars === 3) this.perfectPlates += 1;
      this.earn(total);
    });
    bus.on(GameEvent.ORDER_CANCELLED, () => { this.customersLost += 1; });
  }

  earn(amount) {
    if (!Number.isFinite(amount) || amount < 0) throw new RangeError(`Invalid amount: ${amount}`);
    this.money += amount;
    this.bus.emit(GameEvent.MONEY_CHANGED, { money: this.money, change: amount });
  }

  /** Starts from saved progress, or from the beginning when there is none. */
  load(progress = {}) {
    this.#set(progress);
    this.bus.emit(GameEvent.MONEY_CHANGED, { money: this.money, change: 0 });
  }

  get progress() {
    const { money, platesServed, perfectPlates, customersLost } = this;
    return { money, platesServed, perfectPlates, customersLost };
  }

  #set({ money = PAYMENT.startingMoney, platesServed = 0, perfectPlates = 0, customersLost = 0 }) {
    Object.assign(this, { money, platesServed, perfectPlates, customersLost });
  }
}
