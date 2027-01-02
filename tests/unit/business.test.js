import { beforeEach, describe, expect, it } from 'vitest';
import en from '../../src/data/locales/en.json';
import { CookingSystem, Stage } from '../../src/cooking/CookingSystem.js';
import { evaluatePlate } from '../../src/cooking/scoring.js';
import { EventBus } from '../../src/core/EventBus.js';
import { GameEvent } from '../../src/core/events.js';
import { CustomerState, CustomerSystem } from '../../src/customers/CustomerSystem.js';
import { EXTRAS, INGREDIENTS, RECIPES, SAUCES } from '../../src/data/recipes.js';
import { CITIES, EFFECTS, SHOP } from '../../src/data/shop.js';
import { REPLIES } from '../../src/data/replies.js';
import { CUSTOMER_TYPES } from '../../src/data/customers.js';
import { Business } from '../../src/economy/Business.js';
import { EconomyManager } from '../../src/economy/EconomyManager.js';
import { SaveManager } from '../../src/save/SaveManager.js';
import { Helpers } from '../../src/staff/Helpers.js';
import { DayClock, festivalOn, rainsOn } from '../../src/world/DayClock.js';

let bus, economy, business;
beforeEach(() => {
  bus = new EventBus();
  economy = new EconomyManager(bus);
  business = new Business(economy);
});

describe('shop', () => {
  it('takes the money once per level and stops at the last level', () => {
    economy.earn(2000);
    expect(business.buy('tables')).toBe(true);
    expect([economy.money, business.seats]).toEqual([1500, 4]);
    expect(business.buy('tables')).toBe(true);
    expect([economy.money, business.seats]).toEqual([0, 6]);
    expect(business.price('tables')).toBeNull();
    expect(business.buy('tables')).toBe(false);
  });

  it('sells nothing the player cannot afford', () => {
    economy.earn(299);
    expect(business.buy('chicken_momo')).toBe(false);
    expect([economy.money, business.owns('chicken_momo')]).toEqual([299, false]);
  });

  it('has an effect and texts for every level', () => {
    for (const { id, prices, group } of SHOP) {
      expect(en[`shop.${id}`], id).toBeTruthy();
      expect(en[`shop.group.${group}`]).toBeTruthy();
      prices.forEach((_, i) => expect(en[`shop.${id}.${i + 1}`], `${id} ${i + 1}`).toBeTruthy());
      for (const values of Object.values(EFFECTS[id] ?? {})) expect(values).toHaveLength(prices.length + 1);
    }
  });
});

