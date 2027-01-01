/** Three goals a day, one from each group. Numbers may depend on the day, the average price on the menu and the number of seats. */
const grow = (from, every, most) => (day) => Math.min(most, from + Math.floor((day - 1) / every));

export const GOALS = [
  [
    { id: 'plates', target: grow(3, 3, 7) },
    { id: 'earn', target: (day, { price }) => Math.round((price * Math.min(5.5, 2.5 + day * 0.25)) / 50) * 50 },
  ],
  [
    { id: 'perfect', target: grow(2, 3, 5) },
    { id: 'streak', target: grow(2, 4, 4) },
  ],
  [
    // A hired cook folds quickly but plainly, so this one is only for players who fold.
    { id: 'neat', target: grow(6, 2, 16), without: 'cook' },
    { id: 'liked', target: grow(1, 4, 3) },
    { id: 'kept', target: () => 1 },
  ],
];

export const goalReward = (day) => 50 + 10 * Math.min(15, day);

/** What people call the stall, by the number of goals reached. Every rank brings better tips. */
export const RANKS = [
  { id: 'new', goals: 0 },
  { id: 'favourite', goals: 3 },
  { id: 'neighbourhood', goals: 8 },
  { id: 'city', goals: 16 },
  { id: 'master', goals: 30 },
];
export const RANK_TIPS = 0.05;

/** Perfect plates in a row: extra tip from the second one on. */
export const STREAK = { tip: 10, most: 50 };
