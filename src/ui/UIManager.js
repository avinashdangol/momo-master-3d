import { INGREDIENTS } from '../data/recipes.js';
import { COOKING } from '../data/config.js';
import { Stage } from '../cooking/CookingSystem.js';
import { t } from './i18n.js';

/** Creates an element. Text is always set as text, never as HTML. */
function h(tag, { class: className, text, on = {}, ...attributes } = {}, ...children) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  for (const [name, listener] of Object.entries(on)) element.addEventListener(name, listener);
  element.append(...children);
  return element;
}
const button = (label, onClick, className = 'button') =>
  h('button', { type: 'button', class: className, text: label, on: { click: onClick } });

/** All HTML on top of the 3D scene. Shows state and reports clicks. Contains no game rules. */
export class UIManager {
  constructor(root, actions) {
    this.actions = actions;
    this.#buildHud();
    this.#buildMenu();
    this.#buildPause();
    this.#buildResult();
    this.label = h('div', { class: 'object-label', 'aria-hidden': 'true' });
    this.toast = h('div', { class: 'toast', role: 'status' });
    root.append(this.hud, this.label, this.toast, this.menu, this.pause, this.result);
    this.showScreen('menu');
  }

  // ---------- Building ----------

  #buildHud() {
    this.ticketList = h('ul', { class: 'ticket-list' });
    this.ticketName = h('strong', { class: 'ticket-name' });
    this.ticketNote = h('span', { class: 'ticket-note' });
    const ticket = h('section', { class: 'ticket', 'aria-label': t('order.title') },
      h('span', { class: 'ticket-title', text: t('order.title') }), this.ticketName, this.ticketList, this.ticketNote);

    this.money = h('output', { class: 'money', 'aria-label': t('hud.money_label') });
    const corner = h('div', { class: 'corner' }, this.money, button(t('hud.pause'), this.actions.pause, 'button small'));

    this.prompt = h('p', { class: 'prompt', 'aria-live': 'polite' });
    this.ingredientButtons = new Map(INGREDIENTS.map(({ id, key }) => {
      const element = h('button', { type: 'button', class: 'ingredient', on: { click: () => this.actions.ingredient(id) } },
        h('i', { class: `swatch swatch-${id}` }), h('span', { text: t(`ingredient.${id}`) }), h('kbd', { text: key }));
      return [id, element];
    }));
    this.ingredientRow = h('div', { class: 'ingredient-row' }, ...this.ingredientButtons.values());

    this.fill = h('div', { class: 'bar-fill' });
    this.mixBar = h('div', { class: 'bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100 }, this.fill);
    this.steamBar = this.#createSteamBar();

    this.primary = h('button', { type: 'button', class: 'button primary', on: {
      pointerdown: (event) => { if (event.button === 0) this.actions.primaryDown(); },
      // Screen readers send a click without a pointer press.
      click: (event) => { if (event.detail === 0) this.actions.primaryClick(); },
      contextmenu: (event) => event.preventDefault(),
    } });
    this.achar = button(t('action.achar'), this.actions.achar);
    const buttons = h('div', { class: 'button-row' }, this.achar, this.primary);
    const panel = h('section', { class: 'panel' }, this.prompt, this.ingredientRow, this.mixBar, this.steamBar, buttons);
    this.hud = h('div', { class: 'hud' }, ticket, corner, panel);
  }

  /** The zones come from the balancing config, so the bar always matches the rules. */
  #createSteamBar() {
    const { goodFrom, perfectFrom, perfectTo, goodTo, burntFrom } = COOKING.zones;
    const borders = [
      ['undercooked', 0, goodFrom], ['good', goodFrom, perfectFrom], ['perfect', perfectFrom, perfectTo],
      ['good', perfectTo, goodTo], ['overcooked', goodTo, burntFrom],
    ];
    const zones = borders.map(([quality, from, to]) => {
      const zone = h('div', { class: `zone zone-${quality}` });
      zone.style.width = `${((to - from) / burntFrom) * 100}%`;
      if (quality === 'perfect') zone.textContent = t('quality.perfect');
      return zone;
    });
    this.marker = h('div', { class: 'marker' });
    this.steamState = h('span', { class: 'steam-state' });
    this.steamTrack = h('div', { class: 'steam-track', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100 }, ...zones, this.marker);
    return h('div', { class: 'steam' }, this.steamTrack, this.steamState);
  }

