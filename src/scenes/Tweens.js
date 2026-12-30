export const ease = {
  linear: (t) => t,
  inOut: (t) => t * t * (3 - 2 * t),
  out: (t) => 1 - (1 - t) ** 3,
  /** Overshoots slightly, for a soft "pop". */
  pop: (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2,
};

/** Small animation helper. Runs on game time, so animations stop when the game is paused. */
export class Tweens {
  #active = [];

  get busy() {
    return this.#active.length > 0;
  }

  /** Calls `apply` with 0 to 1 over `duration` seconds. */
  add({ duration, delay = 0, easing = ease.inOut, apply, done }) {
    this.#active.push({ duration, easing, apply, done, time: -delay });
  }

  /** Moves an object along an arc between two world positions. */
  hop(object, from, to, { height = 0.6, duration = 0.45, delay = 0, done } = {}) {
    this.add({
      duration, delay, done,
      apply: (t) => {
        object.position.lerpVectors(from, to, t);
        object.position.y += Math.sin(t * Math.PI) * height;
      },
    });
  }

  update(delta) {
    const finished = [];
    for (const tween of this.#active) {
      tween.time += delta;
      if (tween.time < 0) continue;
      const progress = Math.min(1, tween.time / tween.duration);
      tween.apply(tween.easing(progress));
      if (progress === 1) finished.push(tween);
    }
    if (finished.length === 0) return;
    this.#active = this.#active.filter((tween) => !finished.includes(tween));
    for (const tween of finished) tween.done?.();
  }

  clear() {
    this.#active = [];
  }
}
