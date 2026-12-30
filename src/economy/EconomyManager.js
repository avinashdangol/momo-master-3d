import { GameEvent } from '../core/events.js';
import { PAYMENT } from '../data/config.js';

/** Owns the player's money. Nothing else is allowed to change it. */
export class EconomyManager {
  constructor(bus, startingMoney = PAYMENT.startingMoney) {
    this.bus = bus;
    this.startingMoney = startingMoney;
    this.money = startingMoney;
    bus.on(GameEvent.ORDER_SERVED, ({ total }) => this.earn(total));
  }

  earn(amount) {
    if (!Number.isFinite(amount) || amount < 0) throw new RangeError(`Invalid amount: ${amount}`);
    this.money += amount;
    this.bus.emit(GameEvent.MONEY_CHANGED, { money: this.money, change: amount });
  }

  reset() {
    this.money = this.startingMoney;
    this.bus.emit(GameEvent.MONEY_CHANGED, { money: this.money, change: 0 });
  }
}