describe('menu', () => {
  it('starts with buff steam, buff jhol and veg, and new dishes bring sauces', () => {
    expect(business.recipes.map(({ id }) => id)).toEqual(['buff_momo', 'buff_jhol_momo', 'veg_momo']);
    expect(business.sauces).toEqual(['tomato', 'jhol']);
    expect(business.chooseOrder(() => 0)).toEqual({ recipeId: 'buff_momo', sauce: 'tomato' });
    business.load({ levels: { chicken_momo: 1 } });
    expect(business.sauces).toEqual(['tomato', 'sesame', 'jhol']);
    expect(business.chooseOrder(() => 0.99)).toEqual({ recipeId: 'chicken_momo', sauce: 'sesame' });
  });

  it('is mostly asked for the buff dishes at first', () => {
    const orders = Array.from({ length: 70 }, (_, i) => business.chooseOrder(() => i / 70).recipeId);
    expect(orders.filter((id) => id.startsWith('buff')).length).toBe(60);
  });

  it('shows every dish on the board, and how to get the locked ones', () => {
    business.load({ levels: { fried_momo: 1 } });
    const { dishes, extras } = business.board;
    expect(dishes.map(({ id }) => id)).toEqual(Object.keys(RECIPES));
    expect(extras.map(({ id }) => id)).toContain('coffee');
    expect(dishes.filter(({ open }) => open).map(({ id }) => id)).toEqual(['buff_momo', 'buff_jhol_momo', 'veg_momo', 'fried_momo']);
    for (const { id, open, unlock } of dishes) expect(open ? unlock === null : unlock === SHOP.find((item) => item.id === id).prices[0], id).toBe(true);
  });

  it('only sells dishes that can be made, with texts for everything', () => {
    const known = INGREDIENTS.map(({ id }) => id);
    for (const recipe of Object.values(RECIPES)) {
      expect(known).toEqual(expect.arrayContaining(Object.keys(recipe.ingredients)));
      expect(en[`recipe.${recipe.id}`] && en[`dish.${recipe.id}`]).toBeTruthy();
      // The recipe itself must bring at least one of its sauces, unless tomato will do.
      expect(recipe.sauces.some((id) => [undefined, recipe.id].some((needed) => { const { needs } = SAUCES.find((sauce) => sauce.id === id); return needed ? needs.includes(needed) : !needs.length; }))).toBe(true);
    }
    SAUCES.forEach(({ id }) => expect(en[`sauce.${id}`]).toBeTruthy());
  });

  it('veg, chicken and buff all come both steamed and in jhol', () => {
    for (const [filling, ids] of [['vegetables', ['veg_momo', 'veg_jhol_momo']], ['chicken', ['chicken_momo', 'jhol_momo']], ['buffalo', ['buff_momo', 'buff_jhol_momo']]]) {
      for (const id of ids) expect(Object.keys(RECIPES[id].ingredients), id).toEqual(['flour', filling, 'spices']);
      expect(RECIPES[ids[0]].coated).toBeFalsy();
      expect(RECIPES[ids[1]].sauces).toEqual(['jhol']);
      business.load({ levels: { [ids[1]]: 1 } });
      expect(business.sauces).toContain('jhol');
    }
  });

  it('jhol momo always comes in its soup, and is asked for more in the rain', () => {
    business.load({ levels: { jhol_momo: 1 } });
    const share = (raining) => {
      let count = 0;
      for (let i = 0; i < 100; i++) {
        const order = business.chooseOrder(() => i / 100, raining);
        if (order.recipeId !== 'jhol_momo') continue;
        expect(order.sauce).toBe('jhol');
        count++;
      }
      return count;
    };
    expect(share(true)).toBeGreaterThan(share(false));
  });

  it('a wrong sauce costs the tip and a star, but not the food', () => {
    const plate = { recipe: RECIPES.chicken_momo, quality: 'perfect', acharAdded: true, mistakes: 0 };
    expect(evaluatePlate(plate)).toMatchObject({ stars: 3, tip: 30, total: 210 });
    expect(evaluatePlate({ ...plate, wrongSauce: true })).toMatchObject({ stars: 2, tip: 0, total: 180 });
  });

  it('a better steamer cooks faster, and Pokhara pays more', () => {
    business.load({ city: 'pokhara', levels: { steamer: 2, pokhara: 1 } });
    expect(business.prepare('veg_momo')).toMatchObject({ price: 170 });
    expect(business.prepare('veg_momo').cookTimeSeconds).toBeCloseTo(12 * 0.68);
    expect(RECIPES.veg_momo).toMatchObject({ price: 120, cookTimeSeconds: 12 });
  });
});

