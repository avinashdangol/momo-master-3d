/** The only game loop. Long gaps are capped, so a slow frame cannot burn the momos. */
const MAX_STEP_SECONDS = 0.1;

export class Loop {
  #frame = null;
  #last = 0;

  constructor(onFrame) {
    this.onFrame = onFrame;
  }

  start() {
    if (this.#frame !== null) return;
    this.#last = performance.now();
    this.#frame = requestAnimationFrame(this.#tick);
  }

  stop() {
    cancelAnimationFrame(this.#frame);
    this.#frame = null;
  }

  #tick = (now) => {
    this.#frame = requestAnimationFrame(this.#tick);
    const delta = Math.min(Math.max((now - this.#last) / 1000, 0), MAX_STEP_SECONDS);
    this.#last = now;
    this.onFrame(delta);
  };
}
