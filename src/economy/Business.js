import { CITIES, EFFECTS, OTHER_STALL_INCOME, SHOP } from '../data/shop.js';
import { EXTRA_CHANCE, EXTRAS, RECIPES, SAUCES } from '../data/recipes.js';

const item = (id) => SHOP.find((entry) => entry.id === id);

/** What the player owns, and what that changes in the game. Money itself stays in EconomyManager. */
export class Business {
  constructor(economy) {
    this.economy = economy;
    this.load();
  }

  load({ day = 1, city = 'kathmandu', levels = {} } = {}) {
    this.day = day;
    this.levels = { ...levels };
    this.city = this.owns(city) || city === 'kathmandu' ? city : 'kathmandu';
  }

  get progress() {
    return { day: this.day, city: this.city, levels: { ...this.levels } };
  }

  level(id) {
    return this.levels[id] ?? 0;
  }

  owns(id) {
    return this.level(id) > 0;
  }

  /** Whether a dish is on the menu now. */
  sells(recipeId) {
    return Boolean(RECIPES[recipeId].starter) || this.owns(recipeId);
  }

  /** Every dish, drink and side with its price, and what it costs to unlock the ones that are not sold yet. */
  get board() {
    const entry = (id, price, shopId, open) => ({ id, price: this.#cityPrice(price), open, unlock: open ? null : item(shopId).prices[0] });
    return {
      dishes: Object.values(RECIPES).map(({ id, price, main = false }) => ({ ...entry(id, price, id, this.sells(id)), main })),
      extras: EXTRAS.map(({ id, price }) => entry(id, price, `extra_${id}`, this.owns(`extra_${id}`))),
    };
  }

  /** Null when everything has been bought. */
  price(id) {
    return item(id).prices[this.level(id)] ?? null;
  }

  buy(id) {
    const price = this.price(id);
    if (price === null || !this.economy.spend(price)) return false;
    this.levels[id] = this.level(id) + 1;
    return true;
  }

  get seats() { return EFFECTS.tables.seats[this.level('tables')]; }
  get tips() { return EFFECTS.stall.tips[this.level('stall')]; }
  get patience() { return EFFECTS.tea.patience[this.level('tea')]; }
  get recipes() { return Object.values(RECIPES).filter(({ id }) => this.sells(id)); }
  get sauces() { return SAUCES.filter(({ needs }) => !needs.length || needs.some((recipe) => this.sells(recipe))).map(({ id }) => id); }

  /** Drinks and side dishes on the menu. */
  get extras() { return EXTRAS.filter(({ id }) => this.owns(`extra_${id}`)).map(({ id }) => id); }

  #cityPrice(price) {
    return Math.round((price * CITIES[this.city].price) / 10) * 10;
  }

  /** The recipe as this stall makes it: faster with a better steamer, dearer in a richer city. */
  prepare(recipeId, extraId = null) {
    const recipe = RECIPES[recipeId];
    return {
      ...recipe,
      price: this.#cityPrice(recipe.price),
      extraPrice: extraId ? this.#cityPrice(EXTRAS.find(({ id }) => id === extraId).price) : 0,
      cookTimeSeconds: recipe.cookTimeSeconds * EFFECTS.steamer.cookTime[this.level('steamer')],
    };
  }

  /** What a customer asks for. In the rain, people like hot soup momo and hot drinks. */
  chooseOrder(random, raining = false) {
    const list = this.recipes.flatMap((recipe) => Array(recipe.main || (raining && recipe.sauces.includes('jhol')) ? 3 : 1).fill(recipe));
    const recipe = list[Math.floor(random() * list.length)];
    const sauces = recipe.sauces.filter((id) => this.sauces.includes(id));
    const order = { recipeId: recipe.id, sauce: sauces[Math.floor(random() * sauces.length)] };
    const extras = this.extras.flatMap((id) => (raining && ['tea', 'coffee'].includes(id) ? [id, id, id] : [id]));
    if (extras.length && random() < EXTRA_CHANCE) order.extra = extras[Math.floor(random() * extras.length)];
    return order;
  }

  /** The cities with a stall of one's own where one is not at the moment. */
  get otherCities() {
    return Object.keys(CITIES).filter((city) => city !== this.city && (city === 'kathmandu' || this.owns(city)));
  }

  travel(city) {
    if (city === this.city || !(city in CITIES) || (city !== 'kathmandu' && !this.owns(city))) return false;
    this.city = city;
    return true;
  }

  /** Pays the helpers, collects from the other stall and turns the page. Never takes more than there is. */
  endDay() {
    const due = SHOP.reduce((sum, { id, wage = 0 }) => sum + (this.owns(id) ? wage : 0), 0);
    const otherStall = this.otherCities.length * OTHER_STALL_INCOME;
    if (otherStall) this.economy.earn(otherStall);
    const wages = Math.min(due, this.economy.money);
    if (wages) this.economy.spend(wages);
    const summary = { day: this.day, ...this.economy.today, wages, otherStall };
    this.day += 1;
    this.economy.startDay();
    return summary;
  }
}
