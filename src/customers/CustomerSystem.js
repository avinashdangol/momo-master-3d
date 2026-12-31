import { GameEvent } from '../core/events.js';
import { addService } from '../cooking/scoring.js';
import { CUSTOMERS } from '../data/config.js';
import { CUSTOMER_LOOKS, CUSTOMER_NAMES, CUSTOMER_TYPES } from '../data/customers.js';

export const CustomerState = Object.freeze({
  ARRIVING: 'arriving',
  ORDERING: 'ordering',
  WAITING: 'waiting',
  RECEIVING: 'receiving',
  SEATING: 'seating',
  EATING: 'eating',
  PAYING: 'paying',
  LEAVING: 'leaving',
  GONE: 'gone',
});
const S = CustomerState;

/** Steps that simply take time, and what follows them. */
const NEXT = {
  [S.ARRIVING]: S.ORDERING,
  [S.ORDERING]: S.WAITING,
  [S.RECEIVING]: S.SEATING,
  [S.SEATING]: S.EATING,
  [S.EATING]: S.PAYING,
  [S.PAYING]: S.LEAVING,
  [S.LEAVING]: S.GONE,
};

/**
 * Everybody visiting the stall. One customer at a time is at the counter, while earlier
 * customers may still be eating at the table. No 3D code.
 */
export class CustomerSystem {
  #lastType = null;
  #nextId = 1;

  constructor(bus, { config = CUSTOMERS, random = Math.random } = {}) {
    this.bus = bus;
    this.config = config;
    this.random = random;
    this.stop();
  }

  /** `platesServed` decides whether the player still gets extra learning time. */
  start(platesServed = 0) {
    this.stop();
    this.platesServed = platesServed;
    this.open = true;
  }

  stop() {
    this.open = false;
    this.visits = [];
    /** The visit at the counter, or null. */
    this.current = null;
    this.gap = 0;
  }

  /** Hands over a plate. Returns true if somebody was waiting for it. */
  serve(plateResult) {
    const visit = this.current;
    if (visit?.state !== S.WAITING) return false;
    visit.result = addService(plateResult, visit.customer.type, this.patienceLeft, this.config);
    this.platesServed += 1;
    this.#goTo(visit, S.RECEIVING);
    return true;
  }

  update(delta) {
    if (!this.open) return;
    for (const visit of [...this.visits]) this.#step(visit, delta);
    if (this.current) return;
    this.gap += delta;
    if (this.gap >= this.config.seconds.gap) this.#welcomeNext();
  }

  get patienceLeft() {
    if (this.current?.state !== S.WAITING) return 1;
    return Math.max(0, 1 - this.current.timer / this.current.customer.patienceSeconds);
  }

  /** 0 to 1 through a visit's current step. */
  progress(visit) {
    return Math.min(1, visit.timer / (this.config.seconds[visit.state] ?? 1));
  }

  #step(visit, delta) {
    visit.timer += delta;
    if (visit.state === S.WAITING) {
      if (visit.timer < visit.customer.patienceSeconds) return;
      this.bus.emit(GameEvent.ORDER_CANCELLED, { visit });
      this.#goTo(visit, S.LEAVING);
    } else if (visit.timer >= this.config.seconds[visit.state]) {
      if (visit.state === S.RECEIVING) {
        const seat = this.#freeSeat();
        if (seat === null) return; // Waits at the counter until somebody gets up.
        visit.seat = seat;
      }
      this.#goTo(visit, NEXT[visit.state]);
    }
  }

  #freeSeat() {
    for (let seat = 0; seat < this.config.seats; seat++) {
      if (!this.visits.some((visit) => visit.seat === seat)) return seat;
    }
    return null;
  }

  #pick(list) {
    return list[Math.floor(this.random() * list.length)];
  }

  #welcomeNext() {
    // Never the same type twice in a row, and never a name that is already here.
    const type = this.#pick(CUSTOMER_TYPES.filter((candidate) => candidate !== this.#lastType));
    const names = CUSTOMER_NAMES.filter((name) => !this.visits.some(({ customer }) => customer.name === name));
    this.#lastType = type;
    const learning = this.platesServed < this.config.learningPlates ? this.config.learningPatience : 1;
    const customer = {
      type,
      name: this.#pick(names),
      look: Object.fromEntries(Object.entries(CUSTOMER_LOOKS).map(([part, options]) => [part, this.#pick(options)])),
      patienceSeconds: type.patienceSeconds * learning,
      recipeId: 'veg_momo',
    };
    const visit = { id: this.#nextId++, customer, state: null, timer: 0, result: null, seat: null };
    this.visits.push(visit);
    this.current = visit;
    this.#goTo(visit, S.ARRIVING);
  }

  #goTo(visit, state) {
    visit.previous = visit.state;
    visit.state = state;
    visit.timer = 0;
    if (visit === this.current && (state === S.SEATING || state === S.LEAVING)) {
      this.current = null;
      this.gap = 0;
    }
    if (state === S.GONE) this.visits = this.visits.filter((other) => other !== visit);
    this.bus.emit(GameEvent.CUSTOMER_STATE_CHANGED, { visit, state });
    if (state === S.WAITING) this.bus.emit(GameEvent.ORDER_PLACED, { visit });
    if (state === S.PAYING) this.bus.emit(GameEvent.CUSTOMER_PAID, { ...visit.result, visit });
  }
}
