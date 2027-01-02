import { button, h, rupees } from './dom.js';
import { t } from './i18n.js';

/** Shown at closing time: what the day brought, and what comes next. */
export class SummaryPanel {
  constructor({ nextDay, shop, travel, goOut }) {
    this.title = h('h2');
    this.rows = h('dl', { class: 'receipt' });
    this.rank = h('p', { class: 'summary-rank' });
    this.news = h('p', { class: 'summary-news' });
    this.next = button('', nextDay, 'button primary');
    this.goTo = travel;
    this.travel = h('div', { class: 'summary-travel' });
    this.goOut = button(t('summary.go_out'), goOut, 'button go-out');
    this.element = h('div', { class: 'overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('summary.earned') },
      h('div', { class: 'card summary-card' }, h('div', { class: 'summary-facts' }, this.title, this.rank, this.rows, this.news), h('div', { class: 'summary-actions' }, this.next, this.goOut, button(t('hud.shop'), shop), this.travel)));
    this.element.hidden = true;
  }

  show({ day, earned, plates, lost, wages, otherStall, goals, best }, { money, city, otherCities, tomorrow, rankText, canGoOut }) {
    this.title.textContent = t('summary.title', { day });
    const rows = [['earned', rupees(earned)], ['plates', plates], ['lost', lost]];
    if (goals) rows.push(['goals', t('summary.goals_value', { done: goals.done, total: goals.list.length, amount: goals.earned })]);
    if (best > 1) rows.push(['best', best]);
    if (otherStall) rows.push(['other', rupees(otherStall)]);
    if (wages) rows.push(['wages', `- ${rupees(wages)}`]);
    rows.push(['money', rupees(money)]);
    this.rows.replaceChildren(...rows.map(([name, value]) => h('div', {}, h('dt', { text: t(`summary.${name}`) }), h('dd', { text: String(value) }))));
    this.news.hidden = !tomorrow;
    if (tomorrow) this.news.textContent = t(`summary.tomorrow.${tomorrow}`);
    this.rank.textContent = rankText;
    this.next.textContent = `${t('summary.next', { day: day + 1 })}, ${t(`city.${city}`)}`;
    this.goOut.hidden = !canGoOut;
    this.travel.hidden = !otherCities.length;
    this.travel.replaceChildren(...otherCities.map((id) => button(t(otherCities.length > 1 ? `city.${id}` : `summary.travel.${id}`), () => this.goTo(id))));
    if (otherCities.length > 1) this.travel.prepend(h('span', { text: t('summary.travel') }));
  }
}
