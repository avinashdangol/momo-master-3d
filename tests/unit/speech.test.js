import { describe, expect, it } from 'vitest';
import { CHARACTERS, TOURISTS } from '../../src/data/characters.js';
import { CUSTOMER_TYPES } from '../../src/data/customers.js';
import en from '../../src/data/locales/en.json';
import { NEPALI } from '../../src/data/nepali.js';
import { RECIPES } from '../../src/data/recipes.js';
import { CustomerSystem } from '../../src/customers/CustomerSystem.js';
import { EventBus } from '../../src/core/EventBus.js';
import { line, orderOf } from '../../src/ui/lines.js';

describe('what people say', () => {
  it('has every line of Nepali customers, and every answer to them, in Nepali', () => {
    const types = CUSTOMER_TYPES.filter(({ speaks }) => speaks === 'ne').map(({ id }) => id);
    expect(types).toEqual(['student', 'office_worker', 'regular', 'hungry']);
    const needed = Object.keys(en).filter((key) => types.some((id) => key.startsWith(`customer.${id}.`) || key.startsWith(`reply.order.${id}.`))
      || /^(reply\.restless|dish|with|goods|market)\./.test(key) && !/\.(button|short)$|^market\.(title|talk|kept|worn|eaten)$/.test(key) || key === 'order.with');
    expect(Object.keys(NEPALI).sort()).toEqual(needed.sort());
  });

  it('has every line in English and in Nepali letters', () => {
    for (const [key, [text, spoken]] of Object.entries(NEPALI)) {
      expect(text, key).toMatch(/^[\x20-\x7e]+$/);
      expect(spoken.replace(/\{\w+\}/g, ''), key).toMatch(/^[\u0900-\u097f\s,!?]+$/);
      const places = (words) => (words.match(/\{\w+\}/g) ?? []).sort();
      expect(places(text), key).toEqual(places(en[key]));
      expect(places(spoken), key).toEqual(places(en[key]));
    }
  });

  it('puts the order into the words of the customer', () => {
    expect(RECIPES.buff_momo).toBeTruthy();
    const order = orderOf({ recipeId: 'buff_momo', extra: 'tea' });
    expect(line('customer.student.order', 'ne', order)).toEqual({
      language: 'ne', text: 'Namaste! Malai ek plate buff steam momo ra ek cup masala chiya dinuna. Exam aaunai lagyo!',
      spoken: 'नमस्ते! मलाई एक प्लेट बफ स्टिम मोमो र एक कप मसला चिया दिनुन। एक्जाम आउनै लाग्यो!',
      meaning: 'Namaste! One plate of buff steam momo and a masala tea, please. My exam is coming!',
    });
    const english = line('customer.tourist.order', 'en', order);
    expect(english).toMatchObject({ language: 'en', meaning: null });
    expect(english.text).toContain('buff steam momo and a masala tea');
    expect(english.spoken).toBe(english.text);
  });

  it('sends only visitors from abroad as tourists', () => {
    const customers = new CustomerSystem(new EventBus()), seen = new Set();
    customers.start(99);
    for (let i = 0; i < 4000; i++) {
      customers.update(0.5);
      for (const { customer } of customers.visits) {
        seen.add(customer.type.id);
        expect((customer.type.id === 'tourist' ? TOURISTS : CHARACTERS).map(({ name }) => name)).toContain(customer.name);
      }
    }
    expect(seen.size).toBe(CUSTOMER_TYPES.length);
  });
});