describe('drinks and sides', () => {
  const cookingWith = (extra) => {
    const cooking = new CookingSystem(bus);
    cooking.start({ ...RECIPES.veg_momo, extraPrice: 40 }, 'tomato', extra);
    return cooking;
  };

  it('are ordered only when the stall sells them', () => {
    expect(business.chooseOrder(() => 0)).not.toHaveProperty('extra');
    business.load({ levels: { extra_lassi: 1 } });
    expect(business.chooseOrder(() => 0).extra).toBe('lassi');
    expect(business.chooseOrder(() => 0.99)).not.toHaveProperty('extra');
  });

  it('can all be bought, have texts, and cost more in Pokhara', () => {
    for (const { id, price } of EXTRAS) {
      expect(SHOP.some((item) => item.id === `extra_${id}`), id).toBe(true);
      expect(en[`extra.${id}`] && en[`with.${id}`], id).toBeTruthy();
      expect(business.prepare('veg_momo', id).extraPrice).toBe(price);
    }
    business.load({ city: 'pokhara', levels: { pokhara: 1 } });
    expect(business.prepare('veg_momo', 'jeri').extraPrice).toBe(110);
  });

  it('can be added while the momos cook, but not before', () => {
    const cooking = cookingWith('tea');
    expect(cooking.addExtra('tea')).toBe(false);
    cooking.stage = Stage.STEAMING;
    expect(cooking.addExtra('jeri')).toBe(false);
    expect(cooking.mistakes).toBe(1);
    expect(cooking.addExtra('tea')).toBe(true);
    expect(cooking.addExtra('tea')).toBe(false);
  });

  it('are paid when served, and cost tip and a star when forgotten', () => {
    const plate = { recipe: { ...RECIPES.veg_momo, extraPrice: 40 }, quality: 'perfect', acharAdded: true, mistakes: 0, wantedExtra: 'tea' };
    expect(evaluatePlate({ ...plate, extraAdded: true })).toMatchObject({ stars: 3, extra: 40, tip: 30, total: 190 });
    expect(evaluatePlate(plate)).toMatchObject({ stars: 2, extra: 0, tip: 10, total: 130, missingExtra: true });
  });
});

describe('talking with customers', () => {
  let customers;
  const run = (seconds) => { for (let i = 0; i < seconds * 20; i++) customers.update(0.05); };
  // The first type is the student, who likes jokes and waits 60 seconds.
  beforeEach(() => {
    customers = new CustomerSystem(bus, { random: () => 0 });
    customers.start(10);
    while (customers.current?.state !== CustomerState.WAITING) run(0.05);
  });
  const serve = () => {
    const visit = customers.current;
    customers.serve(evaluatePlate({ recipe: RECIPES.veg_momo, quality: 'perfect', acharAdded: true, mistakes: 0 }));
    return visit.result;
  };

  it('a reply they like brings patience and a bigger tip', () => {
    run(20);
    expect(customers.reply('joke')).toBe(false); // Too late: the order was 20 seconds ago.
    while (!customers.current.topic) run(0.05);
    const before = customers.patienceLeft;
    expect(customers.reply('joke')).toBe(true);
    expect(customers.patienceLeft).toBeCloseTo(before + REPLIES.patience.liked);
    expect(serve().tip).toBe(40); // (30 perfect + 10 quick + 10 chat) x 0.8 student
  });

  it('any other reply still helps a little and never costs anything', () => {
    run(5);
    const before = customers.patienceLeft;
    expect(customers.reply('quick')).toBe(true);
    expect(customers.patienceLeft).toBeCloseTo(before + REPLIES.patience.other);
    expect(customers.reply('joke')).toBe(false);
    expect(serve().tip).toBe(32);
  });

  it('they complain only once, even after the reply calms them down', () => {
    let complaints = 0;
    bus.on(GameEvent.CUSTOMER_TALKED, ({ topic }) => { if (topic === 'restless') complaints++; });
    run(34);
    customers.reply('joke');
    run(20);
    expect(complaints).toBe(1);
  });

  it('every type likes a tone that exists and has all its lines', () => {
    const tones = REPLIES.tones.map(({ id }) => id);
    for (const { id, likes } of CUSTOMER_TYPES) {
      expect(tones).toContain(likes);
      for (const tone of tones) expect(en[`reply.order.${id}.${tone}`] && en[`reply.restless.${tone}`]).toBeTruthy();
      for (const line of ['order', 'restless', 'liked', 'other']) expect(en[`customer.${id}.${line}`], `${id} ${line}`).toBeTruthy();
    }
  });
});

