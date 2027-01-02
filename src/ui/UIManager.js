import { canFillScreen, isFramed, sideColumn } from '../core/device.js';
import { EXTRAS, INGREDIENTS, SAUCES } from '../data/recipes.js';
import { COOKING } from '../data/config.js';
import { CustomerState } from '../customers/CustomerSystem.js';
import { Stage } from '../cooking/CookingSystem.js';
import { REPLIES } from '../data/replies.js';
import { CITIES } from '../data/shop.js';
import { button, h, rupees } from './dom.js';
import { t } from './i18n.js';
import { createPicture } from './placePictures.js';
import { Intro } from './Intro.js';
import { MenuPanel } from './MenuPanel.js';
import { ShopPanel } from './ShopPanel.js';
import { SummaryPanel } from './SummaryPanel.js';
import { MarketPanel } from './MarketPanel.js';
import { WalkPanel } from './WalkPanel.js';
import { HomePanel } from './HomePanel.js';
import { MapPanel } from './MapPanel.js';
import { WardrobePanel } from './WardrobePanel.js';

/** A word on large screens, a picture on phones. */
const iconButton = (name, action) => h('button', { type: 'button', class: `button small icon-button icon-${name}`, 'aria-label': t(`hud.${name}`), on: { click: action } },
  h('span', { class: 'word', text: t(`hud.${name}`) }));

/** Milliseconds between two measurements of the speech bubble and the answers. */
const MEASURE_EVERY = 250;

