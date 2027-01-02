/**
 * Everything the player can buy. `prices` has one price per level. Names and descriptions
 * are in locales/en.json as shop.<id> and shop.<id>.<level>.
 */
export const SHOP = [
  { id: 'steamer', group: 'upgrades', prices: [400, 1200] },
  { id: 'tables', group: 'upgrades', prices: [500, 1500] },
  { id: 'stall', group: 'upgrades', prices: [350, 1100] },
  { id: 'tea', group: 'upgrades', prices: [250, 900] },
  { id: 'chicken_momo', group: 'menu', prices: [300] },
  { id: 'veg_jhol_momo', group: 'menu', prices: [500] },
  { id: 'jhol_momo', group: 'menu', prices: [900] },
  { id: 'fried_momo', group: 'menu', prices: [1300] },
  { id: 'mixed_momo', group: 'menu', prices: [1600] },
  { id: 'kothey_momo', group: 'menu', prices: [2000] },
  { id: 'chilli_momo', group: 'menu', prices: [2500] },
  // Drinks and sides have the same id as in EXTRAS, with extra_ in front.
  { id: 'extra_tea', group: 'extras', prices: [200] },
  { id: 'extra_coffee', group: 'extras', prices: [250] },
  { id: 'extra_soda', group: 'extras', prices: [300] },
  { id: 'extra_lassi', group: 'extras', prices: [500] },
  { id: 'extra_sel_roti', group: 'extras', prices: [350] },
  { id: 'extra_potatoes', group: 'extras', prices: [450] },
  { id: 'extra_jeri', group: 'extras', prices: [650] },
  { id: 'cook', group: 'helpers', prices: [1000], wage: 120 },
  { id: 'waiter', group: 'helpers', prices: [1400], wage: 140 },
  { id: 'pokhara', group: 'cities', prices: [6000] },
  { id: 'chitwan', group: 'cities', prices: [12000] },
  { id: 'namche', group: 'cities', prices: [20000] },
];

/** What each level of an upgrade does. The first number is without the upgrade. */
export const EFFECTS = {
  steamer: { cookTime: [1, 0.82, 0.68] },
  tables: { seats: [2, 4, 6] },
  stall: { tips: [1, 1.15, 1.3] },
  tea: { patience: [1, 1.2, 1.4] },
};

export const CITIES = {
  kathmandu: { price: 1 },
  pokhara: { price: 1.4 },
  chitwan: { price: 1.7 },
  // Everything has to be carried up the mountain, so everything costs more.
  namche: { price: 2.1 },
};
/** What each stall in another city brings in every day. */
export const OTHER_STALL_INCOME = 400;
