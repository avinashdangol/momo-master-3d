import { button, h } from './dom.js';
import { t } from './i18n.js';

const RADIUS = 52;
const KEYS = { KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };

/** What is on screen during a walk, and how the player moves: keys and mouse, or two thumbs. */
export class WalkPanel {
  constructor({ back, pause, look }) {
    this.held = new Set();
    this.stick = { x: 0, y: 0 };
    this.lookAround = look;
    this.place = h('strong', { class: 'walk-place' });
    this.hint = h('p', { class: 'walk-hint', text: t('walk.keys') });
    this.touchHint = h('p', { class: 'walk-hint walk-touch', text: t('walk.touch') });
    this.enter = button(t('walk.enter'), back, 'button primary');
    this.knob = h('i');
    this.ring = h('div', { class: 'walk-stick', 'aria-hidden': 'true' }, this.knob);
    this.element = h('div', { class: 'walk' },
      h('div', { class: 'walk-top' }, this.place, h('div', { class: 'button-row' }, button(t('walk.back'), back, 'button small'), button(t('hud.pause'), pause, 'button small'))),
      this.hint, this.touchHint, this.ring, h('div', { class: 'walk-enter' }, this.enter));
    this.element.hidden = true;
  }

  /** The wish of the player: right and ahead from -1 to 1, and whether to run. */
  get wish() {
    let right = this.stick.x, ahead = -this.stick.y;
    for (const code of this.held) {
      right += KEYS[code]?.[0] ?? 0;
      ahead += KEYS[code]?.[1] ?? 0;
    }
    const size = Math.hypot(right, ahead);
    return { right, ahead, run: this.held.has('ShiftLeft') || this.held.has('ShiftRight') || Math.hypot(this.stick.x, this.stick.y) > 0.92, moving: size > 0.05 };
  }

  key(code, down) {
    if (!(code in KEYS) && !code.startsWith('Shift')) return false;
    if (down) this.held.add(code);
    else this.held.delete(code);
    return true;
  }

  release() {
    this.held.clear();
    this.fingers?.clear();
    this.stick = { x: 0, y: 0 };
    this.ring.classList.remove('visible');
  }

  /** Listens on the 3D picture. The left half of a touch screen walks, everything else looks around. */
  listen(canvas, active) {
    this.fingers = new Map();
    canvas.addEventListener('pointerdown', (event) => {
      if (!active()) return;
      const walks = event.pointerType !== 'mouse' && event.clientX < window.innerWidth * 0.45 && ![...this.fingers.values()].some((finger) => finger.walks);
      this.fingers.set(event.pointerId, { walks, x: event.clientX, y: event.clientY });
      canvas.setPointerCapture?.(event.pointerId);
      if (!walks) return;
      this.ring.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      this.ring.classList.add('visible');
      this.#move(0, 0);
    });
    canvas.addEventListener('pointermove', (event) => {
      const finger = this.fingers.get(event.pointerId);
      if (!finger || !active()) return;
      const dx = event.clientX - finger.x, dy = event.clientY - finger.y;
      if (finger.walks) return this.#move(dx / RADIUS, dy / RADIUS);
      [finger.x, finger.y] = [event.clientX, event.clientY];
      this.lookAround(dx, dy);
    });
    const end = (event) => {
      const finger = this.fingers.get(event.pointerId);
      this.fingers.delete(event.pointerId);
      if (!finger?.walks) return;
      this.stick = { x: 0, y: 0 };
      this.ring.classList.remove('visible');
    };
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    window.addEventListener('blur', () => this.release());
  }

  #move(x, y) {
    const size = Math.max(1, Math.hypot(x, y));
    this.stick = { x: x / size, y: y / size };
    this.knob.style.transform = `translate(${this.stick.x * RADIUS}px, ${this.stick.y * RADIUS}px)`;
  }

  /** `walked` is how long the player has been walking. After a while nobody needs the hint any more. */
  show(nearStall, place, walked) {
    this.element.classList.toggle('knows-how', walked > 5);
    this.enter.hidden = !nearStall;
    this.place.textContent = place ?? '';
    this.place.hidden = !place;
  }
}
