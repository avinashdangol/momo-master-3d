/**
 * Talking with customers. Which tone each type likes best is `likes` in customers.js, and the
 * words are in locales/en.json. A reply never does harm: the right tone just helps more.
 */
export const REPLIES = {
  tones: [{ id: 'friendly', key: 'q' }, { id: 'quick', key: 'w' }, { id: 'joke', key: 'e' }],
  /** Share of patience a reply gives back. */
  patience: { liked: 0.2, other: 0.06 },
  /** Extra tip for a tone the customer likes. Only a plate that earns a tip gets it. */
  tip: 10,
  /** Below this share of patience the customer speaks up once. */
  restlessBelow: 0.45,
  /** How long the answers stay on screen, in game seconds. */
  seconds: 10,
};
