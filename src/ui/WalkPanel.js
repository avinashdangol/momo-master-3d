import { RIDE_IDS } from '../data/rides.js';
import { button, h } from './dom.js';
import { t } from './i18n.js';

const RADIUS = 52;
/** Keys and arrow buttons: [right, ahead, turn]. */
const KEYS = {
  KeyW: [0, 1, 0], ArrowUp: [0, 1, 0], KeyS: [0, -1, 0], ArrowDown: [0, -1, 0], KeyA: [-1, 0, 0], ArrowLeft: [-1, 0, 0], KeyD: [1, 0, 0], ArrowRight: [1, 0, 0],
  PadUp: [0, 1, 0], PadDown: [0, -1, 0], PadLeft: [0, 0, -1], PadRight: [0, 0, 1],
};
/** Who holds the arrow this long, in milliseconds, starts to run. */
const RUN_AFTER = 900;
const ARROW = 'M12 3l8 10h-5v8H9v-8H4z';

const picture = (path) => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), shape = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  shape.setAttribute('d', path);
  svg.append(shape);
  return svg;
};
/** Changes the page only when something is new, because every change costs time. */
const write = (element, text) => { if (element.textContent !== text) element.textContent = text; };

/** What is on screen during a break, and how the player moves: keys and mouse, arrow buttons, or two thumbs. */
export class WalkPanel {
  constructor({ back, pause, look, act, ride, guide }) {
    this.held = new Set();
    this.stick = { x: 0, y: 0 };
    this.lookAround = look;
    this.place = h('strong', { class: 'walk-place' });
    this.arrow = picture(ARROW);
    this.goal = h('span');
    this.guide = h('button', { type: 'button', class: 'button small walk-guide', 'aria-label': t('walk.guide'), on: { click: guide } }, this.arrow, this.goal);
    this.hint = h('p', { class: 'walk-hint' });
    this.act = button('', act, 'button primary');
    this.rideButton = button('', () => (this.riding ? ride(null) : this.choose(true)), 'button small');
    this.back = button('', back, 'button small');
    this.knob = h('i');
    this.ring = h('div', { class: 'walk-stick', 'aria-hidden': 'true' }, this.knob);
    this.element = h('div', { class: 'walk' },
      h('div', { class: 'walk-top' }, h('div', { class: 'walk-where' }, this.guide, this.place), h('div', { class: 'button-row' }, this.rideButton, this.back, button(t('hud.pause'), pause, 'button small'))),
      this.hint, this.ring,
      h('div', { class: 'pad pad-turn' }, this.#padButton('PadLeft', 'left'), this.#padButton('PadRight', 'right')),
      h('div', { class: 'pad pad-go' }, this.#padButton('PadUp', 'up'), this.#padButton('PadDown', 'down')),
      h('div', { class: 'walk-enter' }, this.act), this.#createPicker(ride));
    this.element.hidden = true;
  }

  /** How do you want to go? Also on the keyboard, with the numbers. */
  #createPicker(ride) {
    const choices = [...RIDE_IDS, 'foot'];
    this.choices = choices.map((id, i) => h('button', { type: 'button', class: `ride ride-${id}`, on: { click: () => { this.choose(false); ride(id); } } },
      h('i'), h('strong', { text: t(`ride.${id}`) }), h('span', { text: t(`ride.${id}.text`) }), h('kbd', { text: i + 1 })));
    this.picker = h('div', { class: 'overlay ride-picker', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('ride.title') },
      h('div', { class: 'card' }, h('h2', { text: t('ride.title') }), h('div', { class: 'rides' }, ...this.choices)));
    this.picker.hidden = true;
    return this.picker;
  }

  /** Opens or closes the choice. The vehicle from last time is marked. */
  choose(open, last = this.last) {
    this.last = last;
    this.release();
    this.picker.hidden = !open;
    if (open) this.choices[Math.max(0, RIDE_IDS.indexOf(last))].focus({ preventScroll: true });
    else document.activeElement?.blur();
  }

  /** Somebody who talks with a shopkeeper does not walk. */
  talk(busy) {
    this.busy = busy;
    this.release();
    this.element.classList.toggle('talking', busy);
  }

  get choosing() {
    return !this.picker.hidden;
  }

  #padButton(code, name) {
    const element = h('button', { type: 'button', class: `pad-button pad-${name}`, 'aria-label': t(`pad.${name}`) }, picture(ARROW));
    const hold = (down) => (event) => {
      event.preventDefault();
      if (down) element.setPointerCapture?.(event.pointerId);
      element.classList.toggle('held', down);
      this.key(code, down);
    };
    element.addEventListener('pointerdown', hold(true));
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) element.addEventListener(type, hold(false));
    element.addEventListener('contextmenu', (event) => event.preventDefault());
    return element;
  }

  /** The wish of the player: right, ahead and turn from -1 to 1, and whether to run. */
  get wish() {
    if (this.choosing || this.busy) return { right: 0, ahead: 0, turn: 0, run: false };
    let right = this.stick.x, ahead = -this.stick.y, turn = 0;
    for (const code of this.held) {
      const [x, y, z] = KEYS[code] ?? [0, 0, 0];
      right += x;
      ahead += y;
      turn += z;
    }
    const run = this.held.has('ShiftLeft') || this.held.has('ShiftRight') || Math.hypot(this.stick.x, this.stick.y) > 0.92 || (this.held.has('PadUp') && performance.now() - this.goingSince > RUN_AFTER);
    return { right, ahead: Math.max(-1, Math.min(1, ahead)), turn, run };
  }

  key(code, down) {
    if (!(code in KEYS) && !code.startsWith('Shift')) return false;
    if (down && code === 'PadUp' && !this.held.has(code)) this.goingSince = performance.now();
    if (down) this.held.add(code);
    else this.held.delete(code);
    return true;
  }

  release() {
    this.held.clear();
    this.fingers?.clear();
    this.stick = { x: 0, y: 0 };
    this.ring.classList.remove('visible');
    this.element.querySelectorAll('.held').forEach((element) => element.classList.remove('held'));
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

  /**
   * `mode` is 'walk', 'ride' or 'sit'. `action` is a text for the large button, or null. `goal` is the place the
   * arrow leads to: its name, how far it is, and its direction seen from the player, in radians to the right.
   * `moved` is how long the player has been on the way. After a while nobody needs the hint any more.
   */
  show({ mode, action, place, goal, moved, evening }) {
    this.riding = mode === 'ride';
    if (this.mode !== mode) {
      this.mode = mode;
      this.element.dataset.mode = mode;
      this.hint.replaceChildren(...['keys', 'touch'].map((way) => h('span', { class: `by-${way}`, text: t(`walk.${mode}.${way}`) })));
    }
    this.element.classList.toggle('knows-how', moved > 5 || Boolean(action));
    this.act.hidden = !action;
    if (action) write(this.act, action);
    write(this.rideButton, t(this.riding ? 'ride.off' : 'ride.choose'));
    this.rideButton.hidden = mode === 'sit';
    write(this.back, t(evening ? 'walk.home' : 'walk.back'));
    write(this.place, place ?? '');
    this.place.hidden = !place;
    this.guide.hidden = mode === 'sit' || !goal;
    if (!goal) return;
    write(this.goal, t('walk.goal', { place: goal.name, metres: goal.metres }));
    const degrees = Math.round((goal.direction * 180) / Math.PI / 4) * 4;
    if (degrees !== this.degrees) this.arrow.style.transform = `rotate(${(this.degrees = degrees)}deg)`;
  }
}
