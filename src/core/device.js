/** A phone or a small tablet: touched with fingers, and with a small screen on at least one side. */
export const isPhone = () => window.matchMedia('(pointer: coarse)').matches && Math.min(window.innerWidth, window.innerHeight) < 700;

/** A short buzz in the hand. Computers and iPhones do not offer this, and then nothing happens. */
export function vibrate(pattern) {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    // Some browsers refuse it before the first touch.
  }
}

/** Keeps the screen on while the game is played. */
export class ScreenLock {
  #lock = null;
  #wanted = false;

  async set(wanted) {
    this.#wanted = wanted;
    try {
      if (wanted && !this.#lock && navigator.wakeLock) {
        const lock = await navigator.wakeLock.request('screen');
        lock.addEventListener('release', () => { if (this.#lock === lock) this.#lock = null; });
        this.#lock = lock;
      }
      if (!this.#wanted && this.#lock) {
        const lock = this.#lock;
        this.#lock = null;
        await lock.release();
      }
    } catch {
      // Not allowed, for example with a low battery. The game works without it.
    }
  }
}

/** On a phone held sideways the buttons stand in a column at the right, under the thumb. This is its width with margins, otherwise 0. The same rule is in main.css. */
const sideways = window.matchMedia('(max-height: 480px) and (orientation: landscape)');
export const sideColumn = () => (sideways.matches ? 268 : 0);

/** A phone held sideways has little height, and the bars of the browser take a part of it. iPhones do not offer this. */
export function fillScreen() {
  if (sideColumn() && isPhone() && document.fullscreenEnabled && !document.fullscreenElement) document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
}
