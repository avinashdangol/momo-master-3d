/**
 * Recipes and ingredients. All prices and times are adjustable prototype values,
 * not real-world market prices.
 */
export const INGREDIENTS = [
  { id: 'flour', key: '1' },
  { id: 'vegetables', key: '2' },
  { id: 'spices', key: '3' },
  { id: 'chicken', key: '4' },
  { id: 'buffalo', key: '5' },
];

/** `needs` lists the recipes that bring the sauce to the stall. Empty means it is always there. */
export const SAUCES = [
  { id: 'tomato', needs: [] },
  { id: 'sesame', needs: ['chicken_momo'] },
  { id: 'chilli', needs: ['fried_momo', 'chilli_momo'] },
  { id: 'jhol', needs: ['veg_jhol_momo', 'jhol_momo', 'buff_jhol_momo'] },
];
const DIPS = ['tomato', 'sesame', 'chilli'];

/** Drinks and side dishes, ordered together with momo. The player gets them ready while the momos cook. */
export const EXTRAS = [
  { id: 'tea', price: 40 },
  { id: 'coffee', price: 60 },
  { id: 'soda', price: 50 },
  { id: 'lassi', price: 70 },
  { id: 'sel_roti', price: 50 },
  { id: 'potatoes', price: 60 },
  { id: 'jeri', price: 80 },
];
/** How many customers want one, once the stall sells any. */
export const EXTRA_CHANCE = 0.6;

/**
 * In the order of the menu board. A `starter` is there from the first day, all others are unlocked in the shop.
 * A `main` dish is what the stall is known for, and is asked for three times as often.
 * `method` is steam or fry. A `coated` dish is covered in its sauce, like soup momo.
 * Every plate has ten pieces, because the 3D scene has ten momos.
 */
export const RECIPES = Object.fromEntries([
  { id: 'buff_momo', starter: true, main: true, price: 200, ingredients: { flour: 1, buffalo: 1, spices: 1 }, cookTimeSeconds: 14 },
  { id: 'buff_jhol_momo', starter: true, main: true, price: 260, ingredients: { flour: 1, buffalo: 1, spices: 1 }, cookTimeSeconds: 14, sauces: ['jhol'], coated: true },
  { id: 'veg_momo', starter: true, price: 120, ingredients: { flour: 1, vegetables: 1, spices: 1 }, cookTimeSeconds: 12 },
  { id: 'veg_jhol_momo', price: 190, ingredients: { flour: 1, vegetables: 1, spices: 1 }, cookTimeSeconds: 12, sauces: ['jhol'], coated: true },
  { id: 'chicken_momo', price: 180, ingredients: { flour: 1, chicken: 1, spices: 1 }, cookTimeSeconds: 13 },
  // The chicken one. It came first, and its id is in saved games.
  { id: 'jhol_momo', price: 240, ingredients: { flour: 1, chicken: 1, spices: 1 }, cookTimeSeconds: 13, sauces: ['jhol'], coated: true },
  { id: 'fried_momo', price: 260, ingredients: { flour: 1, buffalo: 1, vegetables: 1, spices: 1 }, cookTimeSeconds: 10, method: 'fry' },
  { id: 'mixed_momo', price: 280, ingredients: { flour: 1, chicken: 1, buffalo: 1, spices: 1 }, cookTimeSeconds: 14 },
  { id: 'kothey_momo', price: 300, ingredients: { flour: 1, chicken: 1, vegetables: 1, spices: 1 }, cookTimeSeconds: 11, method: 'fry' },
  { id: 'chilli_momo', price: 330, ingredients: { flour: 1, buffalo: 1, spices: 1 }, cookTimeSeconds: 10, method: 'fry', sauces: ['chilli'], coated: true },
].map((recipe) => [recipe.id, { method: 'steam', portionSize: 10, requiresAchar: true, sauces: DIPS, ...recipe }]));
