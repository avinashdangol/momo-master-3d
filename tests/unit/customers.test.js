import { beforeEach, describe, expect, it } from 'vitest';
import en from '../../src/data/locales/en.json';
import { EventBus } from '../../src/core/EventBus.js';
import { GameEvent } from '../../src/core/events.js';
import { addService, evaluatePlate } from '../../src/cooking/scoring.js';
import { CustomerState, CustomerSystem } from '../../src/customers/CustomerSystem.js';
import { CUSTOMERS } from '../../src/data/config.js';
import { CUSTOMER_TYPES } from '../../src/data/customers.js';
import { RECIPES } from '../../src/data/recipes.js';
import { EconomyManager } from '../../src/economy/EconomyManager.js';

const plate = (changes) => evaluatePlate({ recipe: RECIPES.veg_momo, quality: 'perfect', acharAdded: true, mistakes: 0, ...changes });
const STEP = 1 / 20;
let bus, customers, economy, log;

function run(seconds) {
  for (let i = 0; i < Math.round(seconds / STEP); i++) customers.update(STEP);
}
/** Runs until the customer at the counter reaches a state, and returns the visit. */
function counterUntil(state) {
  for (let i = 0; i < 4000 && customers.current?.state !== state; i++) customers.update(STEP);
  expect(customers.current?.state).toBe(state);
  return customers.current;
}
/** Runs until one particular visit reaches a state. */
function visitUntil(visit, state) {
  for (let i = 0; i < 4000 && visit.state !== state; i++) customers.update(STEP);
  expect(visit.state).toBe(state);
}
function serveNext() {
  const visit = counterUntil(CustomerState.WAITING);
  expect(customers.serve(plate())).toBe(true);
  return visit;
}

beforeEach(() => {
  bus = new EventBus();
  log = [];
  bus.on(GameEvent.CUSTOMER_STATE_CHANGED, ({ visit, state }) => log.push([visit.id, state]));
  customers = new CustomerSystem(bus, { random: () => 0 });
  economy = new EconomyManager(bus);
  customers.start(10);
});

describe('a visit', () => {
  it('goes from the counter to the table and home, in order', () => {
    const visit = serveNext();
    visitUntil(visit, CustomerState.GONE);
    const states = log.filter(([id]) => id === visit.id).map(([, state]) => state);
    expect(states).toEqual(['arriving', 'ordering', 'waiting', 'receiving', 'seating', 'eating', 'settling', 'paying', 'leaving', 'gone']);
    expect(customers.visits).not.toContain(visit);
  });

  it('pays once, after eating', () => {
    const visit = serveNext();
    expect(customers.serve(plate())).toBe(false);
    visitUntil(visit, CustomerState.EATING);
    expect(economy.money).toBe(0);
    visitUntil(visit, CustomerState.GONE);
    // Student: (30 perfect + 10 quick) x 0.8 = 32
    expect(economy.progress).toEqual({ money: 152, platesServed: 1, perfectPlates: 1, customersLost: 0 });
  });

  it('cannot be served before ordering', () => {
    counterUntil(CustomerState.ARRIVING);
    expect(customers.serve(plate())).toBe(false);
  });

  it('leaves without paying or sitting down when patience runs out', () => {
    let cancelled = 0;
    bus.on(GameEvent.ORDER_CANCELLED, () => cancelled++);
    const visit = counterUntil(CustomerState.WAITING);
    run(visit.customer.patienceSeconds + 0.1);
    expect(visit).toMatchObject({ state: CustomerState.LEAVING, seat: null });
    expect(cancelled).toBe(1);
    expect(economy.progress).toMatchObject({ money: 0, customersLost: 1 });
    expect(customers.serve(plate())).toBe(false);
  });

  it('waits longer while the player is learning', () => {
    const patience = (served) => {
      const system = new CustomerSystem(bus, { random: () => 0 });
      system.start(served);
      system.update(1);
      return system.current.customer.patienceSeconds;
    };
    expect(patience(0)).toBeCloseTo(patience(10) * 1.6);
  });
});

describe('several visits', () => {
  it('the next customer comes to the counter while the first one eats', () => {
    const first = serveNext();
    visitUntil(first, CustomerState.EATING);
    const second = counterUntil(CustomerState.ARRIVING);
    expect(second).not.toBe(first);
    expect(first.state).toBe(CustomerState.EATING);
  });

  it('never sends the same type twice in a row, or a name that is already here', () => {
    const first = serveNext();
    visitUntil(first, CustomerState.SEATING);
    const second = counterUntil(CustomerState.ARRIVING);
    expect(second.customer.type).not.toBe(first.customer.type);
    expect(second.customer.name).not.toBe(first.customer.name);
  });

  it('gives everybody their own seat, and waits with the plate when the table is full', () => {
    const slow = { ...CUSTOMERS, seconds: { ...CUSTOMERS.seconds, eating: 60 } };
    customers = new CustomerSystem(bus, { random: () => 0, config: slow });
    customers.start(10);
    const [first, second, third] = [serveNext(), serveNext(), serveNext()];
    expect([first.seat, second.seat]).toEqual([0, 1]);
    run(5);
    expect(third).toMatchObject({ state: CustomerState.RECEIVING, seat: null });
    visitUntil(first, CustomerState.GONE);
    visitUntil(third, CustomerState.EATING);
    expect(third.seat).toBe(0);
  });

  it('closing the stall sends nobody else', () => {
    serveNext();
    customers.stop();
    run(30);
    expect(customers.visits).toEqual([]);
    expect(economy.money).toBe(0);
  });
});

describe('service', () => {
  const type = { tipMultiplier: 1 };
  it('quick service raises the tip and very slow service loses it', () => {
    expect(addService(plate(), type, 0.9)).toMatchObject({ tip: 40, total: 160, mood: 'happy' });
    expect(addService(plate(), type, 0.3)).toMatchObject({ tip: 30, total: 150, mood: 'happy' });
    expect(addService(plate(), type, 0.1)).toMatchObject({ tip: 0, total: 120, mood: 'okay' });
  });
  it('speed never rewards bad food', () => {
    expect(addService(plate({ quality: 'undercooked' }), type, 1)).toMatchObject({ tip: 0, mood: 'okay' });
    expect(addService(plate({ quality: 'burnt' }), type, 1)).toMatchObject({ total: 0, mood: 'unhappy' });
  });
});

it('every customer type has all its lines', () => {
  for (const { id } of CUSTOMER_TYPES) {
    for (const line of ['order', 'happy', 'okay', 'unhappy', 'left']) expect(en[`customer.${id}.${line}`], `${id} ${line}`).toBeTruthy();
  }
});