describe('day', () => {
  const at = (day, hour) => Object.assign(new DayClock(), { day }, { hour });

  it('runs from opening to closing and shows the time in tens', () => {
    const clock = new DayClock();
    expect(clock.text).toBe('10:00');
    clock.update(26 * 4.5);
    expect(clock.text).toBe('14:30');
    clock.update(9999);
    expect([clock.closed, clock.text]).toEqual([true, '21:00']);
  });

  it('is busy twice, but not at the very first lunch', () => {
    expect([at(1, 12.5).rush, at(2, 12.5).rush, at(1, 18.5).rush, at(2, 15).rush]).toEqual([false, true, true, false]);
  });

  it('has yearly festivals, always in dry weather, and some rain', () => {
    expect([5, 10, 15, 20, 6].map((day) => festivalOn(day))).toEqual(['dashain', 'tihar', 'dashain', 'tihar', null]);
    const days = Array.from({ length: 60 }, (_, i) => i + 1);
    expect(rainsOn(1)).toBe(false);
    expect(days.some((day) => festivalOn(day) && rainsOn(day))).toBe(false);
    const wet = days.filter((day) => rainsOn(day)).length;
    expect(wet).toBeGreaterThan(5);
    expect(wet).toBeLessThan(30);
  });

  it('ends with wages and the other stall, and never below zero', () => {
    business.load({ day: 3, levels: { cook: 1, waiter: 1 } });
    economy.earn(100);
    expect(business.endDay()).toMatchObject({ day: 3, wages: 100, otherStall: 0 });
    expect([economy.money, business.day]).toEqual([0, 4]);
    business.load({ day: 4, levels: { cook: 1, pokhara: 1 } });
    expect(business.endDay()).toMatchObject({ wages: 120, otherStall: 400 });
    expect(economy.money).toBe(280);
  });

  it('counts each day on its own', () => {
    bus.emit(GameEvent.CUSTOMER_PAID, { total: 150, stars: 3 });
    bus.emit(GameEvent.ORDER_CANCELLED);
    expect(business.endDay()).toMatchObject({ earned: 150, plates: 1, lost: 1 });
    expect(business.endDay()).toMatchObject({ earned: 0, plates: 0, lost: 0 });
  });

  it('can only travel to a city with a stall', () => {
    expect(business.travel('pokhara')).toBe(false);
    business.load({ levels: { pokhara: 1 } });
    expect(business.travel('pokhara')).toBe(true);
    expect(business.progress).toMatchObject({ city: 'pokhara' });
  });

  it('has a stall to buy, a name and a richer price for every other city', () => {
    const sold = SHOP.filter(({ group }) => group === 'cities');
    expect(sold.map(({ id }) => id)).toEqual(Object.keys(CITIES).slice(1));
    for (const key of ['shop.', 'city.', 'summary.travel.']) for (const { id } of sold) expect(en[key + id]).toBeTruthy();
    for (const list of [sold.map(({ prices }) => prices[0]), Object.values(CITIES).map(({ price }) => price)]) expect(list).toEqual([...list].sort((a, b) => a - b));
  });

  it('travels between all stalls, and each one left behind brings its share', () => {
    business.load({ levels: { pokhara: 1, namche: 1 } });
    expect(business.otherCities).toEqual(['pokhara', 'namche']);
    expect(business.travel('chitwan')).toBe(false);
    expect(business.travel('namche')).toBe(true);
    expect(business.otherCities).toEqual(['kathmandu', 'pokhara']);
    expect(business.prepare('veg_momo').price).toBe(Math.round(RECIPES.veg_momo.price * 2.1 / 10) * 10);
    expect(business.endDay()).toMatchObject({ otherStall: 800 });
  });
});

