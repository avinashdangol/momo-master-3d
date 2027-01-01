import { Stage } from '../cooking/CookingSystem.js';

const COOK_PAUSE = 0.38, WAITER_PAUSE = 0.65;

/**
 * Does the routine work with the same actions as the player. Choosing ingredients and taking
 * the momos out at the right moment always stay with the player.
 */
export class Helpers {
  #wait = 0;
  #stage = null;

  update(delta, cooking, { cook, waiter }) {
    const { stage } = cooking;
    if (stage !== this.#stage) {
      this.#stage = stage;
      this.#wait = 0;
    }
    /** Who is busy now, for the 3D scene. */
    this.busy = null;
    if (cook && stage === Stage.MIXING) {
      cooking.setMixing(true);
      this.busy = 'cook';
    } else if (cook && (stage === Stage.FOLDING || stage === Stage.LOADING)) {
      this.busy = 'cook';
      if (this.#ready(delta, COOK_PAUSE)) stage === Stage.FOLDING ? cooking.fold(false) : cooking.startSteaming();
    } else if (waiter && stage === Stage.STEAMING && cooking.canAddExtra) {
      this.busy = 'waiter';
      if (this.#ready(delta, WAITER_PAUSE)) cooking.addExtra();
    } else if (waiter && (stage === Stage.PLATING || stage === Stage.FINISHING)) {
      this.busy = 'waiter';
      if (!this.#ready(delta, WAITER_PAUSE)) return;
      if (stage === Stage.PLATING) cooking.plate();
      else if (!cooking.addAchar() && !cooking.addExtra()) cooking.serve();
    }
  }

  #ready(delta, pause) {
    this.#wait += delta;
    if (this.#wait < pause) return false;
    this.#wait = 0;
    return true;
  }
}
