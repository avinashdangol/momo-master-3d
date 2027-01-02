/**
 * What the owner of the stall can wear. Communities of Nepal have many ways to dress, by region,
 * age and occasion. Each one here is one festive example in a simplified form, never the only one.
 *
 * top: shirt or kurta. legs: trousers, bare (under a short wrap) or none (hidden by a long skirt).
 * pieces are made in scenes/people/costume.js: [kind, colour, { pattern, border, ... }].
 */
const RED = 0xa8242c, MAROON = 0x6e1626, CREAM = 0xf0e6d0, WHITE = 0xf3efe6, BLACK = 0x1d1a1e, YELLOW = 0xe6b32e, GREEN = 0x1f6b47, NAVY = 0x26304d, BLUE = 0x2a5490, GOLD = 0xe0ad3c, SILVER = 0xc9cdd2, CORAL = 0xd2452f;

const daura = (colour, waistcoat, belt, hat, options) => ({
  top: 'kurta', shirt: colour, trousers: colour, crossed: true,
  pieces: [['waistcoat', waistcoat, options], ['belt', belt]], hat,
});

export const DRESSES = [
  { id: 'newar',
    man: daura(0xd9d3c4, BLACK, WHITE, ['topi', BLACK]),
    woman: { top: 'shirt', shirt: RED, legs: 'none', crossed: true, pieces: [['skirt', BLACK, { border: RED, hem: 0.16 }], ['belt', WHITE], ['sash', WHITE, { width: 0.1, border: RED }], ['necklace', GOLD]] } },
  { id: 'magar',
    man: { top: 'shirt', shirt: WHITE, legs: 'bare', crossed: true, pieces: [['waistcoat', BLACK], ['skirt', WHITE, { hem: 0.42, flare: 0.5 }], ['belt', RED]], hat: ['topi', CREAM, 'dhaka'] },
    woman: { top: 'shirt', shirt: GREEN, legs: 'none', crossed: true, pieces: [['skirt', 0x3a2340, { pattern: 'flowers' }], ['belt', YELLOW], ['sash', RED], ['necklace', GOLD, { coins: true }]] } },
  { id: 'gurung',
    man: { top: 'shirt', shirt: WHITE, legs: 'bare', crossed: true, pieces: [['skirt', WHITE, { hem: 0.42, flare: 0.5 }], ['belt', NAVY], ['sash', 0xe2d6ba, { width: 0.15 }]], hat: ['topi', BLACK] },
    woman: { top: 'shirt', shirt: MAROON, legs: 'none', crossed: true, pieces: [['skirt', BLUE, { pattern: 'flowers' }], ['belt', YELLOW], ['sash', 0x8a1f3d, { width: 0.1, border: GOLD }], ['necklace', CORAL, { coins: true }]] } },
  { id: 'tharu',
    man: { top: 'shirt', shirt: WHITE, legs: 'bare', pieces: [['waistcoat', BLUE], ['skirt', WHITE, { hem: 0.3, pleats: true, flare: 0.5 }], ['belt', RED]] },
    woman: { top: 'shirt', shirt: BLACK, legs: 'none', pieces: [['skirt', CORAL, { bands: [YELLOW, BLACK, WHITE], flare: 1.7, pleats: true }], ['belt', YELLOW], ['necklace', SILVER, { coins: true }]] } },
  { id: 'bahun',
    man: daura(CREAM, 0x3b3f49, WHITE, ['topi', CREAM, 'dhaka']),
    woman: { top: 'shirt', shirt: RED, legs: 'none', crossed: true, pieces: [['skirt', 0xb5202f, { pattern: 'flowers', border: GOLD }], ['belt', YELLOW], ['sash', 0xe58fa0, { width: 0.13, border: GOLD }], ['necklace', GREEN]] } },
  { id: 'chhetri',
    man: daura(0xa9b4bd, NAVY, CREAM, ['topi', CREAM, 'dhaka']),
    woman: { top: 'shirt', shirt: MAROON, legs: 'none', crossed: true, pieces: [['skirt', GREEN, { pattern: 'flowers', border: RED }], ['belt', WHITE], ['sash', RED, { width: 0.13, border: GOLD }], ['necklace', GOLD]] } },
  { id: 'tamang',
    man: { top: 'shirt', shirt: CREAM, trousers: 0x3d3540, pieces: [['waistcoat', 0x7a2a26, { pattern: 'stripes' }], ['belt', BLUE]], hat: ['woollen', 0xb5342b, YELLOW] },
    woman: { top: 'shirt', shirt: BLACK, legs: 'none', crossed: true, pieces: [['skirt', BLUE, { bands: [RED, BLUE, RED, BLUE, RED], border: RED }], ['belt', YELLOW], ['necklace', CORAL, { coins: true }]], hat: ['woollen', 0xb5342b, YELLOW] } },
  { id: 'limbu',
    man: daura(WHITE, CREAM, RED, ['topi', CREAM, 'dhaka'], { pattern: 'dhaka' }),
    woman: { top: 'shirt', shirt: RED, legs: 'none', crossed: true, pieces: [['skirt', CREAM, { pattern: 'dhaka' }], ['belt', RED], ['sash', CREAM, { pattern: 'dhaka', width: 0.11 }], ['necklace', GOLD, { coins: true }]] } },
  { id: 'rai',
    man: daura(0xe5dcc6, 0x23392f, RED, ['topi', CREAM, 'dhaka']),
    woman: { top: 'shirt', shirt: 0x22503c, legs: 'none', crossed: true, pieces: [['skirt', 0x5d1a2b, { border: GOLD }], ['belt', YELLOW], ['stole', CREAM, { pattern: 'dhaka' }], ['necklace', GOLD, { coins: true }]] } },
  { id: 'sherpa',
    man: { top: 'shirt', shirt: CREAM, trousers: 0x2b2730, crossed: true, pieces: [['waistcoat', 0x3a2b2a, { wrap: true }], ['skirt', 0x3a2b2a, { hem: 0.4, flare: 0.8 }], ['belt', CORAL]], hat: ['woollen', 0x8a5a34, 0xd9bd84] },
    woman: { top: 'shirt', shirt: 0xd05a86, legs: 'none', crossed: true, pieces: [['waistcoat', NAVY, { wrap: true }], ['skirt', NAVY], ['apron', WHITE, { pattern: 'stripes' }], ['belt', CORAL], ['necklace', CORAL]] } },
  { id: 'madhesi',
    man: { top: 'kurta', shirt: WHITE, legs: 'bare', pieces: [['skirt', WHITE, { hem: 0.26, pleats: true, flare: 0.5 }], ['stole', CORAL, { border: WHITE }]] },
    woman: { top: 'shirt', shirt: 0x2f7a3c, legs: 'none', pieces: [['skirt', 0xe08a1e, { border: RED, pleats: true }], ['sash', 0xe08a1e, { width: 0.17, border: RED }], ['necklace', GOLD]] } },
];
export const DRESS_IDS = ['stall', ...DRESSES.map(({ id }) => id)];

/** The looks of a person in a dress. Without one they keep their own clothes. */
export function wear(look, id) {
  const dress = DRESSES.find((candidate) => candidate.id === id);
  if (!dress) return look;
  const { legs = 'trousers', pieces, hat = null, crossed = false, ...clothes } = look.lashes ? dress.woman : dress.man;
  return { ...look, trim: undefined, shawl: false, ...clothes, costume: { id, legs, pieces, hat, crossed } };
}
