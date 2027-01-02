import { button, h } from './dom.js';
import { t } from './i18n.js';

/** At home: sleep until the morning, or go out again. */
export class HomePanel {
  constructor({ sleep, leave }) {
    this.title = h('h2', { text: t('home.title') });
    this.text = h('p');
    this.rest = button('', sleep, 'button primary');
    this.card = h('div', { class: 'card home-card' }, this.title, this.text, h('div', { class: 'button-row' }, this.rest, button(t('home.leave'), leave)));
    this.element = h('div', { class: 'overlay home' }, this.card);
    this.element.hidden = true;
  }

  /** In the evening one sleeps until the next day, on a break only for a moment. */
  show(evening) {
    this.card.hidden = false;
    this.text.textContent = t(evening ? 'home.evening' : 'home.day');
    this.rest.textContent = t(evening ? 'home.sleep' : 'home.nap');
  }

  sleep() {
    this.card.hidden = true;
  }
}
