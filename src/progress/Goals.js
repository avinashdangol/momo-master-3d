import { GameEvent } from '../core/events.js';
import { GOALS, goalReward, RANK_TIPS, RANKS } from '../data/goals.js';

/** The goals of the day, and the name the stall has made with them. Announces a reached goal; paying for it is up to the game. */
export class Goals {
  constructor(bus, streak) {
    this.bus = bus;
    this.list = [];
    this.load();
    bus.on(GameEvent.CUSTOMER_PAID, ({ total }) => {
      this.#add('plates', 1);
      this.#add('earn', total);
    });
    bus.on(GameEvent.ORDER_SERVED, ({ stars }) => {
      if (stars === 3) this.#add('perfect', 1);
      // A row that began yesterday has ended, so the next one counts from its first plate.
      if (stars < 3) this.#streakBefore = 0;
      this.#reach('streak', streak.count - this.#streakBefore);
    });
    bus.on(GameEvent.MOMO_FOLDED, ({ neat }) => { if (neat) this.#add('neat', 1); });
    bus.on(GameEvent.CUSTOMER_ANSWERED, ({ liked }) => { if (liked) this.#add('liked', 1); });
    bus.on(GameEvent.ORDER_CANCELLED, () => {
      this.#streakBefore = 0;
      const kept = this.#find('kept');
      if (kept) kept.failed = true;
    });
    this.streak = streak;
  }

  /** A row from yesterday goes on, but does not count for the goal of today. */
  #streakBefore = 0;

  load({ goalsReached = 0 } = {}) {
    this.reached = goalsReached;
  }

  get progress() {
    return { goalsReached: this.reached };
  }

  /** The same day always has the same goals, so reloading the page does not change them. */
  start(day, { price, cook = false }) {
    this.#streakBefore = this.streak.count;
    this.list = GOALS.map((group, i) => {
      const choices = group.filter(({ without }) => !(without === 'cook' && cook));
      const { id, target } = choices[(day * (i + 1) + i + Math.floor(day / 3)) % choices.length];
      return { id, target: target(day, { price }), value: 0, done: false, failed: false, reward: goalReward(day) };
    });
  }

  /** Closing time. Some goals can only be judged now. */
  finish({ plates, lost }) {
    if (plates > 0 && lost === 0) this.#add('kept', 1);
  }

  get done() {
    return this.list.filter((goal) => goal.done).length;
  }

  get earned() {
    return this.list.reduce((sum, { done, reward }) => sum + (done ? reward : 0), 0);
  }

  get rank() {
    return RANKS.findLastIndex(({ goals }) => this.reached >= goals);
  }

  /** How much better the tips are for a stall with this name. */
  get tips() {
    return 1 + this.rank * RANK_TIPS;
  }

  /** Goals missing for the next rank, or null at the top. */
  get missing() {
    const next = RANKS[this.rank + 1];
    return next ? next.goals - this.reached : null;
  }

  #find(id) {
    return this.list.find((goal) => goal.id === id);
  }

  #add(id, amount) {
    const goal = this.#find(id);
    if (goal) this.#reach(id, goal.value + amount);
  }

  #reach(id, value) {
    const goal = this.#find(id);
    if (!goal || goal.done || goal.failed) return;
    goal.value = Math.min(goal.target, Math.max(goal.value, value));
    if (goal.value < goal.target) return;
    const before = this.rank;
    goal.done = true;
    this.reached += 1;
    this.bus.emit(GameEvent.GOAL_REACHED, { goal, newRank: this.rank > before ? RANKS[this.rank].id : null });
  }
}
