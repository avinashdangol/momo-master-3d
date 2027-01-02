import { DRESSES, DRESS_IDS } from '../data/dresses.js';
import { WEARABLES } from '../data/market.js';
import { OWNER_NAMES } from '../data/owner.js';
import { button, h } from './dom.js';
import { t } from './i18n.js';

const css = (colour) => `#${colour.toString(16).padStart(6, '0')}`;
/** Three colours of a dress, as a small preview. */
const colours = (id) => {
  const { woman } = DRESSES.find((dress) => dress.id === id) ?? { woman: { shirt: 0xa83222, pieces: [[null, 0xf0e6d0], [null, 0x2f3440]] } };
  return [woman.shirt, woman.pieces[0][1], woman.pieces[1][1]].map(css);
};

/** Who the player is, and what they wear. */
export class WardrobePanel {
  constructor({ choose, spin, close }) {
    this.name = h('strong', { class: 'wardrobe-name', role: 'status' });
    const step = (by) => choose({ who: OWNER_NAMES[(OWNER_NAMES.indexOf(this.choice.who) + by + OWNER_NAMES.length) % OWNER_NAMES.length] });
    const arrow = (text, name, by) => h('button', { type: 'button', class: 'button small', 'aria-label': t(name), text, on: { click: () => step(by) } });
    this.dresses = DRESS_IDS.map((id) => ({ id, element: h('button', { type: 'button', class: 'dress', 'aria-pressed': 'false', on: { click: () => choose({ dress: id }) } },
      h('span', { class: 'dress-colours', 'aria-hidden': 'true' }, ...colours(id).map((colour) => { const dot = h('i'); dot.style.background = colour; return dot; })), h('span', { text: t(`dress.${id}`) })) }));
    this.extras = [null, ...WEARABLES].map((id) => ({ id, element: h('button', { type: 'button', class: 'dress', 'aria-pressed': 'false', text: id ? t(`goods.${id}`) : t('wardrobe.nothing'), on: { click: () => choose({ extra: id }) } }) }));
    this.extraRow = h('div', { class: 'dresses extras', role: 'group', 'aria-label': t('wardrobe.extra') }, ...this.extras.map(({ element }) => element));
    this.done = button(t('wardrobe.done'), close, 'button primary');
    this.card = h('div', { class: 'card wardrobe-card' }, h('h2', { text: t('wardrobe.title') }),
      h('div', { class: 'wardrobe-who' }, arrow('◀', 'wardrobe.previous', -1), this.name, arrow('▶', 'wardrobe.next', 1)),
      h('div', { class: 'dresses', role: 'group', 'aria-label': t('wardrobe.dress') }, ...this.dresses.map(({ element }) => element)),
      this.extraRow, h('p', { class: 'setting-note', text: t('wardrobe.note') }), this.done);
    this.element = h('div', { class: 'overlay wardrobe', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('wardrobe.title') }, this.card);
    this.element.hidden = true;
    this.element.addEventListener('pointermove', (event) => { if (event.buttons && !event.target.closest('.card')) spin(event.movementX); });
  }

  /** `owned` is what was bought at the market. */
  show(choice, owned) {
    this.choice = choice;
    this.name.textContent = choice.who;
    this.dresses.forEach(({ id, element }) => element.setAttribute('aria-pressed', String(id === choice.dress)));
    this.extras.forEach(({ id, element }) => { element.hidden = id !== null && !owned.has(id); element.setAttribute('aria-pressed', String(id === choice.extra)); });
    this.extraRow.hidden = !WEARABLES.some((id) => owned.has(id));
  }

  /** How many pixels are covered: from the right, or from below on an upright screen. Measured once in a while. */
  covered() {
    const now = performance.now();
    if (!this.measured || now - this.measured.at > 400) {
      const { left, top } = this.card.getBoundingClientRect();
      this.measured = { at: now, size: window.innerHeight > window.innerWidth ? window.innerHeight - top : window.innerWidth - left };
    }
    return this.measured.size;
  }
}
