import { AREA_KINDS, LANE_KINDS } from '../world/cityFile.js';
import { button, h } from './dom.js';
import { t } from './i18n.js';

const COLORS = { paper: '#efe4cd', house: '#c9a98a', old: '#a8644a', road: '#fffdf6', edge: '#cdbd9f', water: '#8fc0cc', green: '#b5cf9a' };
const WIDE = { trunk: 11, primary: 10, secondary: 9, tertiary: 8, unclassified: 6, residential: 5, living_street: 5, pedestrian: 5, primary_link: 6, secondary_link: 6 };
/** Dots on the map and in the list. */
export const DOTS = { sight: '#7d2420', dalbhat: '#c8401f', tea: '#2b7a5f', chatpate: '#d99114', panipuri: '#33589c', bench: '#8a6bb0', home: '#e0218a', boat: '#2b8fd6' };
const CLOSEST = 3.2, TAP = 9;

/** The map of the city: where the player is, where one can eat, and where home is. */
export class MapPanel {
  /** `go` gets the chosen place, `settle` the place on the map where the player wants to live. */
  constructor({ go, settle, close }) {
    this.actions = { go, settle };
    this.canvas = h('canvas', { class: 'map-view', 'aria-hidden': 'true' });
    this.hint = h('p', { class: 'map-hint', role: 'status' });
    this.list = h('div', { class: 'map-list' });
    this.title = h('h2');
    /** Every city is painted only once. */
    this.pictures = new Map();
    this.homeButton = button('', () => this.#choosing(!this.choosing), 'button small');
    this.element = h('div', { class: 'overlay map', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('walk.guide') },
      h('div', { class: 'card map-card' },
        h('div', { class: 'map-frame' }, this.canvas, this.hint,
          h('div', { class: 'map-zoom' }, ...[['+', 'map.closer', 1.6], ['−', 'map.farther', 1 / 1.6]].map(([text, label, by]) => h('button', { type: 'button', class: 'button small', 'aria-label': t(label), text, on: { click: () => this.#zoom(by) } })))),
        h('div', { class: 'map-side' }, this.title, this.list, h('div', { class: 'button-row' }, this.homeButton, button(t('map.close'), close, 'button small primary')), h('p', { class: 'setting-note', text: t('place.credit') }))));
    this.element.hidden = true;
    this.#listen();
  }

  get open() {
    return !this.element.hidden;
  }

  close() {
    this.element.hidden = true;
  }

  /** `places` are { name, kind, map, metres, goal }, nearest first. `here` is [x, y, direction] on the map. */
  show({ title, city, square, places, here, home }) {
    const first = !this.open;
    Object.assign(this, { city, places, here, home });
    this.element.hidden = false;
    this.title.textContent = title;
    if (!this.pictures.has(city)) this.pictures.set(city, paint(city, square));
    this.picture = this.pictures.get(city);
    if (first) {
      this.at = [here[0], here[1]];
      this.scale = Math.max(0.75, this.canvas.clientWidth / 620);
    }
    this.#choosing(false);
    this.list.replaceChildren(...places.map((place) => h('button', { type: 'button', class: 'map-place', 'aria-pressed': String(Boolean(place.goal)), on: { click: () => this.actions.go(place.target) } },
      h('i', { style: `background:${DOTS[place.kind]}` }), h('strong', { text: place.name }), h('span', { text: t('map.metres', { metres: place.metres }) }))));
    if (first) this.list.firstChild?.focus({ preventScroll: true });
    this.#draw();
  }

  #choosing(on) {
    this.choosing = on;
    this.homeButton.textContent = t(on ? 'map.home.cancel' : this.home ? 'map.home.move' : 'map.home.choose');
    this.hint.textContent = on ? t('map.home.hint') : '';
    this.hint.hidden = !on;
    this.element.classList.toggle('choosing', on);
  }

  #zoom(by) {
    const least = Math.max(this.canvas.clientWidth / this.picture.width, this.canvas.clientHeight / this.picture.height);
    this.scale = Math.min(CLOSEST, Math.max(least, this.scale * by));
    this.#draw();
  }

  #listen() {
    const { canvas } = this, fingers = new Map();
    let moved = 0;
    // The game can be drawn turned by 90 degrees on a phone. Then the numbers inside the frame are still the right ones.
    canvas.addEventListener('pointerdown', (event) => {
      fingers.set(event.pointerId, [event.offsetX, event.offsetY]);
      canvas.setPointerCapture?.(event.pointerId);
      moved = 0;
    });
    canvas.addEventListener('pointermove', (event) => {
      const last = fingers.get(event.pointerId);
      if (!last) return;
      const next = [event.offsetX, event.offsetY], other = [...fingers.entries()].find(([id]) => id !== event.pointerId)?.[1];
      moved += Math.hypot(next[0] - last[0], next[1] - last[1]);
      fingers.set(event.pointerId, next);
      if (other) return this.#zoom(Math.hypot(next[0] - other[0], next[1] - other[1]) / Math.max(1, Math.hypot(last[0] - other[0], last[1] - other[1])));
      this.at = [this.at[0] - (next[0] - last[0]) / this.scale, this.at[1] - (next[1] - last[1]) / this.scale];
      this.#draw();
    });
    canvas.addEventListener('pointerup', (event) => {
      if (fingers.delete(event.pointerId) && moved < TAP) this.#tap(event.offsetX, event.offsetY);
    });
    canvas.addEventListener('pointercancel', (event) => fingers.delete(event.pointerId));
    canvas.addEventListener('wheel', (event) => { event.preventDefault(); this.#zoom(event.deltaY < 0 ? 1.2 : 1 / 1.2); }, { passive: false });
  }

  #tap(px, py) {
    const x = this.at[0] + (px - canvasMiddle(this.canvas)[0]) / this.scale, y = this.at[1] + (py - canvasMiddle(this.canvas)[1]) / this.scale;
    if (this.choosing) return this.actions.settle(x, y);
    const near = this.places.map((place) => [Math.hypot(place.map[0] - x, place.map[1] - y) * this.scale, place]).sort(([a], [b]) => a - b)[0];
    if (near?.[0] < 26) this.actions.go(near[1].target);
  }

  #draw() {
    const { canvas, picture, city, scale } = this, ratio = Math.min(2, window.devicePixelRatio || 1), width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width) return;
    const [west, north, east, south] = city.limits, halfWide = width / 2 / scale, halfHigh = height / 2 / scale, keep = (value, from, to) => (from > to ? (from + to) / 2 : Math.min(to, Math.max(from, value)));
    this.at = [keep(this.at[0], west + halfWide, east - halfWide), keep(this.at[1], north + halfHigh, south - halfHigh)];
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    const ctx = canvas.getContext('2d'), to = ([x, y]) => [(x - this.at[0]) * scale + width / 2, (y - this.at[1]) * scale + height / 2];
    ctx.scale(ratio, ratio);
    ctx.fillStyle = COLORS.paper;
    ctx.fillRect(0, 0, width, height);
    const [left, top] = to([west, north]);
    ctx.drawImage(picture, left, top, picture.width * scale, picture.height * scale);
    ctx.textAlign = 'center';
    for (const { kind, map, name, goal } of [...this.places].reverse()) {
      const [x, y] = to(map), large = kind === 'sight' || kind === 'home';
      if (x < -40 || y < -40 || x > width + 40 || y > height + 40) continue;
      dot(ctx, x, y, large ? 8 : 6, DOTS[kind]);
      if (goal) { ctx.strokeStyle = '#1c120c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 13, 0, 7); ctx.stroke(); }
      if (!large && !goal && scale < 1.6) continue;
      ctx.font = '700 12px "Trebuchet MS", sans-serif';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(255, 252, 240, 0.92)';
      ctx.strokeText(name, x, y - 13);
      ctx.fillStyle = '#2b140c';
      ctx.fillText(name, x, y - 13);
    }
    const [x, y] = to(this.here);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI - this.here[2]);
    ctx.fillStyle = '#1467d8';
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, -13);
    ctx.lineTo(9, 9);
    ctx.lineTo(0, 4);
    ctx.lineTo(-9, 9);
    ctx.closePath();
    ctx.stroke();
    ctx.fill();
    ctx.restore();
  }
}

const canvasMiddle = (canvas) => [canvas.clientWidth / 2, canvas.clientHeight / 2];

function dot(ctx, x, y, radius, color) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 7);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#fff';
  ctx.stroke();
}

