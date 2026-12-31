import { beforeEach, describe, expect, it } from 'vitest';
import { EventBus } from '../../src/core/EventBus.js';
import { GameEvent } from '../../src/core/events.js';
import { CookingSystem, Stage } from '../../src/cooking/CookingSystem.js';
import { EconomyManager } from '../../src/economy/EconomyManager.js';
import { RECIPES } from '../../src/data/recipes.js';

const recipe = RECIPES.veg_momo;
let bus, cooking, economy;

function run(seconds) {
  for (let i = 0; i < Math.round(seconds * 60); i++) cooking.update(1 / 60);
}
function cookUntil(stage, steamSeconds = 13) {
  const steps = [
    [Stage.MIXING, () => ['flour', 'vegetables', 'spices'].forEach((id) => cooking.selectIngredient(id))],
    [Stage.FOLDING, () => { cooking.setMixing(true); run(3); }],
    [Stage.LOADING, () => { while (cooking.fold()); }],
    [Stage.STEAMING, () => cooking.startSteaming()],
    [Stage.PLATING, () => { run(steamSeconds); cooking.takeOut(); }],
    [Stage.FINISHING, () => cooking.plate()],
  ];
  for (const [reached, step] of steps) {
    step();
    expect(cooking.stage).toBe(reached);
    if (reached === stage) return;
  }
}

beforeEach(() => {
  bus = new EventBus();
  cooking = new CookingSystem(bus);
  economy = new EconomyManager(bus);
  // No customer in these tests: the plate price is paid directly.
  bus.on(GameEvent.ORDER_SERVED, (result) => bus.emit(GameEvent.CUSTOMER_PAID, result));
  cooking.start(recipe);
});

describe('ingredients', () => {
  it('moves on only when every correct ingredient is in', () => {
    cooking.selectIngredient('spices');
    cooking.selectIngredient('flour');
    expect(cooking.stage).toBe(Stage.INGREDIENTS);
    cooking.selectIngredient('vegetables');
    expect(cooking.stage).toBe(Stage.MIXING);
    expect(cooking.mistakes).toBe(0);
  });

  it('rejects a wrong ingredient and counts the mistake', () => {
    expect(cooking.selectIngredient('chicken')).toBe(false);
    expect(cooking.mistakes).toBe(1);
    expect(cooking.selected.size).toBe(0);
  });

  it('does not punish picking the same ingredient twice', () => {
    cooking.selectIngredient('flour');
    expect(cooking.selectIngredient('flour')).toBe(false);
    expect(cooking.mistakes).toBe(0);
  });
});

describe('preparation', () => {
  it('mixes only while held, and keeps progress when released', () => {
    cookUntil(Stage.MIXING);
    run(5);
    expect(cooking.mixProgress).toBe(0);
    cooking.setMixing(true);
    run(1);
    cooking.setMixing(false);
    const kept = cooking.mixProgress;
    run(5);
    expect(kept).toBeGreaterThan(0);
    expect(cooking.mixProgress).toBe(kept);
  });

  it('folds exactly one portion', () => {
    cookUntil(Stage.LOADING);
    expect(cooking.folded).toBe(recipe.portionSize);
    expect(cooking.fold()).toBe(false);
  });
});

describe('steaming', () => {
  it.each([
    [5, 'undercooked'],
    [10, 'good'],
    [13, 'perfect'],
    [17, 'good'],
    [20, 'overcooked'],
    [30, 'burnt'],
  ])('%i seconds gives %s', (seconds, quality) => {
    cookUntil(Stage.PLATING, seconds);
    expect(cooking.quality).toBe(quality);
  });

  it('ignores an accidental double click right after starting', () => {
    cookUntil(Stage.STEAMING);
    expect(cooking.takeOut()).toBe(false);
    expect(cooking.stage).toBe(Stage.STEAMING);
  });
});

describe('serving', () => {
  it('pays full price and a tip for a perfect plate', () => {
    cookUntil(Stage.FINISHING);
    cooking.addAchar();
    cooking.serve();
    expect(economy.money).toBe(150);
  });

  it('pays only once', () => {
    cookUntil(Stage.FINISHING);
    cooking.addAchar();
    expect(cooking.serve()).toBe(true);
    expect(cooking.serve()).toBe(false);
    expect(economy.money).toBe(150);
  });

  it('pays less without achar', () => {
    cookUntil(Stage.FINISHING);
    cooking.serve();
    expect(economy.money).toBe(90);
  });

  it('cannot serve before plating', () => {
    cookUntil(Stage.PLATING);
    expect(cooking.serve()).toBe(false);
    expect(economy.money).toBe(0);
  });
});

describe('starting again', () => {
  it('clears everything from the last plate', () => {
    cooking.selectIngredient('chicken');
    cookUntil(Stage.FINISHING);
    cooking.addAchar();
    cooking.start(recipe);
    expect(cooking).toMatchObject({
      stage: Stage.INGREDIENTS, mistakes: 0, mixProgress: 0, folded: 0,
      steamSeconds: 0, quality: null, acharAdded: false,
    });
    expect(cooking.selected.size).toBe(0);
  });

  it('keeps earnings for the next plate, and clears them for a new game', () => {
    economy.earn(100);
    cooking.start(recipe);
    expect(economy.money).toBe(100);
    economy.load();
    expect(economy.money).toBe(0);
  });
});

it('removes event listeners', () => {
  let calls = 0;
  const off = bus.on(GameEvent.ACHAR_ADDED, () => calls++);
  bus.emit(GameEvent.ACHAR_ADDED);
  off();
  bus.emit(GameEvent.ACHAR_ADDED);
  expect(calls).toBe(1);
});

it('has nothing to judge between orders', () => {
  const idle = new CookingSystem(new EventBus());
  expect(idle.currentQuality).toBeNull();
  idle.start(RECIPES.veg_momo);
  expect(idle.currentQuality).toBe('undercooked');
  idle.stop();
  expect(idle.currentQuality).toBeNull();
});
