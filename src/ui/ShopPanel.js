import { SHOP } from '../data/shop.js';
import { button, h, rupees } from './dom.js';
import { t } from './i18n.js';

const GROUPS = ['upgrades', 'menu', 'extras', 'helpers', 'cities'];

/** The shop screen. Shows what can be bought, and reports what the player picks. */
export class ShopPanel {
  constructor({ buy, close }) {
    this.money = h('p', { class: 'shop-money' });
    this.rows = new Map(SHOP.map((item) => [item.id, this.#createRow(item, buy)]));
    const groups = GROUPS.map((group) => h('section', { class: 'shop-group' },
      h('h3', { text: t(`shop.group.${group}`) }),
      ...SHOP.filter((item) => item.group === group).map(({ id }) => this.rows.get(id).row)));
    this.closeButton = button(t('shop.close'), close, 'button primary');
    this.element = h('div', { class: 'overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('shop.title') },
      h('div', { class: 'card shop-card' },
        h('header', { class: 'shop-head' }, h('h2', { text: t('shop.title') }), this.money),
        h('div', { class: 'shop-scroll' }, h('div', { class: 'shop-list' }, ...groups)), this.closeButton));
    this.element.hidden = true;
  }

  #createRow({ id, prices }, buy) {
    const effect = h('span', { class: 'shop-effect' });
    const dots = prices.length > 1 ? prices.map(() => h('i')) : [];
    const price = button('', () => buy(id), 'button small shop-price');
    const row = h('div', { class: 'shop-row' },
      h('div', { class: 'shop-text' },
        h('strong', {}, t(`shop.${id}`), h('span', { class: 'shop-dots', 'aria-hidden': 'true' }, ...dots)), effect),
      price);
    return { row, effect, dots, price };
  }

  show(business, money, closeText) {
    this.money.textContent = t('shop.money', { amount: money.toLocaleString('en-IN') });
    this.closeButton.textContent = closeText;
    for (const { id, prices } of SHOP) {
      const { effect, dots, price } = this.rows.get(id);
      const level = business.level(id), cost = business.price(id);
      effect.textContent = t(`shop.${id}.${Math.min(level + 1, prices.length)}`);
      dots.forEach((dot, i) => dot.classList.toggle('on', i < level));
      price.textContent = cost === null ? t('shop.done') : rupees(cost);
      price.disabled = cost === null || cost > money;
      price.classList.toggle('done', cost === null);
      if (cost === null) price.removeAttribute('aria-label');
      else price.setAttribute('aria-label', t('shop.buy', { name: t(`shop.${id}`), amount: cost }));
    }
  }
}
