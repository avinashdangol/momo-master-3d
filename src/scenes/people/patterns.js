import * as THREE from 'three';

/** Woven and printed cloth, drawn by code. The designs are our own, in the manner of Nepalese cloth. */
const SIZE = 128, made = new Map();
const INK = { red: '#b3202c', black: '#211a1e', green: '#1f6b47', orange: '#dd7a24', blue: '#2a5490', gold: '#e6b93c', white: '#fffaf0', pink: '#d8688c' };

const DRAW = {
  /** Small stepped diamonds and zigzags on light cotton. */
  dhaka(c) {
    c.fillStyle = INK.white;
    c.fillRect(0, 0, SIZE, SIZE);
    const step = 8, block = (x, y, colour) => { c.fillStyle = colour; c.fillRect(((x * step) % SIZE + SIZE) % SIZE, ((y * step) % SIZE + SIZE) % SIZE, step, step); };
    for (const [cx, cy, outer, inner] of [[4, 4, INK.red, INK.black], [12, 4, INK.black, INK.orange], [4, 12, INK.green, INK.red], [12, 12, INK.red, INK.green]]) {
      for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) { const far = Math.abs(x) + Math.abs(y); if (far === 3) block(cx + x, cy + y, outer); else if (far < 2) block(cx + x, cy + y, inner); }
    }
    for (let i = 0; i < 16; i++) { block(i, i % 2 ? 0 : 15, INK.black); block(i, i % 2 ? 8 : 7, INK.red); }
  },
  /** Printed flowers on the colour of the cloth. */
  flowers(c) {
    for (const [x, y, colour, size] of [[32, 30, '#ffd166', 9], [96, 94, '#ff9fb2', 9], [96, 28, '#ffe9c9', 6], [30, 96, '#ffe9c9', 6]]) {
      c.fillStyle = '#8fd19e';
      c.beginPath(); c.ellipse(x + size * 1.5, y + size * 1.4, size, size * 0.4, 0.8, 0, 7); c.fill();
      c.fillStyle = colour;
      for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; c.beginPath(); c.arc(x + Math.cos(a) * size, y + Math.sin(a) * size, size * 0.62, 0, 7); c.fill(); }
      c.fillStyle = '#7a1f2b';
      c.beginPath(); c.arc(x, y, size * 0.45, 0, 7); c.fill();
    }
  },
  /** Woven lines across, as on an apron from the mountains. */
  stripes(c) {
    [INK.red, INK.gold, INK.blue, INK.white, INK.green, INK.orange, INK.black, INK.pink].forEach((colour, i) => { c.fillStyle = colour; c.fillRect(0, i * 16, SIZE, 16); });
  },
};

/** How often a pattern is repeated across and down, and the size of the whole picture. */
const LAYOUT = { skirt: [7, 5, 1024, 768], sash: [12, 1, 1024, 128], stole: [8, 1, 1024, 128], waistcoat: [4, 5, 512, 512], apron: [1, 4, 128, 512], topi: [7, 2.4, 1024, 256] };
const css = (colour) => `#${colour.toString(16).padStart(6, '0')}`;

/** A whole piece of cloth: its ground, a pattern, bands and borders. Drawn once and shared, so nobody may throw it away. */
export function createCloth({ colour, pattern, bands, border, kind }) {
  if (typeof document === 'undefined') return null;
  const key = [colour, pattern, bands, border, kind].join(':');
  if (made.has(key)) return made.get(key);
  const [across, down, width, height] = LAYOUT[kind];
  const canvas = Object.assign(document.createElement('canvas'), { width, height }), c = canvas.getContext('2d');
  const box = (fill, x, y, w, h) => { c.fillStyle = fill; c.fillRect(x * width, y * height, w * width, h * height); };
  box(css(colour), 0, 0, 1, 1);
  if (pattern) {
    c.save();
    c.scale(width / (across * SIZE), height / (down * SIZE));
    for (let y = 0; y < down; y++) for (let x = 0; x < across; x++) { c.save(); c.translate(x * SIZE, y * SIZE); DRAW[pattern](c); c.restore(); }
    c.restore();
  }
  bands?.forEach((band, i) => {
    const high = 0.44 / bands.length, y = 0.42 + i * high;
    box(css(band), 0, y, 1, high);
    box('#fffaf0', 0, y, 1, 0.006);
  });
  if (border && kind === 'skirt') {
    box(css(border), 0, 0.91, 1, 0.09);
    box('#f0cf7a', 0, 0.905, 1, 0.007);
    box('#f0cf7a', 0, 0.975, 1, 0.007);
  } else if (border) {
    for (const y of [0, 0.88]) box(css(border), 0, y, 1, 0.12);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  made.set(key, texture);
  return texture;
}