describe('rush hour', () => {
  const plate = () => evaluatePlate({ recipe: RECIPES.veg_momo, quality: 'perfect', acharAdded: true, mistakes: 0 });
  let customers, conditions;
  const run = (seconds) => { for (let i = 0; i < seconds * 20; i++) customers.update(0.05); };
  beforeEach(() => {
    conditions = { seats: 2, patience: 1, tips: 1.5, queue: 3, chooseOrder: () => ({ recipeId: 'veg_momo', sauce: 'tomato' }) };
    customers = new CustomerSystem(bus, { random: () => 0, conditions });
    customers.start(10);
  });

  it('a line forms, and only the person at the counter loses patience', () => {
    run(20);
    expect(customers.queue.map(({ place, state }) => [place, state])).toEqual([0, 1, 2].map((place) => [place, 'queuing']));
    expect(customers.current.state).toBe(CustomerState.WAITING);
  });

  it('the first in line comes next, and everybody moves up', () => {
    run(20);
    const [first, second] = customers.queue;
    customers.serve(plate());
    for (let i = 0; i < 100 && customers.current !== first; i++) run(0.05);
    expect(first.state).toBe(CustomerState.STEPPING_UP);
    expect(second.place).toBe(0);
    run(3);
    expect(first.state).toBe(CustomerState.WAITING);
  });

  it('tips are higher', () => {
    run(8);
    const visit = customers.current;
    customers.serve(plate());
    expect(visit.result.tip).toBe(48); // (30 perfect + 10 quick) x 0.8 student x 1.5 rush
  });

  it('at closing time the line goes home and the last guest can finish', () => {
    let lost = 0;
    bus.on(GameEvent.ORDER_CANCELLED, () => lost++);
    run(20);
    const last = customers.current;
    customers.close();
    customers.serve(plate());
    run(30);
    expect([last.state, customers.empty, lost]).toEqual([CustomerState.GONE, true, 0]);
    run(30);
    expect(customers.empty).toBe(true);
  });
});

describe('helpers', () => {
  function work(staff, seconds) {
    const cooking = new CookingSystem(bus), helpers = new Helpers();
    cooking.start(RECIPES.jhol_momo, 'jhol');
    Object.keys(cooking.recipe.ingredients).forEach((id) => cooking.selectIngredient(id));
    const step = () => { helpers.update(0.05, cooking, staff); cooking.update(0.05); };
    for (let i = 0; i < seconds * 20; i++) step();
    return { cooking, step };
  }

  it('the cook prepares, but never takes the momos out', () => {
    expect(work({ cook: true }, 40).cooking.stage).toBe(Stage.STEAMING);
  });

  it('the waiter finishes the plate with the right sauce', () => {
    let result = null;
    bus.on(GameEvent.ORDER_SERVED, (plate) => { result = plate; });
    const { cooking, step } = work({ cook: true, waiter: true }, 8);
    while (cooking.currentQuality !== 'perfect') step();
    cooking.takeOut();
    for (let i = 0; i < 60; i++) step();
    expect(cooking.stage).toBe(Stage.SERVED);
    expect(result).toMatchObject({ stars: 3, wrongSauce: false });
  });

  it('the waiter also brings the drink, while the momos cook', () => {
    const cooking = new CookingSystem(bus), helpers = new Helpers();
    cooking.start(RECIPES.veg_momo, 'tomato', 'tea');
    cooking.stage = Stage.STEAMING;
    for (let i = 0; i < 40; i++) helpers.update(0.05, cooking, { waiter: true });
    expect([cooking.extraAdded, cooking.stage]).toEqual([true, Stage.STEAMING]);
  });

  it('nobody helps without being hired', () => {
    expect(work({}, 10).cooking.stage).toBe(Stage.MIXING);
  });
});

describe('saving', () => {
  const load = (version, data) => new SaveManager({ getItem: () => JSON.stringify({ version, data }) }).loadProgress();
  const old = { money: 450, platesServed: 5, perfectPlates: 2, customersLost: 1 };

  it('keeps the money from the version before the shop', () => {
    expect(load(1, old)).toEqual({ ...old, day: 1, city: 'kathmandu', levels: {}, streak: 0, bestStreak: 0, goalsReached: 0, restedGuests: 0, souvenirs: [], home: null });
  });

  it('pays back the buff dishes that are free now', () => {
    const data = load(2, { ...old, levels: { buff_momo: 1, buff_jhol_momo: 1, tables: 1 } });
    expect(data).toMatchObject({ money: 450 + 600 + 1100, levels: { tables: 1 } });
    expect(load(3, { ...old, levels: { buff_momo: 1 } }).money).toBe(450);
  });

  it('drops impossible purchases', () => {
    const data = load(2, { ...old, day: -3, city: 'atlantis', levels: { tables: 9, cook: 1, rocket: 1, tea: 'x' } });
    expect(data).toEqual({ ...old, day: 1, city: 'kathmandu', levels: { cook: 1 }, streak: 0, bestStreak: 0, goalsReached: 0, restedGuests: 0, souvenirs: [], home: null });
  });
});
