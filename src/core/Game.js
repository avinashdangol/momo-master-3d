import * as THREE from 'three';
import { CookingSystem, Stage } from '../cooking/CookingSystem.js';
import { AudioManager } from '../audio/AudioManager.js';
import { CustomerState, CustomerSystem } from '../customers/CustomerSystem.js';
import { CUSTOMERS } from '../data/config.js';
import { INGREDIENTS, RECIPES } from '../data/recipes.js';
import { EconomyManager } from '../economy/EconomyManager.js';
import { browserStorage, SaveManager } from '../save/SaveManager.js';
import { CustomerView } from '../scenes/CustomerView.js';
import { HANDOVER } from '../scenes/places.js';
import { SceneManager } from '../scenes/SceneManager.js';
import { StallScene } from '../scenes/StallScene.js';
import { StreetLife } from '../scenes/StreetLife.js';
import { createStreet } from '../scenes/StreetScene.js';
import { t } from '../ui/i18n.js';
import { UIManager } from '../ui/UIManager.js';
import { EventBus } from './EventBus.js';
import { GameEvent } from './events.js';
import { InputManager } from './InputManager.js';
import { Loop } from './Loop.js';
import { PerformanceReadout } from './PerformanceReadout.js';

/** How long the receipt stays on screen, in game seconds. */
const RECEIPT_SECONDS = 6;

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
    this.customers = new CustomerSystem(this.bus);
    this.save = new SaveManager(browserStorage());
    this.audio = new AudioManager(this.save.loadSettings());
    this.labelPoint = new THREE.Vector3();
    this.speechPoint = new THREE.Vector3();

    this.view = new SceneManager(canvas);
    this.stall = new StallScene();
    this.streetLife = new StreetLife();
    this.view.scene.add(createStreet(), this.streetLife.root, this.stall.root);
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
      achar: () => this.cooking.addAchar(),
      primaryDown: () => this.primaryAction(),
      primaryClick: () => {
        // Without a pointer there is nothing to hold, so mixing switches on and off instead.
        if (this.cooking.stage === Stage.MIXING) this.cooking.setMixing(!this.cooking.mixing);
        else this.primaryAction();
      },
    });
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
    /** Testing aids: ?debug shows performance, and ?debug&speed=4 runs the game four times as fast. */
    this.speed = 1;
    if (query.has('debug')) {
      this.readout = new PerformanceReadout(this.view.renderer);
      this.speed = Math.min(8, Math.max(1, Number(query.get('speed')) || 1));
    }
    this.loop = new Loop((delta) => this.frame(delta));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pause();
        this.loop.stop();
      } else this.loop.start();
    });
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault(); // Allows the browser to restore the graphics.
      this.pause();
      this.loop.stop();
      this.ui.showToast(t('error.context'));
    });
    canvas.addEventListener('webglcontextrestored', () => {
      this.view.restore();
      this.loop.start();
    });
    this.loop.start();
  }

  #connectEvents() {
    const { bus, stall, ui, cooking, audio } = this;
    bus.on(GameEvent.STAGE_CHANGED, ({ stage }) => {
      ui.showStage(cooking);
      this.hover(null);
      // The order is on the ticket, so the bubble no longer needs to cover the steamer.
      if (stage === Stage.MIXING && this.speaker === this.customers.current) this.#say(null);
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
    bus.on(GameEvent.ACHAR_ADDED, () => {
      stall.addAchar();
      audio.play('achar');
      ui.refreshPrompt(cooking);
    });
    bus.on(GameEvent.ORDER_SERVED, (result) => {
      stall.serve(HANDOVER, CUSTOMERS.seconds.receiving * 0.9);
      audio.play('plate');
      this.customers.serve(result);
    });
    bus.on(GameEvent.CUSTOMER_STATE_CHANGED, (change) => this.#customerChanged(change));
    bus.on(GameEvent.ORDER_PLACED, ({ visit: { customer } }) => {
      const recipe = RECIPES[customer.recipeId];
      ui.showOrder(recipe, customer);
      cooking.start(recipe);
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
    this.#saveProgress();
    this.#say(null);
    this.customerView.clear();
    this.ui.hideReceipt();
    this.#clearCounter('prompt.customer_coming');
    this.customers.start(this.economy.platesServed);
    this.setScreen('playing');
  }

  /** Puts everything away. The next order starts with a clean counter. */
  #clearCounter(waitingText) {
    this.cooking.stop();
    this.stall.reset();
    this.view.refreshShadows();
    this.ui.hideOrder();
    this.ui.setWaitingText(waitingText, this.cooking);
  }

  #say(visit, line) {
    this.speaker = visit;
    this.ui.say(visit ? t(`customer.${visit.customer.type.id}.${line}`) : null);
  }

  #customerChanged({ state, visit }) {
    this.customerView.change(visit, state);
    if (state === CustomerState.ARRIVING) {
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
    if (!this.save.saveProgress(this.economy.progress) && !this.saveWarned) {
      this.saveWarned = true;
      this.ui.showToast(t('error.save'));
    }
  }

  changeSettings(change) {
    const settings = { ...this.audio.settings, ...change };
    this.audio.apply(settings);
    this.save.saveSettings(settings);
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
    if (id === 'acharBowl') return stage === Stage.FINISHING && !acharAdded;
    return TARGETS[stage]?.includes(id) ?? false;
  }

  useObject(id) {
    if (!this.isUsable(id)) return;
    if (id.startsWith('ingredient:')) this.cooking.selectIngredient(id.split(':')[1]);
    else if (id === 'acharBowl') this.cooking.addAchar();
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
      if (this.screen === 'playing') this.pause();
      else if (this.screen === 'paused') this.resume();
      else return false;
      return true;
    }
    if (this.screen !== 'playing') return false;
    const ingredient = INGREDIENTS.find(({ key }) => key === event.key);
    if (ingredient && !event.repeat) return this.cooking.selectIngredient(ingredient.id), true;
    if (event.key.toLowerCase() === 'a') return this.cooking.addAchar(), true;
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
    const step = this.screen === 'paused' ? 0 : delta * this.speed;
    if (this.screen === 'playing') {
      this.cooking.update(step);
      this.customers.update(step);
      this.audio.update(step, this.streetLife.traffic.items);
      this.#cookingSounds(step);
      this.receiptTime = (this.receiptTime ?? 0) - step;
      if (this.receiptTime <= 0) this.ui.hideReceipt();
    }
    this.stall.arrowTarget = this.#guideTarget();
    this.stall.update(step, this.cooking);
    this.customerView.update(step, this.customers);
    this.streetLife.update(step);
    this.ui.updateProgress(this.cooking);
    this.ui.updatePatience(this.customers);
    this.#updateSpeech();
    this.#updateLabel();
    this.view.render(delta, step > 0 && (this.stall.isMoving || this.customerView.moving));
    this.readout?.frame();
  }

  #cookingSounds(step) {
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
    if (stage === Stage.FINISHING && !acharAdded) return 'acharBowl';
    return TARGETS[stage]?.[0] ?? null;
  }

  #updateLabel() {
    const id = this.stall.hovered;
    if (!id) return this.ui.setLabel(null);
    const point = this.stall.anchor(id, this.labelPoint).project(this.view.camera);
    const { clientWidth, clientHeight } = this.view.renderer.domElement;
    const text = id.startsWith('ingredient:') ? t(id.replace(':', '.')) : t(`object.${id}`);
    this.ui.setLabel(text, ((point.x + 1) / 2) * clientWidth, ((1 - point.y) / 2) * clientHeight);
  }
}
