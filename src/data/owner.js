import { CHARACTERS, dressUp } from './characters.js';
import { DRESS_IDS, wear } from './dresses.js';
import { WEARABLES } from './market.js';

/** The people one can be. The first one has always stood behind the counter. All of them are invented. */
const OWNERS = [
  { name: 'Hari', age: 'adult', skin: 0xb57c54, hair: 0x1f1612, hairStyle: 'short', top: 'shirt', build: 'average', height: 1.02, trousers: 0x2f3440, shirts: [0xa83222] },
  ...CHARACTERS,
];
export const OWNER_NAMES = OWNERS.map(({ name }) => name);
/** The red shirt of the stall. */
const STALL = 0xa83222;

/** Bought at the market, and worn over everything else. */
const EXTRAS = { topi: { hat: ['topi', 0xf0e6d0, 'dhaka'] }, pashmina: { piece: ['stole', 0x8a2f5b, { border: 0xe0ad3c, width: 0.11, length: 0.42 }] }, scarf: { piece: ['stole', 0xf0e6d0, { pattern: 'dhaka' }] } };

/** Choices from a save, or from nowhere. Whatever is unknown becomes the first choice. */
export const cleanOwner = ({ who, dress, extra } = {}) => ({ extra: WEARABLES.includes(extra) ? extra : null, who: OWNER_NAMES.includes(who) ? who : OWNER_NAMES[0], dress: DRESS_IDS.includes(dress) ? dress : DRESS_IDS[0] });

/** Somebody for `new Person()`: who it is, in the chosen clothes. */
export function createOwner(choice) {
  const { who, dress, extra } = cleanOwner(choice), { hat, piece } = EXTRAS[extra] ?? {};
  const own = createLook(who, dress);
  if (!extra) return own;
  const { costume = { id: 'stall', legs: 'trousers', pieces: [], hat: own.type.accessory && ['topi', 0xf0e6d0, 'dhaka'], crossed: false }, ...look } = own.look;
  return { type: { accessory: null }, look: { ...look, costume: { ...costume, id: `${costume.id}+${extra}`, hat: hat ?? costume.hat, pieces: piece ? [...costume.pieces, piece] : costume.pieces } } };
}

function createLook(who, dress) {
  const look = dressUp(OWNERS.find(({ name }) => name === who));
  if (dress !== 'stall') return { type: { accessory: null }, look: wear(look, dress) };
  return { type: { accessory: look.lashes ? null : 'topi' }, look: { ...look, shirt: STALL, trim: look.trim && 0xf0d9a0 } };
}
