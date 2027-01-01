import { GameEvent } from '../core/events.js';
import { COOKING } from '../data/config.js';
import { evaluatePlate, steamQuality, steamTemperature } from './scoring.js';

export const Stage = Object.freeze({
  IDLE: 'idle',
  INGREDIENTS: 'ingredients',
  MIXING: 'mixing',
  FOLDING: 'folding',
  LOADING: 'loading',
  STEAMING: 'steaming',
  PLATING: 'plating',
  FINISHING: 'finishing',
  SERVED: 'served',
});

/**
 * The rules for cooking one plate. Knows nothing about 3D or HTML: it changes its own
 * state and announces what happened. Every action returns true if it was allowed.
 */
export class CookingSystem {
  constructor(bus, config = COOKING) {
    this.bus = bus;
    this.config = config;
    this.#clear();
  }

  #clear() {
    this.recipe = null;
    this.stage = Stage.IDLE;
    this.selected = new Set();
    this.mistakes = 0;
    this.mixing = false;
    this.mixProgress = 0;
    this.folded = 0;
    this.foldTime = 0;
    this.neatFolds = 0;
    this.steamSeconds = 0;
    this.quality = null;
    /** The sauce the customer asked for, and the one on the plate. */
    this.wantedSauce = null;
    this.sauce = null;
    /** The drink or side dish the customer asked for, or null. */
    this.wantedExtra = null;
    this.extraAdded = false;
  }

  start(recipe, sauce = recipe.sauces[0], extra = null) {
    this.#clear();
    this.recipe = recipe;
    this.wantedSauce = sauce;
    this.wantedExtra = extra;
    this.#goTo(Stage.INGREDIENTS);
  }

  stop() {
    this.#clear();
    this.#goTo(Stage.IDLE);
  }

  selectIngredient(id) {
    if (this.stage !== Stage.INGREDIENTS) return false;
    if (this.selected.has(id)) {
      this.bus.emit(GameEvent.INGREDIENT_REJECTED, { id, reason: 'duplicate' });
      return false;
    }
    if (!(id in this.recipe.ingredients)) {
      this.mistakes += 1;
      this.bus.emit(GameEvent.INGREDIENT_REJECTED, { id, reason: 'wrong' });
      return false;
    }
    this.selected.add(id);
    this.bus.emit(GameEvent.INGREDIENT_SELECTED, { id });
    if (this.selected.size === Object.keys(this.recipe.ingredients).length) this.#goTo(Stage.MIXING);
    return true;
  }

  setMixing(active) {
    this.mixing = active && this.stage === Stage.MIXING;
    return this.mixing;
  }

  /** Where the marker is, 0 to 1. It starts again after every fold, which gives folding a beat. */
  get foldPosition() {
    const turn = (this.foldTime / this.config.fold.seconds) % 2;
    return turn > 1 ? 2 - turn : turn;
  }

  /** Good timing makes neat pleats. Bad timing costs nothing. Helpers fold without `timed`. */
  fold(timed = true) {
    if (this.stage !== Stage.FOLDING) return false;
    const { from: start, to: end } = this.config.fold;
    const neat = timed && this.foldPosition >= start && this.foldPosition <= end;
    if (neat) this.neatFolds += 1;
    this.foldTime = 0;
    const from = this.folded;
    this.folded = Math.min(this.recipe.portionSize, from + this.config.momosPerFold);
    this.bus.emit(GameEvent.MOMO_FOLDED, { from, to: this.folded, neat, neatFolds: this.neatFolds });
    if (this.folded === this.recipe.portionSize) this.#goTo(Stage.LOADING);
    return true;
  }

  startSteaming() {
    if (this.stage !== Stage.LOADING) return false;
    this.#goTo(Stage.STEAMING);
    this.bus.emit(GameEvent.COOKING_STARTED, { recipe: this.recipe });
    return true;
  }

  takeOut() {
    if (this.stage !== Stage.STEAMING || this.steamSeconds < this.config.minSteamSeconds) return false;
    this.quality = this.currentQuality;
    this.#goTo(Stage.PLATING);
    this.bus.emit(GameEvent.COOKING_FINISHED, { quality: this.quality });
    return true;
  }

  plate() {
    if (this.stage !== Stage.PLATING) return false;
    this.#goTo(Stage.FINISHING);
    return true;
  }

  get acharAdded() {
    return this.sauce !== null;
  }

  get wrongSauce() {
    return this.acharAdded && this.sauce !== this.wantedSauce;
  }

  /** Without a name it is the sauce from the order. */
  addAchar(sauce = this.wantedSauce) {
    if (this.stage !== Stage.FINISHING || this.acharAdded) return false;
    this.sauce = sauce;
    this.bus.emit(GameEvent.ACHAR_ADDED, { sauce });
    return true;
  }

  /** Drinks and sides can be prepared from the moment the momos cook. */
  get canAddExtra() {
    return this.wantedExtra !== null && !this.extraAdded && [Stage.STEAMING, Stage.PLATING, Stage.FINISHING].includes(this.stage);
  }

  addExtra(id = this.wantedExtra) {
    if (!this.canAddExtra) return false;
    if (id !== this.wantedExtra) {
      this.mistakes += 1;
      this.bus.emit(GameEvent.EXTRA_REJECTED, { id });
      return false;
    }
    this.extraAdded = true;
    this.bus.emit(GameEvent.EXTRA_ADDED, { id });
    return true;
  }

  serve() {
    // The stage changes before the event goes out, so one plate can never be paid twice.
    if (this.stage !== Stage.FINISHING) return false;
    const result = evaluatePlate(this);
    this.#goTo(Stage.SERVED);
    this.bus.emit(GameEvent.ORDER_SERVED, result);
    return true;
  }

  update(delta) {
    if (this.stage === Stage.MIXING && this.mixing) {
      this.mixProgress = Math.min(1, this.mixProgress + delta / this.config.mixSeconds);
      if (this.mixProgress === 1) this.#goTo(Stage.FOLDING);
    } else if (this.stage === Stage.FOLDING) {
      this.foldTime += delta;
    } else if (this.stage === Stage.STEAMING) {
      this.steamSeconds += delta;
    }
  }

  /** Null while there is no order. */
  get currentQuality() {
    if (!this.recipe) return null;
    return steamQuality(this.steamSeconds, this.recipe.cookTimeSeconds, this.config.zones);
  }

  get temperature() {
    return steamTemperature(this.steamSeconds, this.recipe.cookTimeSeconds, this.config);
  }

  /** 0 to 1 along the steaming bar, where 1 is burnt. */
  get steamProgress() {
    const burntAt = this.recipe.cookTimeSeconds * this.config.zones.burntFrom;
    return Math.min(1, this.steamSeconds / burntAt);
  }

  #goTo(stage) {
    this.stage = stage;
    this.mixing = false;
    this.bus.emit(GameEvent.STAGE_CHANGED, { stage });
  }
}
