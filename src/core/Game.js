import * as THREE from 'three';
import { CookingSystem, Stage } from '../cooking/CookingSystem.js';
import { INGREDIENTS, RECIPES } from '../data/recipes.js';
import { EconomyManager } from '../economy/EconomyManager.js';
import { SceneManager } from '../scenes/SceneManager.js';
import { StallScene } from '../scenes/StallScene.js';
import { createStreet } from '../scenes/StreetScene.js';
import { t } from '../ui/i18n.js';
import { UIManager } from '../ui/UIManager.js';
import { EventBus } from './EventBus.js';
import { GameEvent } from './events.js';
import { InputManager } from './InputManager.js';
import { Loop } from './Loop.js';
import { PerformanceReadout } from './PerformanceReadout.js';

/** Time to enjoy the finished plate before the receipt covers it, in game seconds. */
const RESULT_DELAY = 1.3;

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
    this.pendingResult = null;
    this.labelPoint = new THREE.Vector3();

    this.view = new SceneManager(canvas);
    this.stall = new StallScene();
    this.view.scene.add(createStreet(), this.stall.root);
    this.view.onResize((height) => this.stall.steam.setViewportHeight(height));

    this.ui = new UIManager(uiRoot, {
      start: () => this.startNewGame(),
      again: () => this.cookPlate(),
      restart: () => this.startNewGame(),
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
    if (new URLSearchParams(location.search).has('debug')) this.readout = new PerformanceReadout(this.view.renderer);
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
    const { bus, stall, ui, cooking } = this;
    bus.on(GameEvent.STAGE_CHANGED, ({ stage }) => {
      ui.showStage(cooking);
      this.hover(null);
      if (stage === Stage.STEAMING) stall.loadSteamer();
      if (stage === Stage.PLATING) stall.openSteamer();
      if (stage === Stage.FINISHING) stall.plateMomos();
    });
    bus.on(GameEvent.INGREDIENT_SELECTED, ({ id }) => {
      stall.addIngredient(id);
      ui.markIngredient(id);
    });
    bus.on(GameEvent.INGREDIENT_REJECTED, ({ id, reason }) => {
      stall.shake(`ingredient:${id}`);
      const name = t(`ingredient.${id}`);
      ui.showToast(t(`feedback.${reason}`, { ingredient: reason === 'wrong' ? name.toLowerCase() : name }));
    });
    bus.on(GameEvent.MOMO_FOLDED, ({ from, to }) => {
      stall.foldMomos(from, to);
      ui.refreshPrompt(cooking);
    });
    bus.on(GameEvent.ACHAR_ADDED, () => {
      stall.addAchar();
      ui.refreshPrompt(cooking);
    });
    bus.on(GameEvent.ORDER_SERVED, (result) => {
      stall.serve(result.stars);
      this.pendingResult = { result, wait: RESULT_DELAY };
    });
    bus.on(GameEvent.MONEY_CHANGED, ({ money, change }) => ui.setMoney(money, change));
  }

  // ---------- Screens ----------

  startNewGame() {
    this.economy.reset();
    this.cookPlate();
  }

  cookPlate() {
    this.pendingResult = null;
    this.stall.reset();
    this.view.refreshShadows();
    this.ui.showOrder(RECIPES.veg_momo);
    this.cooking.start(RECIPES.veg_momo);
    this.setScreen('playing');
  }

  openMenu() {
    this.pendingResult = null;
    this.cooking.stop();
    this.stall.reset();
    this.view.refreshShadows();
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
      if (event.repeat) return true;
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
    const step = this.screen === 'paused' ? 0 : delta;
    if (this.screen === 'playing') this.cooking.update(step);
    this.stall.arrowTarget = this.#guideTarget();
    this.stall.update(step, this.cooking);
    this.ui.updateProgress(this.cooking);
    this.#updateLabel();
    this.view.render(delta, this.stall.isMoving);
    this.readout?.frame();

    if (this.pendingResult) {
      this.pendingResult.wait -= step;
      if (this.pendingResult.wait <= 0) {
        const { result } = this.pendingResult;
        this.pendingResult = null;
        this.setScreen('result');
        this.ui.showResult(result);
      }
    }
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
