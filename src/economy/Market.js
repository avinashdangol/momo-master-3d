import { GOODS, HAGGLING, KEEPSAKES } from '../data/market.js';

const round = (price) => Math.max(10, Math.round(price / 10) * 10);

/** Talking about a price with a shopkeeper, and everything that was bought. No 3D code. */
export class Market {
  constructor(economy) {
    this.economy = economy;
    this.load();
  }

  load({ souvenirs = [] } = {}) {
    this.owned = new Set(souvenirs.filter((id) => KEEPSAKES.includes(id)));
    this.leave();
  }

  get progress() {
    return { souvenirs: [...this.owned] };
  }

  enter(kind) {
    this.goods = GOODS[kind];
    this.asked = null;
    this.haggled = false;
  }

  leave() {
    this.goods = [];
    this.asked = null;
  }

  /** What does it cost? Returns owned or price. */
  ask(id) {
    const good = this.goods.find((each) => each.id === id);
    if (!good) return null;
    if (this.owned.has(id)) { this.asked = null; return 'owned'; }
    this.asked = good;
    this.haggled = false;
    this.price = round(good.price * HAGGLING.first);
    return 'price';
  }

  /** Asks for a better price. It works once for each thing. */
  haggle() {
    if (!this.asked || this.haggled) return null;
    this.haggled = true;
    this.price = round(this.asked.price * HAGGLING.kind);
    return 'lower';
  }

  /** Returns sold or poor, and the thing. */
  buy() {
    const good = this.asked;
    if (!good) return null;
    if (!this.economy.spend(this.price)) return { answer: 'poor', good };
    if (good.use !== 'eat') this.owned.add(good.id);
    this.asked = null;
    return { answer: 'sold', good };
  }
}
