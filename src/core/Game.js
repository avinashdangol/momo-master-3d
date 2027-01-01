import * as THREE from 'three';
import { CookingSystem, Stage } from '../cooking/CookingSystem.js';
import { AudioManager } from '../audio/AudioManager.js';
import { CustomerState, CustomerSystem } from '../customers/CustomerSystem.js';
import { CUSTOMERS } from '../data/config.js';
import { DAY } from '../data/day.js';
import { EXTRAS, INGREDIENTS, SAUCES } from '../data/recipes.js';
import { REPLIES } from '../data/replies.js';
import { Business } from '../economy/Business.js';
import { EconomyManager } from '../economy/EconomyManager.js';
import { browserStorage, SaveManager } from '../save/SaveManager.js';
import { Atmosphere } from '../scenes/Atmosphere.js';
import { CustomerView } from '../scenes/CustomerView.js';
import { HANDOVER } from '../scenes/places.js';
import { SceneManager } from '../scenes/SceneManager.js';
import { StallExtras } from '../scenes/StallExtras.js';
import { StallScene } from '../scenes/StallScene.js';
import { StreetLife } from '../scenes/StreetLife.js';
import { createStreet } from '../scenes/StreetScene.js';
import { Helpers } from '../staff/Helpers.js';
import { t } from '../ui/i18n.js';
import { UIManager } from '../ui/UIManager.js';
import { DayClock, festivalOn, rainsOn } from '../world/DayClock.js';
import { EventBus } from './EventBus.js';
import { GameEvent } from './events.js';
import { InputManager } from './InputManager.js';
import { Loop } from './Loop.js';
import { PerformanceReadout } from './PerformanceReadout.js';

/** How long the receipt stays on screen, in game seconds. */
const RECEIPT_SECONDS = 6;

/** How long an order stays in the speech bubble. After that it is only on the ticket. */
const ORDER_SECONDS = 6;
const ANSWER_SECONDS = 3;

/** Which objects do the main action in each stage. The first one gets the guide arrow. */
const TARGETS = {
  [Stage.MIXING]: ['mixingBowl'],
  [Stage.FOLDING]: ['mixingBowl', 'tray'],
  [Stage.LOADING]: ['steamer', 'tray'],
  [Stage.STEAMING]: ['steamer'],
  [Stage.PLATING]: ['plate', 'steamer'],
  [Stage.FINISHING]: ['plate'],
};