  #buildMenu() {
    const howText = h('div', { class: 'how' },
      h('h2', { text: t('how.title') }),
      h('ol', {}, ...[1, 2, 3, 4].map((n) => h('li', { text: t(`how.${n}`) }))),
      h('p', { text: t('how.controls') }),
      button(t('how.close'), () => this.#toggleHow(false)));
    const start = h('div', { class: 'menu-main' },
      h('h1', { class: 'logo' }, h('span', { text: t('game.title') }), h('em', { text: t('game.title_suffix') })),
      h('p', { class: 'tagline', text: t('game.tagline') }),
      button(t('menu.start'), this.actions.start, 'button primary large'),
      button(t('menu.how'), () => this.#toggleHow(true)));
    this.menu = h('main', { class: 'overlay menu' }, h('div', { class: 'card menu-card' }, start, howText));
    this.howParts = { start, howText };
    howText.hidden = true;
  }

  #toggleHow(open) {
    this.howParts.start.hidden = open;
    this.howParts.howText.hidden = !open;
    (open ? this.howParts.howText : this.howParts.start).querySelector('button').focus();
  }

  #buildPause() {
    this.pause = h('div', { class: 'overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('pause.title') },
      h('div', { class: 'card' },
        h('h2', { text: t('pause.title') }),
        button(t('pause.resume'), this.actions.resume, 'button primary'),
        button(t('pause.restart'), this.actions.restart),
        button(t('result.menu'), this.actions.menu)));
  }

  #buildResult() {
    this.resultStars = h('div', { class: 'stars', role: 'img' });
    this.resultTitle = h('h2');
    this.resultRows = h('dl', { class: 'receipt' });
    this.result = h('div', { class: 'overlay', role: 'dialog', 'aria-modal': 'true' },
      h('div', { class: 'card' }, this.resultStars, this.resultTitle, this.resultRows,
        button(t('result.again'), this.actions.again, 'button primary'),
        h('div', { class: 'button-row' },
          button(t('result.restart'), this.actions.restart), button(t('result.menu'), this.actions.menu))));
  }

  // ---------- Showing state ----------

  /** name: 'menu', 'playing', 'paused' or 'result' */
  showScreen(name) {
    this.menu.hidden = name !== 'menu';
    this.pause.hidden = name !== 'paused';
    this.result.hidden = name !== 'result';
    this.hud.hidden = name === 'menu';
    this.hud.inert = name !== 'playing';
    this.setLabel(null);
    const open = { menu: this.menu, paused: this.pause, result: this.result }[name];
    if (open) open.querySelector('.primary').focus({ preventScroll: true });
    else document.activeElement?.blur();
  }

  showOrder(recipe) {
    this.ticketName.textContent = t(`recipe.${recipe.id}`);
    this.ticketNote.textContent = t('order.portion', { count: recipe.portionSize });
    this.ticketItems = new Map(Object.keys(recipe.ingredients).map((id) => [id, h('li', { text: t(`ingredient.${id}`) })]));
    this.ticketList.replaceChildren(...this.ticketItems.values());
    this.ingredientButtons.forEach((element) => { element.disabled = false; });
    this.toast.classList.remove('visible');
  }

  markIngredient(id) {
    this.ticketItems.get(id).classList.add('done');
    this.ingredientButtons.get(id).disabled = true;
  }

  showStage(cooking) {
    const { stage } = cooking;
    this.ingredientRow.hidden = stage !== Stage.INGREDIENTS;
    this.mixBar.hidden = stage !== Stage.MIXING;
    this.steamBar.hidden = stage !== Stage.STEAMING;
    this.primary.hidden = stage === Stage.INGREDIENTS || stage === Stage.SERVED;
    this.refreshPrompt(cooking);
  }

  refreshPrompt({ stage, folded, recipe, quality, acharAdded }) {
    if (stage === Stage.IDLE || stage === Stage.SERVED) {
      this.prompt.textContent = '';
      this.achar.hidden = true;
      return;
    }
    const key = stage === Stage.FINISHING && acharAdded ? 'finishing_done' : stage;
    this.prompt.textContent = t(`prompt.${key}`, {
      done: folded, total: recipe.portionSize, quality: quality ? t(`quality.${quality}`) : '',
    });
    this.primary.textContent = t(stage === Stage.FINISHING ? 'action.serve' : `action.${stage}`);
    this.achar.hidden = stage !== Stage.FINISHING || acharAdded;
  }

  /** Called every frame while cooking. */
  updateProgress(cooking) {
    if (cooking.stage === Stage.MIXING) {
      this.fill.style.width = `${cooking.mixProgress * 100}%`;
      this.mixBar.setAttribute('aria-valuenow', Math.round(cooking.mixProgress * 100));
    } else if (cooking.stage === Stage.STEAMING) {
      const quality = cooking.currentQuality;
      this.marker.style.left = `${cooking.steamProgress * 100}%`;
      const text = t(quality === 'undercooked' ? 'zone.undercooked' : `quality.${quality}`);
      if (this.steamState.textContent !== text) {
        this.steamState.textContent = text;
        this.steamState.dataset.quality = quality;
      }
      this.steamTrack.setAttribute('aria-valuenow', Math.round(cooking.steamProgress * 100));
      this.steamTrack.setAttribute('aria-valuetext', text);
    }
  }

  setMoney(money, change = 0) {
    this.money.textContent = t('hud.money', { amount: money.toLocaleString('en-IN') });
    this.money.classList.remove('bump');
    if (change > 0) {
      void this.money.offsetWidth; // Restarts the CSS animation.
      this.money.classList.add('bump');
    }
  }

  showResult({ stars, quality, food, acharPenalty, tip, total }) {
    const rupees = (amount) => t('hud.money', { amount });
    this.resultStars.setAttribute('aria-label', t('result.stars', { count: stars }));
    this.resultStars.replaceChildren(...[1, 2, 3].map((n) => h('span', { class: n <= stars ? 'star on' : 'star', text: n <= stars ? '★' : '☆' })));
    this.resultTitle.textContent = t(`result.title.${stars}`);
    const rows = [[t('result.steaming'), t(`quality.${quality}`)], [t('result.food'), rupees(food)]];
    if (acharPenalty > 0) rows.push([t('result.no_achar'), `- ${rupees(acharPenalty)}`]);
    rows.push([t('result.tip'), rupees(tip)], [t('result.total'), rupees(total)]);
    this.resultRows.replaceChildren(...rows.map(([name, value]) => h('div', {}, h('dt', { text: name }), h('dd', { text: value }))));
    this.showScreen('result');
  }

  showToast(text) {
    this.toast.textContent = text;
    this.toast.classList.add('visible');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast.classList.remove('visible'), 1800);
  }

  setLabel(text, x = 0, y = 0) {
    this.label.classList.toggle('visible', text !== null);
    if (text === null) return;
    this.label.textContent = text;
    this.label.style.transform = `translate(-50%, -100%) translate(${x}px, ${y}px)`;
  }
}
