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
  { id: 'chilli', needs: ['buff_momo', 'chilli_momo'] },
  { id: 'jhol', needs: ['jhol_momo'] },
];
const DIPS = ['tomato', 'sesame', 'chilli'];

/** Drinks and side dishes, ordered together with momo. The player gets them ready while the momos cook. */
export const EXTRAS = [
  { id: 'tea', price: 40 },
  { id: 'soda', price: 50 },
  { id: 'lassi', price: 70 },
  { id: 'sel_roti', price: 50 },
  { id: 'potatoes', price: 60 },
  { id: 'jeri', price: 80 },
];
/** How many customers want one, once the stall sells any. */
export const EXTRA_CHANCE = 0.6;

/** `method` is steam or fry. A `coated` dish is covered in its sauce, like soup momo. Every plate has ten pieces, because the 3D scene has ten momos. */
export const RECIPES = Object.fromEntries([
  { id: 'veg_momo', price: 120, ingredients: { flour: 1, vegetables: 1, spices: 1 }, cookTimeSeconds: 12 },
  { id: 'chicken_momo', price: 180, ingredients: { flour: 1, chicken: 1, spices: 1 }, cookTimeSeconds: 13 },
  { id: 'buff_momo', price: 200, ingredients: { flour: 1, buffalo: 1, spices: 1 }, cookTimeSeconds: 14 },
  { id: 'jhol_momo', price: 240, ingredients: { flour: 1, chicken: 1, vegetables: 1, spices: 1 }, cookTimeSeconds: 13, sauces: ['jhol'], coated: true },
  { id: 'fried_momo', price: 260, ingredients: { flour: 1, buffalo: 1, vegetables: 1, spices: 1 }, cookTimeSeconds: 10, method: 'fry' },
  { id: 'mixed_momo', price: 280, ingredients: { flour: 1, chicken: 1, buffalo: 1, spices: 1 }, cookTimeSeconds: 14 },
  { id: 'kothey_momo', price: 300, ingredients: { flour: 1, chicken: 1, vegetables: 1, spices: 1 }, cookTimeSeconds: 11, method: 'fry' },
  { id: 'chilli_momo', price: 330, ingredients: { flour: 1, buffalo: 1, spices: 1 }, cookTimeSeconds: 10, method: 'fry', sauces: ['chilli'], coated: true },
].map((recipe) => [recipe.id, { method: 'steam', portionSize: 10, requiresAchar: true, sauces: DIPS, ...recipe }]));