/** The whole city once, one pixel for each metre. */
function paint({ limits: [west, north, east, south], lanes, areas, houses }, square) {
  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  canvas.width = east - west;
  canvas.height = south - north;
  ctx.fillStyle = COLORS.paper;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.translate(-west, -north);
  ctx.lineCap = ctx.lineJoin = 'round';
  const line = (points, close) => { points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); if (close) ctx.closePath(); };
  for (const { kind, map } of areas) {
    const name = AREA_KINDS[kind], river = name === 'river';
    ctx.beginPath();
    line(map, !river);
    ctx.fillStyle = ctx.strokeStyle = name === 'green' ? COLORS.green : name === 'island' ? COLORS.paper : COLORS.water;
    ctx.lineWidth = 18;
    if (river) ctx.stroke();
    else ctx.fill();
  }
  for (const [color, more] of [[COLORS.edge, 2.5], [COLORS.road, 0]]) for (const { kind, map } of lanes) {
    ctx.beginPath();
    line(map);
    ctx.strokeStyle = color;
    ctx.lineWidth = (WIDE[LANE_KINDS[kind]] ?? 2) + more;
    ctx.stroke();
  }
  ctx.fillStyle = COLORS.house;
  ctx.beginPath();
  for (const { map } of houses) line(map, true);
  ctx.fill();
  ctx.fillStyle = COLORS.old;
  ctx.beginPath();
  for (const { points } of square) line(Array.from({ length: points.length / 2 }, (_, i) => [points[i * 2], points[i * 2 + 1]]), true);
  ctx.fill();
  return canvas;
}