/** All HTML on top of the 3D scene. Shows state and reports clicks. Contains no game rules. */
export class UIManager {
  constructor(root, actions) {
    this.actions = actions;
    this.#buildHud();
    this.#buildMenu();
    this.#buildPause();
    this.#buildReceipt();
    this.#buildSettings();
    this.#buildConfirm();
    this.shop = new ShopPanel({ buy: actions.buy, close: actions.closeShop });
    this.board = new MenuPanel({ close: actions.closeBoard, shop: actions.openShop });
    this.summary = new SummaryPanel({ nextDay: actions.nextDay, shop: actions.openShop, travel: actions.travel, goOut: actions.goOut });
    this.walk = new WalkPanel({ back: actions.backToWork, pause: actions.pause, look: actions.look, act: actions.act, ride: actions.ride, guide: actions.openMap });
    this.market = new MarketPanel({ ask: actions.askPrice, haggle: actions.haggle, buy: actions.buyGood, leave: actions.leaveShop, words: (said) => this.#words(said) });
    this.walk.element.append(this.market.element);
    this.map = new MapPanel({ go: actions.go, settle: actions.settle, close: actions.closeMap });
    this.home = new HomePanel({ sleep: actions.sleep, leave: actions.leaveRoom });
    this.wardrobe = new WardrobePanel({ choose: actions.dress, spin: actions.spin, close: actions.closeWardrobe });
    this.speech = h('div', { class: 'speech', role: 'status' });
    this.label = h('div', { class: 'object-label', 'aria-hidden': 'true' });
    this.toast = h('div', { class: 'toast', role: 'status' });
    this.pops = h('div', { class: 'pops', 'aria-hidden': 'true' });
    this.loading = h('div', { class: 'warming-up', role: 'status' });
    root.append(this.loading, this.speech, this.hud, this.label, this.pops, this.walk.element, this.map.element, this.home.element, this.toast, this.menu, this.pause, this.summary.element, this.wardrobe.element, this.shop.element, this.board.element, this.settings, this.confirm);
    this.showScreen('menu');
  }

  // ---------- Building ----------

  #buildHud() {
    this.ticketList = h('ul', { class: 'ticket-list' });
    this.ticketName = h('strong', { class: 'ticket-name' });
    this.ticketNote = h('span', { class: 'ticket-note' });
    const ticket = h('section', { class: 'ticket', 'aria-label': t('order.title') },
      (this.ticketTitle = h('span', { class: 'ticket-title' })), this.ticketName, this.ticketList, this.ticketNote, (this.ticketSauce = h('span', { class: 'ticket-sauce' })), (this.ticketExtra = h('span', { class: 'ticket-extra' })), this.#createPatience());
    this.ticket = ticket;

    this.money = h('output', { class: 'money', 'aria-label': t('hud.money_label') });
    this.clock = h('span', { class: 'clock' });
    this.event = h('span', { class: 'event', role: 'status' });
    const corner = h('div', { class: 'corner' }, this.money, iconButton('pause', this.actions.pause),
      h('div', { class: 'today' }, this.clock, this.event), iconButton('shop', this.actions.openShop), this.#createGoals(), iconButton('menu', this.actions.openBoard));

    this.prompt = h('p', { class: 'prompt', 'aria-live': 'polite' });
    this.ingredientButtons = new Map(INGREDIENTS.map(({ id, key }) => {
      const element = h('button', { type: 'button', class: 'ingredient', on: { click: () => this.actions.ingredient(id) } },
        h('i', { class: `swatch swatch-${id}` }), h('span', { text: t(`ingredient.${id}`) }), h('kbd', { text: key }));
      return [id, element];
    }));
    this.ingredientRow = h('div', { class: 'ingredient-row' }, ...this.ingredientButtons.values());

    const { from, to } = COOKING.fold;
    this.foldMarker = h('div', { class: 'fold-runner' }, h('i'));
    const green = h('div', { class: 'fold-green' });
    green.style.left = `${from * 100}%`;
    green.style.width = `${(to - from) * 100}%`;
    this.foldBar = h('div', { class: 'fold-track', 'aria-hidden': 'true' }, green, this.foldMarker);
    this.fill = h('div', { class: 'bar-fill' });
    this.mixBar = h('div', { class: 'bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100 }, this.fill);
    this.steamBar = this.#createSteamBar();

    this.primary = h('button', { type: 'button', class: 'button primary', on: {
      pointerdown: (event) => { if (event.button === 0) this.actions.primaryDown(); },
      // Screen readers send a click without a pointer press.
      click: (event) => { if (event.detail === 0) this.actions.primaryClick(); },
      contextmenu: (event) => event.preventDefault(),
    } });
    this.achar = button(t('action.achar'), () => this.actions.achar());
    this.sauceButtons = new Map(SAUCES.map(({ id }, i) => {
      const element = h('button', { type: 'button', class: 'ingredient', on: { click: () => this.actions.achar(id) } },
        h('i', { class: `swatch swatch-${id}` }), h('span', { text: t(`sauce.${id}`) }), h('kbd', { text: i + 1 }));
      return [id, element];
    }));
    this.sauceRow = h('div', { class: 'ingredient-row sauce-row' }, ...this.sauceButtons.values());
    this.extraButtons = new Map(EXTRAS.map(({ id }, i) => {
      const element = h('button', { type: 'button', class: 'ingredient', on: { click: () => this.actions.extra(id) } },
        h('i', { class: `swatch swatch-${id}` }), h('span', { text: t(`extra.${id}`) }), h('kbd', { text: i + 1 }));
      return [id, element];
    }));
    this.extraRow = h('div', { class: 'ingredient-row extra-row', role: 'group', 'aria-label': t('prompt.extra') }, ...this.extraButtons.values());
    this.replyButtons = REPLIES.tones.map(({ id, key }) => {
      const words = h('span');
      return { id, words, element: h('button', { type: 'button', class: 'reply', on: { click: () => this.actions.reply(id) } }, h('kbd', { text: key.toUpperCase() }), words) };
    });
    this.replies = h('div', { class: 'replies', role: 'group', 'aria-label': t('reply.label') }, ...this.replyButtons.map(({ element }) => element));
    this.replies.hidden = true;
    const buttons = h('div', { class: 'button-row' }, this.achar, this.primary);
    const panel = h('section', { class: 'panel' }, this.replies, this.prompt, this.ingredientRow, this.sauceRow, this.extraRow, this.mixBar, this.foldBar, this.steamBar, buttons);
    this.receipt = h('section', { class: 'receipt-card', role: 'status' });
    this.breakButton = button(t('hud.break'), this.actions.walk, 'button small break-button');
    this.hud = h('div', { class: 'hud' }, ticket, corner, this.breakButton, this.goalCard, this.receipt, panel);
  }

  #createGoals() {
    this.goalCount = h('span', { class: 'goal-count' });
    this.goalButton = h('button', { type: 'button', class: 'button small goals', 'aria-expanded': 'false', on: { click: () => this.showGoalCard(this.goalCard.hidden) } },
      h('span', { class: 'word', text: t('hud.goals') }), this.goalCount);
    this.goalRows = h('ul', { class: 'goal-list' });
    this.goalNote = h('p', { class: 'goal-note' });
    this.goalCard = h('section', { class: 'goal-card', 'aria-label': t('goals.title') }, h('strong', { text: t('goals.title') }), this.goalRows, this.goalNote);
    this.goalCard.hidden = true;
    return this.goalButton;
  }

  #createPatience() {
    this.patienceFill = h('div', { class: 'patience-fill' });
    this.patienceText = h('span', { class: 'patience-text' });
    return h('div', { class: 'patience' }, h('div', { class: 'patience-bar' }, this.patienceFill), this.patienceText);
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
    const { temperatures } = COOKING;
    const scale = [[0, 'start'], ...Object.entries(COOKING.zones).map(([name, at]) => [at / burntFrom, name])].map(([at, name]) => {
      const tick = h('span', { text: t('steam.degrees', { value: temperatures[name] }) });
      tick.style.left = `${at * 100}%`;
      return tick;
    });
    this.marker = h('div', { class: 'marker' });
    this.temperature = h('strong', { class: 'temperature' });
    this.steamState = h('span', { class: 'steam-state' });
    this.steamTrack = h('div', { class: 'steam-track', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100 }, ...zones, this.marker);
    return h('div', { class: 'steam' },
      h('div', { class: 'steam-reading' }, this.temperature, this.steamState),
      this.steamTrack, h('div', { class: 'steam-scale', 'aria-hidden': 'true' }, ...scale));
  }

  #buildMenu() {
    const howText = h('div', { class: 'how' },
      h('h2', { text: t('how.title') }),
      h('ol', {}, ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => h('li', { text: t(`how.${n}`) }))),
      h('p', { text: t('how.controls') }),
      button(t('how.close'), () => this.#toggleHow(false)));
    this.landscapeButton = button('', this.actions.landscape);
    this.landscapeButton.hidden = !isFramed;
    const start = h('div', { class: 'menu-main' },
      h('h1', { class: 'logo' }, h('span', { text: t('game.title') }), h('em', { text: t('game.title_suffix') })),
      h('p', { class: 'tagline', text: t('game.tagline') }),
      this.#createPlaces(),
      (this.continueButton = button('', this.actions.continueGame, 'button primary large')),
      (this.savedNote = h('p', { class: 'saved-note' })),
      (this.newButton = button(t('menu.start'), this.actions.start, 'button primary large')),
      h('div', { class: 'button-row' }, button(t('wardrobe.open'), this.actions.openWardrobe),
        button(t('menu.how'), () => this.#toggleHow(true)), button(t('settings.title'), () => this.openSettings()), this.landscapeButton));
    this.menu = h('main', { class: 'overlay menu' }, h('div', { class: 'card menu-card' }, start, howText));
    this.howParts = { start, howText };
    howText.hidden = true;
  }

  /** Every stall one can open. Those in other cities appear when they have been bought. */
  #createPlaces() {
    this.placeButtons = ['street', 'basantapur', ...Object.keys(CITIES).filter((city) => city !== 'kathmandu')].map((id) => ({ id, element: h('button', { type: 'button', class: `place place-${id}`, 'aria-pressed': 'false', on: { click: () => this.actions.place(id) } },
      createPicture(id), h('strong', { text: t(`place.${id}`) })) }));
    this.placeNote = h('p', { class: 'place-note', 'aria-live': 'polite' });
    this.mapCredit = h('a', { class: 'map-credit', href: 'https://www.openstreetmap.org/copyright', target: '_blank', rel: 'noopener', text: t('place.credit') });
    return h('div', { class: 'places', role: 'group', 'aria-label': t('place.title') }, ...this.placeButtons.map(({ element }) => element), this.placeNote, this.mapCredit);
  }

  /** `cities` are those with a stall of one's own. */
  showPlace(place, cities) {
    this.placeButtons.forEach(({ id, element }) => {
      element.setAttribute('aria-pressed', String(id === place));
      element.hidden = id in CITIES && !cities.includes(id);
    });
    this.placeNote.textContent = t(`place.${place}.text`);
    this.breakButton.hidden = this.mapCredit.hidden = !['basantapur', 'pokhara', 'chitwan', 'namche'].includes(place);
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
        button(t('wardrobe.open'), this.actions.openWardrobe),
        button(t('settings.title'), () => this.openSettings()),
        button(t('pause.restart'), this.actions.start),
        button(t('pause.menu'), this.actions.menu)));
  }

  #buildReceipt() {
    this.resultStars = h('div', { class: 'stars', role: 'img' });
    this.resultTitle = h('strong', { class: 'receipt-title' });
    this.resultRows = h('dl', { class: 'receipt' });
    this.receipt.append(this.resultStars, this.resultTitle, this.resultRows);
  }

  #buildSettings() {
    const slider = (name) => {
      const input = h('input', { type: 'range', min: 0, max: 100, step: 5, id: `setting-${name}` });
      input.addEventListener('input', () => this.actions.settings({ [name]: input.valueAsNumber / 100 }));
      return [input, h('div', { class: 'setting' }, h('label', { for: input.id, text: t(`settings.${name}`) }), input)];
    };
    const [street, streetRow] = slider('street');
    const [effects, effectsRow] = slider('effects');
    const toggle = (name) => {
      const input = h('input', { type: 'checkbox', id: `setting-${name}` });
      input.addEventListener('change', () => this.actions.settings({ [name]: input.checked }));
      return [input, h('div', { class: 'setting' }, h('label', { for: input.id, text: t(`settings.${name}`) }), input)];
    };
    const [muted, mutedRow] = toggle('muted');
    const [meaning, meaningRow] = toggle('meaning');
    const [landscape, landscapeRow] = toggle('landscape');
    landscapeRow.hidden = !isFramed;
    const [vibration, vibrationRow] = toggle('vibration');
    vibrationRow.hidden = !navigator.vibrate || !window.matchMedia('(pointer: coarse)').matches;
    const [fog, fogRow] = toggle('fog');
    const [reflections, reflectionsRow] = toggle('reflections');
    this.settingInputs = { street, effects, muted, meaning, landscape, vibration, fog, reflections };
    this.fullScreen = button(t('settings.fullscreen'), this.actions.fullScreen);
    this.fullScreen.hidden = !canFillScreen();
    this.settings = this.#dialog(t('settings.title'), landscapeRow, streetRow, effectsRow, meaningRow, mutedRow, vibrationRow, fogRow, reflectionsRow, h('p', { class: 'setting-note', text: t('settings.slow') }), this.fullScreen,
      button(t('settings.done'), () => this.closeDialog(), 'button primary'));
  }

