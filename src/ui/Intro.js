import { h } from './dom.js';
import { t } from './i18n.js';

/** Words, bars and darkness over the camera shots when the game opens. Any press or key ends it. */
export class Intro {
  constructor(skip) {
    this.words = h('p', { class: 'intro-words' });
    this.title = h('div', { class: 'intro-title' }, h('strong', { lang: 'ne', text: t('intro.title') }), h('span', { text: t('intro.subtitle') }));
    this.dark = h('div', { class: 'intro-dark' });
    this.element = h('div', { class: 'intro', on: { pointerdown: skip } }, this.dark, h('i', { class: 'intro-bar' }), h('i', { class: 'intro-bar' }), this.words, this.title,
      h('button', { type: 'button', class: 'intro-skip', text: t('intro.skip'), on: { click: skip } }));
  }

  show({ words, title, dark }) {
    if (words !== this.shown) {
      this.shown = words;
      this.words.textContent = words ?? '';
      // Starts the fade again for the new words.
      this.words.replaceWith(this.words = this.words.cloneNode(true));
    }
    this.title.classList.toggle('visible', title);
    this.dark.style.opacity = dark;
  }

  /** Lets the start screen come in while the bars leave. */
  close() {
    this.element.classList.add('leaving');
    setTimeout(() => this.element.remove(), 700);
  }
}
