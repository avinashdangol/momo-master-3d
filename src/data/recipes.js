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

export const RECIPES = {
  veg_momo: {
    id: 'veg_momo',
    price: 120,
    ingredients: { flour: 1, vegetables: 1, spices: 1 },
    cookTimeSeconds: 12,
    portionSize: 10,
    requiresAchar: true,
  },
};
