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

/** The page around the game: its own page on a computer, and the page with the turned frame on a phone, see turnedFrame.js. */
export const isFramed = window.parent !== window && new URLSearchParams(location.search).has('inside');
const shell = isFramed ? window.parent : window;

/** Tells the turned frame whether the game stays in landscape. */
export const LANDSCAPE = 'momo-landscape';
export function keepLandscape(always) {
  if (!isFramed) return;
  shell.dispatchEvent(new CustomEvent(LANDSCAPE, { detail: always }));
  if (!always) shell.screen.orientation?.unlock?.();
}

/** Fills the screen of a phone, because the bars of the browser take a part of its little height. Only works right after a touch. */
export async function fillScreen(landscape) {
  if (!isPhone() || !canFillScreen()) return;
  try {
    if (!shell.document.fullscreenElement) await shell.document.documentElement.requestFullscreen({ navigationUI: 'hide' });
    // Android turns the picture by itself then. Elsewhere the turned frame does it.
    if (landscape) await shell.screen.orientation?.lock?.('landscape');
  } catch {
    // Not every browser allows it. The game works without it.
  }
}

export const canFillScreen = () => Boolean(shell.document.fullscreenEnabled);
export const toggleFullScreen = () => (shell.document.fullscreenElement ? shell.document.exitFullscreen() : shell.document.documentElement.requestFullscreen()).catch(() => {});