/** Connects the rules, the 3D scene, the interface and the input. */
export class Game {
  constructor(canvas, uiRoot) {
    this.bus = new EventBus();
    this.cooking = new CookingSystem(this.bus);
    this.economy = new EconomyManager(this.bus);
    this.screen = 'menu';
    this.business = new Business(this.economy);
    this.clock = new DayClock();
    this.helpers = new Helpers();
    this.customers = new CustomerSystem(this.bus, { conditions: this.#conditions() });
    this.save = new SaveManager(browserStorage());
    this.audio = new AudioManager(this.save.loadSettings());
    this.labelPoint = new THREE.Vector3();
    this.speechPoint = new THREE.Vector3();

    this.view = new SceneManager(canvas);
    this.stall = new StallScene();
    this.streetLife = new StreetLife();
    this.extras = new StallExtras();
    this.atmosphere = new Atmosphere(this.view);
    this.view.scene.add(this.streetLife.root, this.stall.root, this.extras.root, this.atmosphere.root);
    const { fog, reflections } = this.audio.settings;
    Object.assign(this.view.effects, { fog, reflections });
    this.#showCity();
    this.customerView = new CustomerView(this.stall);
    this.view.scene.add(this.customerView.root);
    this.view.onResize((height) => this.stall.steam.setViewportHeight(height));

    this.ui = new UIManager(uiRoot, {
      start: () => this.startNewGame(),
      continueGame: () => this.play(this.save.loadProgress() ?? {}),
      confirmNew: () => this.play({}),
      settings: (change) => this.changeSettings(change),
      menu: () => this.openMenu(),
      pause: () => this.pause(),
      resume: () => this.resume(),
      ingredient: (id) => this.cooking.selectIngredient(id),
      achar: (sauce) => this.cooking.addAchar(sauce),
      extra: (id) => this.cooking.addExtra(id),
      reply: (tone) => this.customers.reply(tone),
      openShop: () => this.openShop(),
      closeShop: () => this.closeShop(),
      buy: (id) => this.buy(id),
      nextDay: () => this.startDay(),
      travel: () => this.travel(),
      primaryDown: () => this.primaryAction(),
      primaryClick: () => {
        // Without a pointer there is nothing to hold, so mixing switches on and off instead.
        if (this.cooking.stage === Stage.MIXING) this.cooking.setMixing(!this.cooking.mixing);
        else this.primaryAction();
      },
    });
    this.#showBusiness();
    this.ui.setMoney(this.economy.money);
    this.ui.showSettings(this.audio.settings);
    this.ui.showSave(this.save.loadProgress());
    this.ui.showScreen('menu'); // After showSave, so the keyboard focus lands on a visible button.
    // Browsers allow sound only after the player does something.
    for (const type of ['pointerdown', 'keydown']) window.addEventListener(type, () => this.audio.unlock(), true);
    uiRoot.addEventListener('click', (event) => { if (event.target.closest('button')) this.audio.play('click'); });

    this.input = new InputManager({
      canvas, camera: this.view.camera, interactive: this.stall.interactive,
      handlers: {
        onHover: (id) => this.hover(id),
        onObjectDown: (id) => this.useObject(id),
        onRelease: () => this.cooking.setMixing(false),
        onKeyDown: (event) => this.keyDown(event),
        onKeyUp: (event) => this.keyUp(event),
      },
    });

    this.#connectEvents();
    const query = new URLSearchParams(location.search);
    /** Testing aids: ?debug shows performance and opens the game to the console as `game`, and ?debug&speed=4 runs the game four times as fast. */
    this.speed = 1;
    if (query.has('debug')) {
      window.game = this;
      this.readout = new PerformanceReadout(this.view.renderer);
      this.speed = Math.min(8, Math.max(1, Number(query.get('speed')) || 1));
    }
    this.loop = new Loop((delta) => this.frame(delta));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pause();
        this.loop.stop();
      } else if (this.graphicsReady) this.loop.start();
    });
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault(); // Allows the browser to restore the graphics.
      this.pause();
      this.loop.stop();
      this.graphicsReady = false;
      this.preparation = null;
      this.ui.showToast(t('error.context'));
    });
    canvas.addEventListener('webglcontextrestored', () => this.#prepareGraphics());
    this.#prepareGraphics();
  }

  /** The menu works at once. The 3D picture appears when the graphics card is ready. */
  async #prepareGraphics() {
    const preparation = this.preparation = this.view.prepare();
    this.ui.setLoading(true);
    // If this fails, the shaders are compiled on first use instead: slower to start, but it works.
    await preparation.catch((error) => console.error(error));
    // The graphics may have been reset meanwhile. Then a newer preparation takes over.
    if (this.preparation !== preparation) return;
    this.graphicsReady = true;
    this.ui.setLoading(false);
    this.view.renderer.domElement.classList.add('ready');
    if (!document.hidden) this.loop.start();
  }

  /** What the customers notice of the day and of the player's purchases. */
  #conditions() {
    const { business, clock } = this;
    return {
      get seats() { return business.seats; },
      get patience() { return business.patience; },
      get tips() { return business.tips * clock.tips; },
      get queue() { return clock.rush ? DAY.rushQueue : 0; },
      chooseOrder: (random) => business.chooseOrder(random, clock.raining),
    };
  }

  #connectEvents() {
    const { bus, stall, ui, cooking, audio } = this;
    bus.on(GameEvent.STAGE_CHANGED, ({ stage }) => {
      ui.showStage(cooking);
      ui.updateProgress(cooking); // At once, or the last plate's temperature shows for a moment.
      this.hover(null);
      // The order is on the ticket, so the bubble no longer needs to cover the steamer.
      if (stage === Stage.MIXING && this.line === 'order') this.#say(null);
      if (stage === Stage.STEAMING) stall.loadSteamer();
      if (stage === Stage.PLATING) stall.openSteamer();
      if (stage === Stage.FINISHING) stall.plateMomos();
      if (stage === Stage.STEAMING || stage === Stage.PLATING) audio.play('steam');
      if (stage === Stage.FINISHING) audio.play('plate');
    });
    bus.on(GameEvent.INGREDIENT_SELECTED, ({ id }) => {
      stall.addIngredient(id);
      ui.markIngredient(id);
      audio.play('ingredient');
    });
    bus.on(GameEvent.INGREDIENT_REJECTED, ({ id, reason }) => {
      stall.shake(`ingredient:${id}`);
      audio.play('wrong');
      const name = t(`ingredient.${id}`);
      ui.showToast(t(`feedback.${reason}`, { ingredient: reason === 'wrong' ? name.toLowerCase() : name }));
    });
    bus.on(GameEvent.MOMO_FOLDED, ({ from, to }) => {
      stall.foldMomos(from, to);
      audio.play('fold');
      ui.refreshPrompt(cooking);
    });
    bus.on(GameEvent.ACHAR_ADDED, ({ sauce }) => {
      stall.addAchar(sauce);
      audio.play('achar');
      ui.refreshPrompt(cooking);
    });
    bus.on(GameEvent.EXTRA_ADDED, ({ id }) => {
      stall.addExtra(id);
      audio.play('plate');
      ui.markExtra();
      ui.refreshPrompt(cooking);
    });
    bus.on(GameEvent.EXTRA_REJECTED, ({ id }) => {
      audio.play('wrong');
      ui.showToast(t('feedback.wrong_extra', { extra: t(`extra.${id}`) }));
    });
    bus.on(GameEvent.CUSTOMER_TALKED, ({ visit, topic }) => {
      // The order was already said while walking up to the counter.
      if (topic !== 'order') this.#say(visit, topic, ORDER_SECONDS);
      const key = topic === 'order' ? `order.${visit.customer.type.id}` : topic;
      ui.showReplies(Object.fromEntries(REPLIES.tones.map(({ id }) => [id, t(`reply.${key}.${id}`)])));
    });
    bus.on(GameEvent.CUSTOMER_ANSWERED, ({ visit, liked }) => {
      this.#say(visit, liked ? 'liked' : 'other', ANSWER_SECONDS);
      audio.play(liked ? 'happy' : 'click');
      if (liked) ui.showToast(t('reply.liked', { name: visit.customer.name }));
    });
    bus.on(GameEvent.ORDER_SERVED, (result) => {
      stall.serve(HANDOVER, CUSTOMERS.seconds.receiving * 0.9);
      audio.play('plate');
      this.customers.serve(result);
    });
    bus.on(GameEvent.CUSTOMER_STATE_CHANGED, (change) => this.#customerChanged(change));
    bus.on(GameEvent.ORDER_PLACED, ({ visit: { customer } }) => {
      const recipe = this.business.prepare(customer.recipeId, customer.extra);
      stall.prepare(recipe);
      ui.showOrder(recipe, customer);
      cooking.start(recipe, customer.sauce, customer.extra);
    });
    bus.on(GameEvent.ORDER_CANCELLED, ({ visit }) => {
      this.#say(visit, 'left');
      audio.play('sad');
      this.#clearCounter('prompt.customer_left');
      this.#saveProgress();
    });
    bus.on(GameEvent.CUSTOMER_PAID, (result) => {
      this.#say(result.visit, result.mood);
      ui.showReceipt(result);
      this.receiptTime = RECEIPT_SECONDS;
      if (result.total > 0) {
        stall.showCoins(4 + result.stars * 2, this.customerView.speechAnchor(result.visit));
        audio.play('coins');
      }
      audio.play(result.mood === 'unhappy' ? 'sad' : 'happy');
      this.#saveProgress();
    });
    bus.on(GameEvent.MONEY_CHANGED, ({ money, change }) => ui.setMoney(money, change));
  }

  // ---------- Screens ----------

  /** Asks first when a new game would erase something. */
  startNewGame() {
    if (this.save.loadProgress()) this.ui.askNewGame();
    else this.play({});
  }

  play(progress) {
    this.economy.load(progress);
    this.business.load(progress);
    this.#showCity();
    this.#showBusiness();
    this.startDay();
  }

  startDay() {
    this.economy.startDay();
    this.clock.start(this.business.day);
    this.closing = this.wasRush = false;
    this.#saveProgress();
    this.#say(null);
    this.customerView.clear();
    this.ui.hideReceipt();
    this.#clearCounter('prompt.customer_coming');
    this.customers.start(this.economy.platesServed);
    this.setScreen('playing');
  }

  /** Follows the clock: rush hour, closing time and the end of the day. */
  #updateDay(step) {
    const { clock, customers } = this;
    clock.update(step);
    if (clock.rush && !this.wasRush) {
      this.ui.showToast(t('toast.rush'));
      this.audio.play('rush');
    }
    this.wasRush = clock.rush;
    if (!clock.closed) return;
    if (!this.closing) {
      this.closing = true;
      customers.close();
      this.ui.showToast(t('toast.closing'));
      this.ui.setWaitingText('event.closing', this.cooking);
    }
    if (customers.empty) this.#endDay();
  }

  #endDay() {
    this.summary = this.business.endDay();
    this.#say(null);
    this.#clearCounter(null);
    this.#saveProgress();
    this.#showSummary();
  }

  #showSummary() {
    const { business, economy } = this;
    const other = business.owns('pokhara') ? (business.city === 'pokhara' ? 'kathmandu' : 'pokhara') : null;
    this.ui.summary.show(this.summary, {
      money: economy.money, city: business.city, otherCity: other,
      tomorrow: festivalOn(business.day) ?? (rainsOn(business.day) ? 'rain' : null),
    });
    this.setScreen('summary');
  }

  travel() {
    if (!this.business.travel(this.business.city === 'pokhara' ? 'kathmandu' : 'pokhara')) return;
    this.#showCity();
    this.#showBusiness();
    this.#saveProgress();
    this.#showSummary();
  }

  openShop() {
    if (this.screen !== 'playing' && this.screen !== 'summary') return;
    this.cooking.setMixing(false);
    this.shopFrom = this.screen;
    this.#refreshShop();
    this.setScreen('shop');
  }

  closeShop() {
    if (this.shopFrom === 'summary') this.#showSummary();
    else this.setScreen('playing');
  }

  #refreshShop() {
    this.ui.shop.show(this.business, this.economy.money, t(this.shopFrom === 'summary' ? 'shop.back' : 'shop.close'));
  }

  buy(id) {
    if (!this.business.buy(id)) return;
    this.audio.play('coins');
    this.#showBusiness();
    this.#saveProgress();
    this.#refreshShop();
    // The button just pressed may be switched off now, which would lose the keyboard focus.
    if (document.activeElement === document.body) this.ui.shop.closeButton.focus();
  }

  /** Shows purchases in the 3D scene and the interface. */
  #showBusiness() {
    const { business } = this;
    this.stall.showBusiness({
      sauces: business.sauces, steamerLevel: business.level('steamer'),
      dishes: business.recipes.map(({ id }) => [t(`recipe.${id}`).replace('Vegetable', 'Veg'), t('hud.money', { amount: business.prepare(id).price })]),
    });
    this.extras.show(Object.fromEntries(['tables', 'stall', 'tea', 'cook', 'waiter'].map((id) => [id, business.level(id)])));
    this.ui.setSauces(business.sauces);
    this.ui.setExtras(business.extras);
    this.ui.refreshPrompt(this.cooking);
    this.view.refreshShadows();
  }

  #showCity() {
    const { city } = this.business;
    if (this.street?.userData.city === city) return;
    if (this.street) {
      this.view.scene.remove(this.street);
      this.street.traverse((object) => {
        object.geometry?.dispose();
        for (const kind of ['map', 'normalMap', 'roughnessMap', 'emissiveMap']) object.material?.[kind]?.dispose();
        object.material?.dispose();
      });
    }
    this.street = createStreet(city);
    this.street.userData.city = city;
    this.view.scene.add(this.street);
    this.atmosphere.setStreet(this.street, this.stall);
    this.view.refreshShadows();
  }

  /** Puts everything away. The next order starts with a clean counter. */
  #clearCounter(waitingText) {
    this.cooking.stop();
    this.stall.reset();
    this.view.refreshShadows();
    this.ui.hideOrder();
    this.ui.setWaitingText(waitingText, this.cooking);
  }

  #say(visit, line, seconds = line === 'order' ? ORDER_SECONDS : Infinity) {
    this.speaker = visit;
    this.line = visit ? line : null;
    this.speechTime = seconds;
    if (!visit) return this.ui.say(null);
    const { type, recipeId, extra } = visit.customer;
    const momo = t(`dish.${recipeId}`);
    const dish = extra ? t('order.with', { dish: momo, extra: t(`with.${extra}`) }) : momo;
    this.ui.say(t(`customer.${type.id}.${line}`, { dish }));
  }

  #customerChanged({ state, visit }) {
    this.customerView.change(visit, state);
    if (state === CustomerState.ARRIVING || state === CustomerState.STEPPING_UP) {
      this.ui.setWaitingText('prompt.customer_coming', this.cooking);
      this.audio.play('arrive');
    } else if (state === CustomerState.ORDERING) {
      this.#say(visit, 'order');
    } else if (state === CustomerState.RECEIVING) {
      if (this.speaker === visit) this.#say(null);
      this.ui.hideOrder();
      this.ui.setWaitingText('prompt.customer_served', this.cooking);
    } else if (state === CustomerState.SEATING) {
      this.#clearCounter('prompt.customer_served');
    } else if (this.speaker === visit && (state === CustomerState.GONE || (state === CustomerState.LEAVING && visit.result))) {
      this.#say(null);
    }
  }

  #saveProgress() {
    // Say so once, so the player is not surprised later.
    if (!this.save.saveProgress({ ...this.economy.progress, ...this.business.progress }) && !this.saveWarned) {
      this.saveWarned = true;
      this.ui.showToast(t('error.save'));
    }
  }

  changeSettings(change) {
    const settings = { ...this.audio.settings, ...change };
    this.audio.apply(settings);
    this.save.saveSettings(settings);
    const { effects } = this.view, before = effects.active;
    // Switching an effect on by hand is worth a new try on a slow device.
    if ('fog' in change || 'reflections' in change) effects.resting = false;
    effects.fog = settings.fog;
    effects.reflections = settings.reflections;
    if (effects.active === before || !this.graphicsReady) return;
    this.loop.stop();
    this.graphicsReady = false;
    this.#prepareGraphics();
  }

  openMenu() {
    this.customers.stop();
    this.customerView.clear();
    this.#say(null);
    this.#clearCounter(null);
    this.ui.showSave(this.save.loadProgress());
    this.setScreen('menu');
  }

  pause() {
    if (this.screen !== 'playing') return;
    this.cooking.setMixing(false);
    this.setScreen('paused');
  }

  resume() {
    if (this.screen === 'paused') this.setScreen('playing');
  }

  setScreen(name) {
    this.screen = name;
    this.audio.setPlaying(name === 'playing');
    this.hover(null);
    this.ui.showScreen(name);
  }

  // ---------- Player actions ----------

  primaryAction() {
    if (this.screen !== 'playing') return;
    const { cooking } = this;
    switch (cooking.stage) {
      case Stage.MIXING: cooking.setMixing(true); break;
      case Stage.FOLDING: cooking.fold(); break;
      case Stage.LOADING: cooking.startSteaming(); break;
      case Stage.STEAMING: cooking.takeOut(); break;
      case Stage.PLATING: cooking.plate(); break;
      case Stage.FINISHING: cooking.serve(); break;
    }
  }

  isUsable(id) {
    if (this.screen !== 'playing' || id === null) return false;
    const { stage, acharAdded } = this.cooking;
    if (stage === Stage.INGREDIENTS) return id.startsWith('ingredient:');
    if (id.startsWith('sauce:')) return stage === Stage.FINISHING && !acharAdded && this.business.sauces.includes(id.split(':')[1]);
    return TARGETS[stage]?.includes(id) ?? false;
  }

  useObject(id) {
    if (!this.isUsable(id)) return;
    if (id.startsWith('ingredient:')) this.cooking.selectIngredient(id.split(':')[1]);
    else if (id.startsWith('sauce:')) this.cooking.addAchar(id.split(':')[1]);
    else this.primaryAction();
  }

  hover(id) {
    this.stall.hovered = this.isUsable(id) ? id : null;
    this.view.renderer.domElement.style.cursor = this.stall.hovered ? 'pointer' : 'default';
  }

  /** Returns true when the key was used, so the browser does not also react to it. */
  keyDown(event) {
    if (event.key === 'Escape') {
      if (event.repeat || this.ui.closeDialog()) return true;
      if (this.screen === 'shop') this.closeShop();
      else if (this.screen === 'playing') this.pause();
      else if (this.screen === 'paused') this.resume();
      else return false;
      return true;
    }
    if (this.screen !== 'playing') return false;
    // The number keys mean ingredients, then drinks and sides, or sauces once the momos are on the plate.
    const sauce = this.cooking.stage === Stage.FINISHING ? SAUCES[Number(event.key) - 1]?.id : null;
    if (sauce && this.business.sauces.includes(sauce) && !event.repeat) return this.cooking.addAchar(sauce), true;
    const extra = this.cooking.canAddExtra ? EXTRAS[Number(event.key) - 1]?.id : null;
    if (extra && this.business.extras.includes(extra) && !event.repeat) return this.cooking.addExtra(extra), true;
    const tone = REPLIES.tones.find(({ key }) => key === event.key.toLowerCase());
    if (tone && !event.repeat) return this.customers.reply(tone.id), true;
    const ingredient = INGREDIENTS.find(({ key }) => key === event.key);
    if (ingredient && !event.repeat) return this.cooking.selectIngredient(ingredient.id), true;
    // With several sauces the player has to choose, so A works only while there is one.
    if (event.key.toLowerCase() === 'a' && this.business.sauces.length === 1) return this.cooking.addAchar(), true;
    if (this.#isMainKey(event)) {
      if (!event.repeat) this.primaryAction();
      return true;
    }
    return false;
  }

  keyUp(event) {
    if (!this.#isMainKey(event)) return false;
    this.cooking.setMixing(false);
    return this.screen === 'playing';
  }

  /** Space and Enter do the main action, unless another button has the keyboard focus. */
  #isMainKey(event) {
    if (event.key !== ' ' && event.key !== 'Enter') return false;
    const focused = event.target.closest?.('button');
    return !focused || focused === this.ui.primary;
  }

  // ---------- Every frame ----------

  frame(delta) {
    // Pausing freezes every timer and animation, because they all use this value.
    const step = ['paused', 'shop'].includes(this.screen) ? 0 : delta * this.speed;
    if (this.screen === 'playing') {
      this.helpers.update(step, this.cooking, { cook: this.business.owns('cook'), waiter: this.business.owns('waiter') });
      this.cooking.update(step);
      this.customers.update(step);
      this.#updateDay(step);
      this.audio.update(step, this.streetLife.traffic.items, this.clock);
      this.#cookingSounds(step);
      if (!this.customers.current?.topic) this.ui.showReplies(null);
      this.speechTime -= step;
      if (this.speechTime <= 0) this.#say(null);
      this.receiptTime = (this.receiptTime ?? 0) - step;
      if (this.receiptTime <= 0) this.ui.hideReceipt();
    }
    this.stall.arrowTarget = this.#guideTarget();
    this.stall.update(step, this.cooking, this.streetLife.wind);
    this.customerView.update(step, this.customers);
    this.streetLife.update(step);
    this.extras.update(step, this.screen === 'playing' ? this.helpers.busy : null);
    this.atmosphere.update(step, this.clock);
    this.ui.showClock(this.clock.day, this.clock.text, this.#news());
    this.ui.updateProgress(this.cooking);
    this.ui.updatePatience(this.customers);
    this.#updateSpeech();
    this.#updateLabel();
    this.view.render(delta, step > 0 && (this.stall.isMoving || this.customerView.moving || this.extras.isMoving));
    this.readout?.frame();
  }

  /** The most important thing about this moment, for the line under the clock. */
  #news() {
    const { closed, rush, festival, raining } = this.clock;
    return closed ? 'closing' : rush ? 'rush' : festival ?? (raining ? 'rain' : null);
  }

  #cookingSounds(step) {
    const sizzling = this.cooking.stage === Stage.STEAMING && this.cooking.recipe.method === 'fry';
    this.sizzle = sizzling ? (this.sizzle ?? 0) - step : 0;
    if (sizzling && this.sizzle <= 0) {
      this.audio.play('fry');
      this.sizzle = 0.45;
    }
    this.mixSound = this.cooking.mixing ? (this.mixSound ?? 0) - step : 0;
    if (this.cooking.mixing && this.mixSound <= 0) {
      this.audio.play('mix');
      this.mixSound = 0.2;
    }
    const perfect = this.cooking.stage === Stage.STEAMING && this.cooking.currentQuality === 'perfect';
    if (perfect && !this.wasPerfect) this.audio.play('ready');
    this.wasPerfect = perfect;
  }

  #updateSpeech() {
    if (!this.speaker) return;
    const point = this.customerView.speechAnchor(this.speaker, this.speechPoint).project(this.view.camera);
    const { clientWidth, clientHeight } = this.view.renderer.domElement;
    this.ui.moveSpeech(((point.x + 1) / 2) * clientWidth, ((1 - point.y) / 2) * clientHeight, this.speaker.seat !== null);
  }

  #guideTarget() {
    if (this.screen !== 'playing') return null;
    const { stage, recipe, selected, acharAdded, currentQuality } = this.cooking;
    if (stage === Stage.INGREDIENTS) {
      const next = Object.keys(recipe.ingredients).find((id) => !selected.has(id));
      return `ingredient:${next}`;
    }
    if (stage === Stage.STEAMING && currentQuality === 'undercooked') return null;
    if (stage === Stage.FINISHING && !acharAdded) return `sauce:${this.cooking.wantedSauce}`;
    return TARGETS[stage]?.[0] ?? null;
  }

  #updateLabel() {
    const id = this.stall.hovered;
    if (!id) return this.ui.setLabel(null);
    const point = this.stall.anchor(id, this.labelPoint).project(this.view.camera);
    const { clientWidth, clientHeight } = this.view.renderer.domElement;
    const text = id.includes(':') ? t(id.replace(':', '.')) : t(id === 'steamer' && this.stall.frying ? 'object.pan' : `object.${id}`);
    this.ui.setLabel(text, ((point.x + 1) / 2) * clientWidth, ((1 - point.y) / 2) * clientHeight);
  }
}
