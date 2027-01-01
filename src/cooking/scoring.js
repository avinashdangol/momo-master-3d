import { COOKING, CUSTOMERS, PAYMENT } from '../data/config.js';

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

/** Temperature inside the momos. It follows the same zones as the result, so the two always agree. */
export function steamTemperature(seconds, cookTimeSeconds, { zones, temperatures } = COOKING) {
  const ratio = seconds / cookTimeSeconds;
  let from = 0, fromDegrees = temperatures.start;
  for (const zone of ['goodFrom', 'perfectFrom', 'perfectTo', 'goodTo', 'burntFrom']) {
    if (ratio < zones[zone]) {
      return fromDegrees + ((ratio - from) / (zones[zone] - from)) * (temperatures[zone] - fromDegrees);
    }
    from = zones[zone];
    fromDegrees = temperatures[zone];
  }
  return fromDegrees;
}

/** Works out payment and stars for a served plate. */
export function evaluatePlate({ recipe, quality, acharAdded, wrongSauce = false, mistakes, wantedExtra = null, extraAdded = false, neatFolds = 0 }, payment = PAYMENT) {
  const food = Math.round(recipe.price * payment.qualityMultiplier[quality]);
  const forgotAchar = recipe.requiresAchar && !acharAdded;
  // Never charge more than the food was worth: a plate cannot lose money.
  const acharPenalty = forgotAchar ? Math.min(food, payment.missingAcharPenalty) : 0;
  const missingExtra = wantedExtra !== null && !extraAdded;
  const extra = extraAdded ? recipe.extraPrice ?? 0 : 0;
  const plain = forgotAchar || wrongSauce
    ? 0
    : Math.max(0, payment.tip[quality] - mistakes * payment.tipLossPerMistake - (missingExtra ? payment.tipLossMissingExtra : 0));
  // Like quick service, neat pleats only add to a plate that is good anyway.
  const tip = plain > 0 ? plain + neatFolds * payment.neatFoldTip : 0;

  let stars = { perfect: 3, good: 2, undercooked: 1, overcooked: 1, burnt: 0 }[quality];
  if (stars > 1 && (forgotAchar || wrongSauce)) stars -= 1;
  if (stars === 3 && (mistakes > 0 || missingExtra)) stars = 2;

  return { quality, food, acharPenalty, wrongSauce, missingExtra, extra, tip, total: food - acharPenalty + extra + tip, stars };
}

/** Adds what the customer thought of the service to a plate result. `patienceLeft` is 0 to 1, `tips` a bonus from upgrades and busy hours, `chatTip` one for good conversation. */
export function addService(result, customerType, patienceLeft, config = CUSTOMERS, tips = 1, chatTip = 0) {
  let tip = 0;
  // Only a plate that already earned a tip can earn more, so speed never rewards bad food.
  if (result.tip > 0 && patienceLeft >= config.slowBelow) {
    const quick = patienceLeft > config.quickAbove ? config.quickTip : 0;
    tip = Math.round((result.tip + quick + chatTip) * customerType.tipMultiplier * tips);
  }
  const mood = result.stars === 0 ? 'unhappy' : result.stars === 1 || patienceLeft < config.slowBelow ? 'okay' : 'happy';
  return { ...result, tip, total: result.food - result.acharPenalty + (result.extra ?? 0) + tip, mood };
}
