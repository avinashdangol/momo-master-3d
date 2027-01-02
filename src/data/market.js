/**
 * What the market stalls of Basantapur sell. Prices are invented. `use` tells what happens:
 * wear: the player puts it on. eat: a little rest at once. keep: it stands on the shelf at the stall.
 */
const keep = (id, price) => ({ id, price, use: 'keep' }), wear = (id, price) => ({ id, price, use: 'wear' }), eat = (id, price) => ({ id, price, use: 'eat' });
export const GOODS = {
  curios: [keep('elephant', 350), keep('window', 600), keep('postcards', 80)],
  masks: [keep('puppet', 450), keep('lantern', 250), keep('flute', 200)],
  cloth: [wear('topi', 400), wear('pashmina', 900), wear('scarf', 500)],
  brass: [keep('jug', 800), keep('pot', 1200), keep('cups', 350)],
  fruit: [eat('oranges', 60), eat('bananas', 50), eat('apples', 80)],
  tea: [eat('milk_tea', 30), eat('lemon_tea', 40), keep('tea_box', 250)],
  flowers: [keep('marigolds', 180), keep('garland', 50), keep('roses', 150)],
};
const ALL = Object.values(GOODS).flat();
export const KEEPSAKES = ALL.filter(({ use }) => use !== 'eat').map(({ id }) => id);
/** Worn over any dress. */
export const WEARABLES = ALL.filter(({ use }) => use === 'wear').map(({ id }) => id);

/** Shopkeepers first ask a little more. Whoever asks kindly pays `kind` of the price. */
export const HAGGLING = { first: 1.2, kind: 0.95 };

/** Who stands behind each stall, in the order of MARKET in basantapur.js. All of them are invented. */
export const KEEPERS = [
  { who: 'Nabin', dress: 'newar' }, { who: 'Mina', dress: 'newar' }, { who: 'Kabita', dress: 'limbu' },
  { who: 'Sarita', dress: 'magar' }, { who: 'Prakash', dress: 'chhetri' }, { who: 'Rohan', dress: 'newar' },
  { who: 'Anisha', dress: 'tharu' }, { who: 'Dipak', dress: 'rai' },
  { who: 'Bikash', dress: 'madhesi' }, { who: 'Mina', dress: 'newar' }, { who: 'Anisha', dress: 'gurung' },
  { who: 'Pema', dress: 'sherpa' }, { who: 'Dipak', dress: 'tamang' },
];
