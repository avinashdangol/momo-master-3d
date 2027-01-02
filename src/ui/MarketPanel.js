import { button, h, rupees } from './dom.js';
import { t } from './i18n.js';

/** A talk with a shopkeeper: ask for the price of something, ask for less, buy it or leave it. */
export class MarketPanel {
  constructor({ ask, haggle, buy, leave, words }) {
    this.words = words;
    this.askFor = ask;
    this.name = h('strong');
    this.money = h('span', { class: 'market-money' });
    this.says = h('p', { class: 'market-says', role: 'status' });
    this.goods = h('div', { class: 'market-goods' });
    this.buy = button('', buy, 'button primary');
    this.haggle = button(t('market.haggle.button'), haggle);
    this.leave = button(t('market.leave.button'), leave);
    this.element = h('div', { class: 'overlay market', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('market.title') },
      h('div', { class: 'card' }, h('div', { class: 'market-head' }, this.name, this.money), this.says, this.goods, h('div', { class: 'button-row' }, this.buy, this.haggle, this.leave)));
    this.element.hidden = true;
  }

  get open() {
    return !this.element.hidden;
  }

  close() {
    this.element.hidden = true;
  }

  /** `said` comes from lines.js. */
  show({ keeper, goods, asked, price, haggled, owned, money, said }) {
    const first = this.element.hidden;
    this.element.hidden = false;
    this.name.textContent = keeper;
    this.money.textContent = t('hud.money', { amount: money.toLocaleString('en-IN') });
    this.says.replaceChildren(...this.words(said));
    this.goods.replaceChildren(...goods.map(({ id }, i) => h('button', { type: 'button', class: `good good-${id}`, 'aria-pressed': String(asked?.id === id), on: { click: () => this.askFor(id) } },
      h('strong', { text: t(`goods.${id}`) }), h('span', { text: owned.has(id) ? t('market.owned.short') : t('market.ask.button') }), h('kbd', { text: i + 1 }))));
    this.buy.hidden = this.haggle.hidden = !asked;
    this.haggle.hidden ||= haggled;
    if (asked) this.buy.textContent = t('market.buy.button', { price: rupees(price) });
    if (first) this.goods.firstChild.focus({ preventScroll: true });
    else if (asked) this.buy.focus({ preventScroll: true });
  }
}
