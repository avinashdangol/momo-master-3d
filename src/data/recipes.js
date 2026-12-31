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

/** `needs` is the recipe that brings the sauce to the stall. */
export const SAUCES = [
  { id: 'tomato', needs: null },
  { id: 'sesame', needs: 'chicken_momo' },
  { id: 'chilli', needs: 'buff_momo' },
  { id: 'jhol', needs: 'jhol_momo' },
];
const DIPS = ['tomato', 'sesame', 'chilli'];

/** `method` is steam or fry. Every plate has ten pieces, because the 3D scene has ten momos. */
export const RECIPES = Object.fromEntries([
  { id: 'veg_momo', price: 120, ingredients: { flour: 1, vegetables: 1, spices: 1 }, cookTimeSeconds: 12 },
  { id: 'chicken_momo', price: 180, ingredients: { flour: 1, chicken: 1, spices: 1 }, cookTimeSeconds: 13 },
  { id: 'buff_momo', price: 200, ingredients: { flour: 1, buffalo: 1, spices: 1 }, cookTimeSeconds: 14 },
  { id: 'jhol_momo', price: 240, ingredients: { flour: 1, chicken: 1, vegetables: 1, spices: 1 }, cookTimeSeconds: 13, sauces: ['jhol'] },
  { id: 'fried_momo', price: 260, ingredients: { flour: 1, buffalo: 1, vegetables: 1, spices: 1 }, cookTimeSeconds: 10, method: 'fry' },
].map((recipe) => [recipe.id, { method: 'steam', portionSize: 10, requiresAchar: true, sauces: DIPS, ...recipe }]));
