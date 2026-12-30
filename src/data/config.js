/** Central balancing values. Change numbers here, not in the systems that use them. */
export const COOKING = {
  mixSeconds: 2.2,
  momosPerFold: 2,
  /** Stops a double click on "steam" from pulling the momos straight back out. */
  minSteamSeconds: 1,
  /** Zone borders, as multiples of the recipe's cookTimeSeconds. */
  zones: { goodFrom: 0.75, perfectFrom: 1, perfectTo: 1.3, goodTo: 1.55, burntFrom: 2 },
};

export const PAYMENT = {
  startingMoney: 0,
  qualityMultiplier: { perfect: 1, good: 1, undercooked: 0.5, overcooked: 0.6, burnt: 0 },
  tip: { perfect: 30, good: 10, undercooked: 0, overcooked: 0, burnt: 0 },
  missingAcharPenalty: 30,
  tipLossPerMistake: 10,
};
