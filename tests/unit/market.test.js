import { describe, expect, it } from 'vitest';
import data from '../../src/assets/basantapur.json';
import { MARKET } from '../../src/data/basantapur.js';
import { GOODS, KEEPERS } from '../../src/data/market.js';
import { CHARACTERS } from '../../src/data/characters.js';
import { DRESSES } from '../../src/data/dresses.js';
import en from '../../src/data/locales/en.json';
import { EconomyManager } from '../../src/economy/EconomyManager.js';
import { Market } from '../../src/economy/Market.js';
import { EventBus } from '../../src/core/EventBus.js';
import { SaveManager } from '../../src/save/SaveManager.js';
import { readMap } from '../../src/scenes/basantapur/Basantapur.js';
import { createObstacles } from '../../src/scenes/basantapur/district.js';
import { shopPlaces } from '../../src/scenes/basantapur/keepers.js';

const open = (money, kind = 'masks') => {
  const economy = new EconomyManager(new EventBus());
  economy.load({ money });
  const market = new Market(economy);
  market.enter(kind);
  return { economy, market };
};

describe('buying at the market', () => {
  it('tells the price only when asked, and sells nothing before that', () => {
    const { economy, market } = open(1000);
    expect(market.buy()).toBe(null);
    expect(market.haggle()).toBe(null);
    expect(market.ask('puppet')).toBe('price');
    expect(market.price).toBe(540);
    expect(economy.money).toBe(1000);
  });

  it('gives a better price once', () => {
    const { market } = open(1000);
    market.ask('puppet');
    expect(market.haggle()).toBe('lower');
    expect(market.price).toBe(430);
    expect(market.haggle()).toBe(null);
  });

  it('takes the money, and keeps the thing for good', () => {
    const { economy, market } = open(1000);
    market.ask('flute');
    expect(market.buy()).toMatchObject({ answer: 'sold', good: { id: 'flute' } });
    expect(economy.money).toBe(760);
    expect(market.ask('flute')).toBe('owned');
    expect(market.buy()).toBe(null);
    expect(market.progress).toEqual({ souvenirs: ['flute'] });
  });

  it('changes nothing when there is not enough money, or when the player leaves', () => {
    const { economy, market } = open(100);
    market.ask('puppet');
    expect(market.buy().answer).toBe('poor');
    market.leave();
    expect(market.buy()).toBe(null);
    expect(economy.money).toBe(100);
    expect(market.owned.size).toBe(0);
  });

  it('can sell food again and again', () => {
    const { market } = open(500, 'fruit');
    for (let i = 0; i < 2; i++) { market.ask('bananas'); expect(market.buy().answer).toBe('sold'); }
    expect(market.owned.size).toBe(0);
  });

  it('is saved, and a damaged save does no harm', () => {
    const store = new Map(), storage = { getItem: (key) => store.get(key) ?? null, setItem: (key, value) => store.set(key, value), removeItem: (key) => store.delete(key) };
    const save = new SaveManager(storage), { economy, market } = open(1000);
    market.ask('flute'); market.buy();
    save.saveProgress({ ...economy.progress, ...market.progress });
    expect(new SaveManager(storage).loadProgress().souvenirs).toEqual(['flute']);
    market.load({ souvenirs: ['crown', 'topi'] });
    expect([...market.owned]).toEqual(['topi']);
  });
});

describe('the market stalls', () => {
  const map = readMap(data), shops = shopPlaces(map.market), obstacles = createObstacles(map);

  it('all have goods with names, and a shopkeeper', () => {
    expect(KEEPERS).toHaveLength(MARKET.length);
    for (const { kind } of MARKET) for (const { id, price } of GOODS[kind]) { expect(en[`goods.${id}`], id).toBeTruthy(); expect(price).toBeGreaterThan(0); }
    for (const { who, dress } of KEEPERS) { expect(CHARACTERS.some(({ name }) => name === who), who).toBe(true); expect(DRESSES.some(({ id }) => id === dress), dress).toBe(true); }
  });

  it('have room for the player in front, and for the shopkeeper behind', () => {
    for (const { id, x, z, behind } of shops) {
      for (const place of [{ x, z }, behind]) {
        const [fx, fz] = obstacles.free(place.x, place.z, 0.3);
        expect(Math.hypot(fx - place.x, fz - place.z), `${id} ${place === behind}`).toBeLessThan(0.05);
      }
    }
  });
});