  #buildConfirm() {
    this.confirm = this.#dialog(t('confirm.title'), h('p', { text: t('confirm.text') }),
      button(t('confirm.no'), () => this.closeDialog(), 'button primary'),
      button(t('confirm.yes'), this.actions.confirmNew));
  }

  #dialog(title, ...content) {
    const dialog = h('div', { class: 'overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
      h('div', { class: 'card' }, h('h2', { text: title }), ...content));
    dialog.hidden = true;
    return dialog;
  }

  openSettings() {
    this.#openDialog(this.settings);
  }

  askNewGame() {
    this.#openDialog(this.confirm);
  }

  #openDialog(dialog) {
    this.returnFocus = document.activeElement;
    this.menu.inert = this.pause.inert = true;
    dialog.hidden = false;
    dialog.querySelector('.primary').focus({ preventScroll: true });
  }

  /** Returns true if a dialog was open. */
  closeDialog() {
    const open = [this.settings, this.confirm].find((dialog) => !dialog.hidden);
    this.menu.inert = this.pause.inert = false;
    if (!open) return false;
    open.hidden = true;
    this.returnFocus?.focus();
    return true;
  }

  // ---------- Showing state ----------

  /** name: 'menu', 'playing', 'walking', 'paused', 'shop', 'board' or 'summary' */
  showScreen(name) {
    this.menu.hidden = name !== 'menu';
    this.pause.hidden = name !== 'paused';
    this.shop.element.hidden = name !== 'shop';
    this.board.element.hidden = name !== 'board';
    this.summary.element.hidden = name !== 'summary';
    this.wardrobe.element.hidden = name !== 'wardrobe';
    this.home.element.hidden = name !== 'home';
    this.closeDialog();
    this.walk.element.hidden = name !== 'walking';
    this.speech.hidden = this.hud.hidden = ['menu', 'walking', 'wardrobe', 'home'].includes(name);
    this.hud.inert = name !== 'playing';
    this.setLabel(null);
    const open = { menu: this.menu, paused: this.pause, shop: this.shop.element, board: this.board.element, summary: this.summary.element, wardrobe: this.wardrobe.element, home: this.home.element }[name];
    if (open) open.querySelector('.primary:not([hidden])').focus({ preventScroll: true });
    else document.activeElement?.blur();
  }

  /** Offers Continue only when there is something to continue. */
  showSave(progress) {
    this.continueButton.hidden = this.savedNote.hidden = !progress;
    this.newButton.textContent = t(progress ? 'menu.new' : 'menu.start');
    this.newButton.className = progress ? 'button' : 'button primary large';
    if (!progress) return;
    this.continueButton.textContent = t('menu.continue');
    this.savedNote.textContent = t('menu.saved', { day: progress.day, amount: progress.money.toLocaleString('en-IN'), plates: progress.platesServed });
  }

  hideOrder() {
    this.ticket.hidden = true;
  }

  showOrder(recipe, customer) {
    this.ticket.hidden = false;
    this.ticketTitle.textContent = t('order.title', { name: customer.name });
    this.ticketName.textContent = t(`recipe.${recipe.id}`);
    this.ticketNote.textContent = t('order.portion', { count: recipe.portionSize });
    this.ticketSauce.replaceChildren(h('i', { class: `swatch swatch-${customer.sauce}` }), t(`sauce.${customer.sauce}`));
    this.ticketExtra.hidden = !customer.extra;
    this.ticketExtra.classList.remove('done');
    if (customer.extra) this.ticketExtra.replaceChildren(h('i', { class: `swatch swatch-${customer.extra}` }), t(`extra.${customer.extra}`));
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
    this.sauceRow.hidden = true;
    this.ingredientRow.hidden = stage !== Stage.INGREDIENTS;
    this.mixBar.hidden = stage !== Stage.MIXING;
    this.foldBar.hidden = stage !== Stage.FOLDING;
    this.steamBar.hidden = stage !== Stage.STEAMING;
    this.primary.hidden = [Stage.IDLE, Stage.INGREDIENTS, Stage.SERVED].includes(stage);
    this.refreshPrompt(cooking);
  }

  refreshPrompt({ stage, folded, recipe, quality, acharAdded, canAddExtra }) {
    // Drinks and sides wait until the sauce is chosen, so the number keys mean one thing at a time.
    this.extraRow.hidden = !canAddExtra || (stage === Stage.FINISHING && !acharAdded);
    if (stage === Stage.IDLE || stage === Stage.SERVED) {
      this.prompt.textContent = this.waitingText ?? '';
      this.achar.hidden = this.sauceRow.hidden = true;
      return;
    }
    const many = this.sauces.length > 1;
    const fry = recipe.method === 'fry' && (stage === Stage.LOADING || stage === Stage.STEAMING) ? '_fry' : '';
    const key = stage !== Stage.FINISHING ? stage + fry : acharAdded ? (canAddExtra ? 'extra' : 'finishing_done') : many ? 'finishing_many' : stage;
    this.prompt.textContent = t(`prompt.${key}`, {
      done: folded, total: recipe.portionSize, quality: quality ? t(`quality.${quality}`) : '',
    });
    this.primary.textContent = t(stage === Stage.FINISHING ? 'action.serve' : `action.${stage}${stage === Stage.LOADING ? fry : ''}`);
    const choosing = stage === Stage.FINISHING && !acharAdded;
    this.achar.hidden = !choosing || many;
    this.sauceRow.hidden = !choosing || !many;
  }

  /** Called every frame while cooking. */
  updateProgress(cooking) {
    if (cooking.stage === Stage.FOLDING) {
      this.foldMarker.style.transform = `translateX(${cooking.foldPosition * 100}%)`;
    } else if (cooking.stage === Stage.MIXING) {
      this.fill.style.width = `${cooking.mixProgress * 100}%`;
      this.mixBar.setAttribute('aria-valuenow', Math.round(cooking.mixProgress * 100));
    } else if (cooking.stage === Stage.STEAMING) {
      const quality = cooking.currentQuality;
      this.marker.style.left = `${cooking.steamProgress * 100}%`;
      const degrees = Math.floor(cooking.temperature);
      if (degrees !== this.degrees) this.temperature.textContent = t('steam.degrees', { value: this.degrees = degrees });
      const text = t(quality === 'undercooked' ? 'zone.undercooked' : `quality.${quality}`);
      if (this.steamState.textContent !== text) {
        this.steamState.textContent = text;
        this.steamState.dataset.quality = quality;
      }
      const now = Math.round(cooking.steamProgress * 100);
      if (now === this.steamNow) return;
      this.steamNow = now;
      this.steamTrack.setAttribute('aria-valuenow', now);
      this.steamTrack.setAttribute('aria-valuetext', `${this.temperature.textContent}, ${text}`);
    }
  }

  /** A note while the 3D picture is not ready yet. */
  /** The start screen waits behind the intro. */
  openIntro(skip) {
    this.intro = new Intro(skip);
    this.menu.classList.add('waiting');
    this.menu.inert = true;
    this.menu.after(this.intro.element);
  }

  closeIntro() {
    this.intro.close();
    this.intro = null;
    this.menu.inert = false;
    this.menu.classList.replace('waiting', 'arriving');
    this.menu.querySelector('.primary:not([hidden])').focus({ preventScroll: true });
  }

  setLoading(loading) {
    this.loading.textContent = loading ? t('loading') : '';
  }

  /** The sauces the stall has. With only one there is nothing to choose. */
  setSauces(sauces) {
    this.sauces = sauces;
    this.sauceButtons.forEach((element, id) => { element.hidden = !sauces.includes(id); });
    this.sauceRow.style.setProperty('--columns', sauces.length);
  }

  /** The drinks and sides on the menu. */
  setExtras(extras) {
    this.extraButtons.forEach((element, id) => { element.hidden = !extras.includes(id); });
    this.extraRow.style.setProperty('--columns', extras.length);
    this.extraRow.style.setProperty('--phone-columns', Math.min(3, extras.length));
  }

  markExtra() {
    this.ticketExtra.classList.add('done');
  }

  /** Three answers to what the customer said, or nothing. */
  /** Nepali words, with their meaning in small letters below. */
  #words({ text, meaning }) {
    return [h('span', { text, lang: meaning ? 'ne-Latn' : 'en' }), ...(meaning && this.meaning ? [h('small', { text: meaning, lang: 'en' })] : [])];
  }

  showReplies(texts) {
    this.replies.hidden = !texts;
    if (texts) this.replyButtons.forEach(({ id, words }) => { words.replaceChildren(...this.#words(texts[id])); });
  }

  showClock(day, time, event) {
    const text = t('hud.day', { day, time });
    if (this.clock.textContent !== text) this.clock.textContent = text;
    const news = event ? t(`event.${event}`) : '';
    if (this.event.textContent === news) return;
    this.event.textContent = news;
    this.event.dataset.event = event ?? '';
  }

  setMoney(money, change = 0) {
    this.money.textContent = t('hud.money', { amount: money.toLocaleString('en-IN') });
    this.money.classList.remove('bump');
    if (change > 0) {
      void this.money.offsetWidth; // Restarts the CSS animation.
      this.money.classList.add('bump');
    }
  }

  /** A small receipt that stays until the next order, without interrupting the game. */
  showReceipt({ stars, quality, food, acharPenalty, wrongSauce, extra, missingExtra, tip, total, streak = 0, visit }) {
    this.resultStars.setAttribute('aria-label', t('result.stars', { count: stars }));
    this.resultStars.replaceChildren(...[1, 2, 3].map((n) => h('span', { class: n <= stars ? 'star on' : 'star', text: n <= stars ? '★' : '☆' })));
    this.resultTitle.textContent = t(`result.title.${stars}`);
    const rows = [[t('result.cooking'), t(`quality.${quality}`)], [t('result.food'), rupees(food)]];
    if (extra) rows.push([t(`extra.${visit.customer.extra}`), rupees(extra)]);
    if (missingExtra) rows.push([t('result.no_extra', { extra: t(`extra.${visit.customer.extra}`).toLowerCase() }), t('result.not_paid')]);
    if (acharPenalty > 0) rows.push([t('result.no_achar'), `- ${rupees(acharPenalty)}`]);
    if (wrongSauce) rows.push([t('result.wrong_sauce'), t('result.no_tip')]);
    if (streak > 1) rows.push([t('result.streak'), `x${streak}`]);
    rows.push([t('result.tip'), rupees(tip)], [t('result.total'), rupees(total)]);
    this.resultRows.replaceChildren(...rows.map(([name, value]) => h('div', {}, h('dt', { text: name }), h('dd', { text: value }))));
    this.showGoalCard(false);
    this.receipt.classList.add('visible');
  }

  hideReceipt() {
    this.receipt.classList.remove('visible');
  }

  setWaitingText(key, cooking) {
    this.waitingText = key ? t(key) : null;
    this.refreshPrompt(cooking);
  }

  updatePatience({ current, patienceLeft }) {
    if (current?.state !== CustomerState.WAITING) return;
    const level = patienceLeft > 0.45 ? 'calm' : patienceLeft > 0.15 ? 'restless' : 'leaving';
    const share = Math.round(patienceLeft * 200) / 200;
    if (share !== this.patienceShare) this.patienceFill.style.transform = `scaleX(${this.patienceShare = share})`;
    if (this.patienceFill.dataset.level === level) return;
    this.patienceFill.dataset.level = level;
    this.patienceText.textContent = t(`patience.${level}`);
  }

  /** `said` comes from lines.js, or is null when nobody speaks. */
  say(said) {
    this.speech.classList.toggle('visible', said !== null);
    if (said === null) return;
    this.speech.replaceChildren(...this.#words(said));
    this.speechSize = null;
  }

  moveSpeech(x, y, toTheLeft) {
    if (!this.speech.classList.contains('visible')) return;
    // Measuring makes the browser lay out the page again. Once in every frame would take a third of the time of a slow phone.
    const now = performance.now();
    if (!this.speechSize || now - this.speechSize.at > MEASURE_EVERY) {
      this.speechSize = { at: now, width: this.speech.offsetWidth, height: this.speech.offsetHeight, answers: this.replies.hidden ? Infinity : this.replies.getBoundingClientRect().top };
    }
    const { width: offsetWidth, height: offsetHeight, answers } = this.speechSize;
    const wanted = toTheLeft ? x - offsetWidth : x;
    // On a phone held sideways the ticket takes the left side.
    const column = sideColumn(), left = Math.max(column ? 206 : 8, Math.min(wanted, window.innerWidth - column - offsetWidth - 8));
    // On narrow screens it moves inwards, and above the head so it does not cover the customer.
    if (left !== wanted) y -= offsetHeight + 16;
    // On low screens it stays above the answers.
    y = Math.max(8, Math.min(y, answers - offsetHeight - 8));
    this.speech.classList.toggle('to-left', toTheLeft);
    this.speech.style.transform = `translate(${left}px, ${y}px)`;
  }

  showSettings({ street, effects, ...switches }) {
    this.meaning = switches.meaning;
    this.landscapeButton.textContent = t(switches.landscape ? 'menu.landscape.on' : 'menu.landscape.off');
    this.settingInputs.street.value = street * 100;
    this.settingInputs.effects.value = effects * 100;
    Object.entries(switches).forEach(([name, on]) => { if (this.settingInputs[name]) this.settingInputs[name].checked = on; });
  }

  /** The goals of the day: how many are reached, and the list behind the button. */
  showGoals({ list, done }, rankText) {
    this.goalCount.textContent = `${done}/${list.length}`;
    this.goalButton.setAttribute('aria-label', t('hud.goals_label', { done, total: list.length }));
    this.goalRows.replaceChildren(...list.map((goal) => h('li', { class: goal.done ? 'done' : goal.failed ? 'failed' : '' },
      h('span', { text: t(`goal.${goal.id}`, { target: goal.target.toLocaleString('en-IN') }) }),
      h('b', { text: goal.done ? '✓' : goal.failed ? '✗' : goal.target > 1 ? `${goal.value.toLocaleString('en-IN')}/${goal.target.toLocaleString('en-IN')}` : '' }))));
    this.goalNote.textContent = `${t('goals.reward', { amount: list[0]?.reward ?? 0 })}. ${rankText}`;
  }

  showGoalCard(open) {
    this.goalCard.hidden = !open;
    this.goalButton.setAttribute('aria-expanded', String(open));
    if (open) this.hideReceipt();
  }

  /** Praise that jumps out of the picture and floats away. */
  pop(text, x, y, kind = '') {
    const element = h('span', { class: `pop ${kind}`, text });
    element.style.left = `${Math.max(90, Math.min(window.innerWidth - sideColumn() - 90, x))}px`;
    element.style.top = `${Math.max(90, y)}px`;
    element.addEventListener('animationend', () => element.remove());
    setTimeout(() => element.remove(), 1600);
    while (this.pops.childElementCount > 4) this.pops.firstChild.remove();
    this.pops.append(element);
  }

  showToast(text, duration = 1800) {
    this.toast.textContent = text;
    this.toast.classList.add('visible');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast.classList.remove('visible'), duration);
  }

  setLabel(text, x = 0, y = 0) {
    this.label.classList.toggle('visible', text !== null);
    if (text === null) return;
    this.label.textContent = text;
    this.label.style.transform = `translate(-50%, -100%) translate(${x}px, ${y}px)`;
  }
}
