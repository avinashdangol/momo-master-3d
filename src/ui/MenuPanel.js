import { button, h, rupees } from './dom.js';
import { t } from './i18n.js';

/** The menu of the stall, large and easy to read: every dish, with the ones still to be unlocked marked. */
export class MenuPanel {
  constructor({ close, shop }) {
    this.lists = h('div', { class: 'menu-lists' });
    this.element = h('div', { class: 'overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('board.title') },
      h('div', { class: 'card board-card' },
        h('h2', {}, h('span', { lang: 'ne', text: 'मेनु' }), ` ${t('board.title')}`),
        h('div', { class: 'shop-scroll' }, this.lists),
        h('div', { class: 'button-row' }, button(t('board.close'), close, 'button primary'), button(t('hud.shop'), shop))));
    this.element.hidden = true;
  }

  /** Each entry: name, price, whether it is sold now, and what it costs to unlock. */
  show({ dishes, extras }) {
    const list = (title, entries) => h('section', { class: 'board-group' }, h('h3', { text: title }),
      h('ul', {}, ...entries.map(({ name, price, open, unlock, main }) => h('li', { class: open ? '' : 'locked' },
        h('span', { class: 'board-name' }, name, ...(main ? [h('em', { text: t('board.main') })] : []),
          ...(open ? [] : [h('small', { text: t('board.unlock', { amount: unlock.toLocaleString('en-IN') }) })])),
        h('b', { text: rupees(price) })))));
    this.lists.replaceChildren(list(t('board.momo'), dishes), list(t('board.extras'), extras));
  }
}
