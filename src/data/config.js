/** Central balancing values. Change numbers here, not in the systems that use them. */
export const COOKING = {
  mixSeconds: 2.2,
  momosPerFold: 2,
  /** A marker runs up and down while folding. Folding while it is between `from` and `to` makes neat pleats. */
  fold: { seconds: 0.95, from: 0.38, to: 0.66 },
  /** Stops a double click on "steam" from pulling the momos straight back out. */
  minSteamSeconds: 1,
  /** Zone borders, as multiples of the recipe's cookTimeSeconds. */
  zones: { goodFrom: 0.75, perfectFrom: 1, perfectTo: 1.3, goodTo: 1.55, burntFrom: 2 },
  /**
   * Temperature inside the momos, in degrees Celsius, when each zone begins. Food is commonly
   * considered safe from about 74, so perfect starts at 75. Steam itself stays near 100.
   */
  temperatures: { start: 0, goodFrom: 65, perfectFrom: 75, perfectTo: 85, goodTo: 92, burntFrom: 100 },
};

export const PAYMENT = {
  startingMoney: 0,
  qualityMultiplier: { perfect: 1, good: 1, undercooked: 0.5, overcooked: 0.6, burnt: 0 },
  tip: { perfect: 30, good: 10, undercooked: 0, overcooked: 0, burnt: 0 },
  /** Extra tip for every neat fold on a plate that earns a tip. */
  neatFoldTip: 4,
  missingAcharPenalty: 30,
  tipLossPerMistake: 10,
  /** A forgotten drink or side is not paid for, and takes this off the tip. */
  tipLossMissingExtra: 20,
};

export const CUSTOMERS = {
  /** Length of each step in seconds. */
  seconds: { arriving: 4, ordering: 1.4, receiving: 0.8, seating: 3.2, eating: 8, settling: 3.6, paying: 2.4, leaving: 4.5, stepping_up: 0.9, gap: 0.6, queueGap: 2.5 },
  /** Stools at the first table. More tables are in data/shop.js. */
  seats: 2,
  /** The very first customers wait longer, so that new players can learn. */
  learningPlates: 2,
  learningPatience: 1.6,
  /** Above this share of patience left, quick service adds to the tip. Below the other, there is no tip. */
  quickAbove: 0.45,
  quickTip: 10,
  slowBelow: 0.15,
};
