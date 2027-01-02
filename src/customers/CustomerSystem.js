import { GameEvent } from '../core/events.js';
import { addService } from '../cooking/scoring.js';
import { CUSTOMERS } from '../data/config.js';
import { REPLIES } from '../data/replies.js';
import { CHARACTERS, TOURISTS, dressUp } from '../data/characters.js';
import { DRESSES, wear } from '../data/dresses.js';
import { CUSTOMER_TYPES } from '../data/customers.js';

export const CustomerState = Object.freeze({
  /** Waiting in line during rush hour. */
  QUEUING: 'queuing',
  /** From the line to the counter. */
  STEPPING_UP: 'stepping_up',
  ARRIVING: 'arriving',
  ORDERING: 'ordering',
  WAITING: 'waiting',
  RECEIVING: 'receiving',
  SEATING: 'seating',
  EATING: 'eating',
  /** From the table back to the counter. */
  SETTLING: 'settling',
  PAYING: 'paying',
  LEAVING: 'leaving',
  GONE: 'gone',
});
const S = CustomerState;

/** Steps that simply take time, and what follows them. */
const NEXT = {
  [S.ARRIVING]: S.ORDERING,
  [S.STEPPING_UP]: S.ORDERING,
  [S.ORDERING]: S.WAITING,
  [S.RECEIVING]: S.SEATING,
  [S.SEATING]: S.EATING,
  [S.EATING]: S.SETTLING,
  [S.SETTLING]: S.PAYING,
  [S.PAYING]: S.LEAVING,
  [S.LEAVING]: S.GONE,
};

/** What the rest of the game says about today. Every value may change while the stall is open. */
const CONDITIONS = {
  seats: CUSTOMERS.seats, patience: 1, tips: 1, queue: 0, streakTip: 0,
  chooseOrder: () => ({ recipeId: 'veg_momo', sauce: 'tomato' }),
};

/**
 * Everybody visiting the stall. One customer at a time is at the counter, while earlier
 * customers may still be eating at the table. No 3D code.
 */
export class CustomerSystem {
  #lastType = null;
  #nextId = 1;

  constructor(bus, { config = CUSTOMERS, random = Math.random, conditions = CONDITIONS } = {}) {
    this.bus = bus;
    this.config = config;
    this.random = random;
    this.conditions = conditions;
    this.stop();
  }

  /** `platesServed` decides whether the player still gets extra learning time. */
  start(platesServed = 0) {
    this.stop();
    this.platesServed = platesServed;
    this.open = true;
  }

  /** Closing time: nobody new comes in and the line goes home, but the rest may finish. */
  close() {
    this.open = false;
    for (const visit of this.queue) this.#goTo(visit, S.LEAVING);
    this.queue = [];
  }

  get empty() {
    return this.visits.length === 0;
  }

  stop() {
    this.open = false;
    this.queue = [];
    this.queueGap = 0;
    this.visits = [];
    /** The visit at the counter, or null. */
    this.current = null;
    this.gap = 0;
  }

  /** Hands over a plate. Returns true if somebody was waiting for it. */
  serve(plateResult) {
    const visit = this.current;
    if (visit?.state !== S.WAITING) return false;
    visit.result = addService(plateResult, visit.customer.type, this.patienceLeft, this.config, this.conditions.tips, visit.chatTip + (this.conditions.streakTip ?? 0));
    visit.topic = null;
    this.platesServed += 1;
    this.#goTo(visit, S.RECEIVING);
    return true;
  }

  /** Answers what the customer at the counter said. Each topic can be answered once. */
  reply(tone) {
    const visit = this.current;
    if (visit?.state !== S.WAITING || !visit.topic) return false;
    const liked = visit.customer.type.likes === tone;
    const { topic } = visit;
    visit.topic = null;
    visit.timer = Math.max(0, visit.timer - visit.customer.patienceSeconds * REPLIES.patience[liked ? 'liked' : 'other']);
    if (liked) visit.chatTip += REPLIES.tip;
    this.bus.emit(GameEvent.CUSTOMER_ANSWERED, { visit, topic, tone, liked });
    return true;
  }

  #talk(visit, topic) {
    visit.topic = topic;
    visit.topicTime = 0;
    this.bus.emit(GameEvent.CUSTOMER_TALKED, { visit, topic });
  }

  update(delta) {
    for (const visit of [...this.visits]) this.#step(visit, delta);
    if (!this.open) return;
    if (this.current) {
      this.queueGap += delta;
      if (this.queue.length < this.conditions.queue && this.queueGap >= this.config.seconds.queueGap) this.#joinQueue();
      return;
    }
    this.gap += delta;
    if (this.gap < this.config.seconds.gap) return;
    if (this.queue.length) this.#callNext();
    else this.#welcomeNext();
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
    if (visit.state === S.QUEUING) return;
    if (visit.state === S.WAITING) {
      visit.topicTime += delta;
      if (visit.topicTime >= REPLIES.seconds) visit.topic = null;
      if (visit.timer < visit.customer.patienceSeconds) {
        if (!visit.complained && this.patienceLeft < REPLIES.restlessBelow) {
          visit.complained = true;
          this.#talk(visit, 'restless');
        }
        return;
      }
      visit.topic = null;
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

  /** A stool is free as soon as somebody gets up to pay. */
  #freeSeat() {
    for (let seat = 0; seat < this.conditions.seats; seat++) {
      if (!this.visits.some((visit) => visit.seat === seat && (visit.state === S.SEATING || visit.state === S.EATING))) return seat;
    }
    return null;
  }

  #pick(list) {
    return list[Math.floor(this.random() * list.length)];
  }

  #welcomeNext() {
    this.current = this.#createVisit();
    this.#goTo(this.current, S.ARRIVING);
  }

  #joinQueue() {
    const visit = this.#createVisit();
    this.queueGap = 0;
    visit.place = this.queue.push(visit) - 1;
    this.#goTo(visit, S.QUEUING);
  }

  #callNext() {
    this.current = this.queue.shift();
    this.queue.forEach((visit, place) => { visit.place = place; });
    this.#goTo(this.current, S.STEPPING_UP);
  }

  #createVisit() {
    // Never the same type twice in a row, and never a person who is already here.
    const type = this.#pick(CUSTOMER_TYPES.filter((candidate) => candidate !== this.#lastType));
    const character = this.#pick((type.id === 'tourist' ? TOURISTS : CHARACTERS).filter(({ name }) => !this.visits.some(({ customer }) => customer.name === name)));
    this.#lastType = type;
    const learning = this.platesServed < this.config.learningPlates ? this.config.learningPatience : 1;
    const customer = {
      type,
      name: character.name,
      look: this.#dress(type, character),
      patienceSeconds: type.patienceSeconds * learning * this.conditions.patience,
      ...this.conditions.chooseOrder(this.random),
    };
    const visit = { id: this.#nextId++, customer, state: null, timer: 0, result: null, seat: null, place: null, topic: null, topicTime: 0, complained: false, chatTip: 0 };
    this.visits.push(visit);
    return visit;
  }

  /** Half of the regular guests come in the traditional dress of a community. */
  #dress({ id }, character) {
    const look = dressUp(character, (list) => this.#pick(list));
    return id === 'regular' && this.random() < 0.5 ? wear(look, this.#pick(DRESSES).id) : look;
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
    if (state === S.WAITING) {
      this.bus.emit(GameEvent.ORDER_PLACED, { visit });
      this.#talk(visit, 'order');
    }
    if (state === S.PAYING) this.bus.emit(GameEvent.CUSTOMER_PAID, { ...visit.result, visit });
  }
}
