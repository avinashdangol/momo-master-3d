import { RIDE_IDS } from '../data/rides.js';
import { button, h } from './dom.js';
import { t } from './i18n.js';

/** How far the ball of the joystick can be moved, as a share of half its width, and how much of that does nothing. */
const REACH = 0.56;
const STILL = 0.16;
/** Keys and buttons: [right, ahead, turn]. */
const KEYS = {
  KeyW: [0, 1, 0], ArrowUp: [0, 1, 0], KeyS: [0, -1, 0], ArrowDown: [0, -1, 0], KeyA: [-1, 0, 0], ArrowLeft: [-1, 0, 0], KeyD: [1, 0, 0], ArrowRight: [1, 0, 0],
  Go: [0, 1, 0], Brake: [0, -1, 0],
};
/** Who holds Go this long, in milliseconds, starts to run. */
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

/** What is on screen during a break, and how the player moves: keys and mouse, or a joystick on the left and Go on the right. */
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
    this.#createStick();
    this.veil = h('div', { class: 'veil' });
    this.element = h('div', { class: 'walk' },
      h('div', { class: 'walk-top' }, h('div', { class: 'walk-where' }, this.guide, this.place), h('div', { class: 'button-row' }, this.rideButton, this.back, button(t('hud.pause'), pause, 'button small'))),
      this.hint, this.ring,
      h('div', { class: 'pad' }, this.#padButton('Brake', 'back'), this.#padButton('Go', 'go')),
      h('div', { class: 'walk-enter' }, this.act), this.#createPicker(ride), this.veil);
    this.element.hidden = true;
  }

  /** The picture fades out and in again while the boat is on its way. */
  sail() {
    this.veil.classList.remove('sailing');
    void this.veil.offsetWidth;
    this.veil.classList.add('sailing');
  }

  /** A grey disc with a ball: up and down to go, left and right to turn. Keys do the same, so screen readers skip it. */
  #createStick() {
    this.knob = h('i');
    this.ring = h('div', { class: 'walk-stick', 'aria-hidden': 'true' }, ...['up', 'right', 'down', 'left'].map((side) => h('b', { class: side })), this.knob);
    let finger = null;
    const move = ({ clientX, clientY }) => {
      const { left, top, width } = this.ring.getBoundingClientRect(), half = width / 2;
      this.#move((clientX - left - half) / (half * REACH), (clientY - top - half) / (half * REACH));
    };
    this.ring.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      if (finger !== null) return;
      finger = event.pointerId;
      this.ring.setPointerCapture?.(finger);
      this.ring.classList.add('held');
      move(event);
    });
    this.ring.addEventListener('pointermove', (event) => { if (event.pointerId === finger && this.ring.classList.contains('held')) move(event); });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      this.ring.addEventListener(type, (event) => {
        if (event.pointerId !== finger) return;
        finger = null;
        this.ring.classList.remove('held');
        this.#move(0, 0);
      });
    }
    this.ring.addEventListener('contextmenu', (event) => event.preventDefault());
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
    const element = h('button', { type: 'button', class: `pad-button pad-${name}`, 'aria-label': t(`pad.${name}`) }, picture(ARROW), h('span', { 'aria-hidden': 'true', text: t(`pad.${name}.short`) }));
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
    let right = 0, ahead = 0 - this.stick.y, turn = this.stick.x;
    for (const code of this.held) {
      const [x, y, z] = KEYS[code] ?? [0, 0, 0];
      right += x;
      ahead += y;
      turn += z;
    }
    const run = this.held.has('ShiftLeft') || this.held.has('ShiftRight') || -this.stick.y > 0.92 || (this.held.has('Go') && performance.now() - this.goingSince > RUN_AFTER);
    return { right, ahead: Math.max(-1, Math.min(1, ahead)), turn: Math.max(-1, Math.min(1, turn)), run };
  }

  key(code, down) {
    if (!(code in KEYS) && !code.startsWith('Shift')) return false;
    if (down && code === 'Go' && !this.held.has(code)) this.goingSince = performance.now();
    if (down) this.held.add(code);
    else this.held.delete(code);
    return true;
  }

  release() {
    this.held.clear();
    this.fingers?.clear();
    this.#move(0, 0);
    this.element.querySelectorAll('.held').forEach((element) => element.classList.remove('held'));
  }

  /** Listens on the 3D picture: dragging looks around. */
  listen(canvas, active) {
    this.fingers = new Map();
    canvas.addEventListener('pointerdown', ({ pointerId, clientX, clientY }) => {
      if (!active()) return;
      this.fingers.set(pointerId, { x: clientX, y: clientY });
      canvas.setPointerCapture?.(pointerId);
    });
    canvas.addEventListener('pointermove', ({ pointerId, clientX, clientY }) => {
      const finger = this.fingers.get(pointerId);
      if (!finger || !active()) return;
      this.lookAround(clientX - finger.x, clientY - finger.y);
      [finger.x, finger.y] = [clientX, clientY];
    });
    const end = ({ pointerId }) => this.fingers.delete(pointerId);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    window.addEventListener('blur', () => this.release());
  }

  /** Where the ball is, from -1 to 1. Close to the middle or to a straight line counts as exactly there. */
  #move(x, y) {
    const size = Math.max(1, Math.hypot(x, y)), clear = (value) => (Math.abs(value) < STILL ? 0 : value);
    this.knob.style.translate = `${(x / size) * REACH * 50}cqw ${(y / size) * REACH * 50}cqw`;
    this.stick = { x: clear(x / size), y: clear(y / size) };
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
    this.rideButton.hidden = mode === 'sit' || this.onFoot;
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
