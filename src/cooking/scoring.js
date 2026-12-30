import { COOKING, PAYMENT } from '../data/config.js';

/** Turns steaming time into a result name. */
export function steamQuality(seconds, cookTimeSeconds, zones = COOKING.zones) {
  const ratio = seconds / cookTimeSeconds;
  if (ratio < zones.goodFrom) return 'undercooked';
  if (ratio < zones.perfectFrom) return 'good';
  if (ratio < zones.perfectTo) return 'perfect';
  if (ratio < zones.goodTo) return 'good';
  if (ratio < zones.burntFrom) return 'overcooked';
  return 'burnt';
}

/** Works out payment and stars for a served plate. */
export function evaluatePlate({ recipe, quality, acharAdded, mistakes }, payment = PAYMENT) {
  const food = Math.round(recipe.price * payment.qualityMultiplier[quality]);
  const forgotAchar = recipe.requiresAchar && !acharAdded;
  // Never charge more than the food was worth: a plate cannot lose money.
  const acharPenalty = forgotAchar ? Math.min(food, payment.missingAcharPenalty) : 0;
  const tip = forgotAchar
    ? 0
    : Math.max(0, payment.tip[quality] - mistakes * payment.tipLossPerMistake);

  let stars = { perfect: 3, good: 2, undercooked: 1, overcooked: 1, burnt: 0 }[quality];
  if (stars > 1 && forgotAchar) stars -= 1;
  if (stars === 3 && mistakes > 0) stars = 2;

  return { quality, food, acharPenalty, tip, total: food - acharPenalty + tip, stars };
}
