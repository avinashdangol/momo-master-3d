import { beforeEach, describe, expect, it } from 'vitest';
import { CookingSystem, Stage } from '../../src/cooking/CookingSystem.js';
import { evaluatePlate } from '../../src/cooking/scoring.js';
import { EventBus } from '../../src/core/EventBus.js';
import { GameEvent } from '../../src/core/events.js';
import { COOKING, PAYMENT } from '../../src/data/config.js';
import { GOALS, RANKS, STREAK } from '../../src/data/goals.js';
import { RECIPES } from '../../src/data/recipes.js';
import { Goals } from '../../src/progress/Goals.js';
import { Streak } from '../../src/progress/Streak.js';

const recipe = RECIPES.veg_momo;
let bus;
beforeEach(() => { bus = new EventBus(); });

describe('folding in time', () => {
  let cooking, folds;
  const wait = (seconds) => { for (let t = 0; t < seconds; t += 0.01) cooking.update(0.01); };
  beforeEach(() => {
    folds = [];
    bus.on(GameEvent.MOMO_FOLDED, (fold) => folds.push(fold.neat));
    cooking = new CookingSystem(bus);
    cooking.start(recipe);
    Object.keys(recipe.ingredients).forEach((id) => cooking.selectIngredient(id));
    cooking.setMixing(true);
    wait(3);
    expect(cooking.stage).toBe(Stage.FOLDING);
    cooking.fold(); // Starts the marker at the beginning.
    folds.length = 0;
  });

  it('is neat in the green and plain outside it, and both fold the same number', () => {
    wait(COOKING.fold.seconds * 0.5);
    cooking.fold();
    cooking.fold();
    expect(folds).toEqual([true, false]);
    expect(cooking.folded).toBe(3 * COOKING.momosPerFold);
  });

  it('comes back through the green on the way down', () => {
    wait(COOKING.fold.seconds * 1.5);
    cooking.fold();
    expect(folds).toEqual([true]);
  });

  it('is never neat when a helper folds', () => {
    wait(COOKING.fold.seconds * 0.5);
    cooking.fold(false);
    expect(folds).toEqual([false]);
  });

  it('forgets the neat folds of the last plate', () => {
    wait(COOKING.fold.seconds * 0.5);
    cooking.fold();
    cooking.start(recipe);
    expect(cooking.neatFolds).toBe(0);
  });
});

describe('neat folds in the payment', () => {
  const plate = (changes) => evaluatePlate({ recipe, quality: 'perfect', acharAdded: true, mistakes: 0, ...changes });
  it('add to the tip, and change no stars', () => {
    expect(plate({ neatFolds: 5 }).tip - plate().tip).toBe(5 * PAYMENT.neatFoldTip);
    expect(plate({ neatFolds: 0 }).stars).toBe(3);
  });
  it('cannot rescue a plate without a tip', () => {
    expect(plate({ neatFolds: 5, acharAdded: false }).tip).toBe(0);
  });
});

describe('perfect plates in a row', () => {
  it('pay more and more, up to a limit, and end with a lesser plate or a lost customer', () => {
    const streak = new Streak(bus);
    const serve = (stars) => bus.emit(GameEvent.ORDER_SERVED, { stars });
    serve(3);
    expect(streak.tip).toBe(0);
    serve(3);
    expect(streak.tip).toBe(STREAK.tip);
    for (let i = 0; i < 20; i++) serve(3);
    expect(streak.tip).toBe(STREAK.most);
    serve(2);
    expect(streak.progress).toEqual({ streak: 0, bestStreak: 22 });
    serve(3);
    bus.emit(GameEvent.ORDER_CANCELLED);
    expect(streak.count).toBe(0);
  });
});

describe('goals of the day', () => {
  let goals, reached;
  beforeEach(() => {
    reached = [];
    goals = new Goals(bus, new Streak(bus));
    bus.on(GameEvent.GOAL_REACHED, (event) => reached.push(event));
  });
  const only = (id, target) => { goals.list = [{ id, target, value: 0, done: false, failed: false, reward: 60 }]; };

  it('are three, the same after a reload, and all of them turn up', () => {
    const seen = new Set();
    for (let day = 1; day <= 30; day++) {
      goals.start(day, { price: 120 });
      const first = JSON.stringify(goals.list);
      goals.start(day, { price: 120 });
      expect(JSON.stringify(goals.list)).toBe(first);
      expect(goals.list).toHaveLength(3);
      goals.list.forEach(({ id, target }) => { seen.add(id); expect(target).toBeGreaterThan(0); });
    }
    expect([...seen].sort()).toEqual(GOALS.flat().map(({ id }) => id).sort());
  });

  it('never ask for neat folds when a cook folds', () => {
    for (let day = 1; day <= 30; day++) {
      goals.start(day, { price: 120, cook: true });
      expect(goals.list.map(({ id }) => id)).not.toContain('neat');
    }
  });

  it('are reached once', () => {
    only('plates', 2);
    for (let i = 0; i < 4; i++) bus.emit(GameEvent.CUSTOMER_PAID, { total: 100 });
    expect([reached.length, goals.done, goals.earned, goals.reached]).toEqual([1, 1, 60, 1]);
  });

  it('do not count a row of perfect plates from yesterday', () => {
    goals.streak.load({ streak: 5 });
    goals.start(1, { price: 120 });
    only('streak', 2);
    bus.emit(GameEvent.ORDER_SERVED, { stars: 3 });
    expect(goals.done).toBe(0);
    bus.emit(GameEvent.ORDER_SERVED, { stars: 3 });
    expect(goals.done).toBe(1);
  });

  it('start a broken row again from zero', () => {
    goals.streak.load({ streak: 5 });
    goals.start(1, { price: 120 });
    only('streak', 2);
    for (const stars of [1, 3, 3]) bus.emit(GameEvent.ORDER_SERVED, { stars });
    expect(goals.done).toBe(1);
  });

  it('judge lost customers at closing time', () => {
    only('kept', 1);
    goals.finish({ plates: 0, lost: 0 });
    expect(goals.done).toBe(0);
    goals.finish({ plates: 3, lost: 0 });
    expect(goals.done).toBe(1);
    only('kept', 1);
    bus.emit(GameEvent.ORDER_CANCELLED);
    expect(goals.list[0].failed).toBe(true);
  });

  it('bring a better name and better tips', () => {
    goals.load({ goalsReached: RANKS[1].goals - 1 });
    only('plates', 1);
    expect(goals.tips).toBe(1);
    bus.emit(GameEvent.CUSTOMER_PAID, { total: 100 });
    expect(reached[0].newRank).toBe(RANKS[1].id);
    expect(goals.tips).toBeGreaterThan(1);
    goals.load({ goalsReached: 999 });
    expect(goals.missing).toBeNull();
  });
});
