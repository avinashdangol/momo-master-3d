import * as THREE from 'three';
import { SIGNS } from '../../data/basantapur.js';
import { seededRandom } from '../textures.js';

/**
 * All surfaces of Basantapur in one stack of pictures. Every corner of a wall or roof says which
 * picture it uses, so a whole block of houses is a single job for the graphics card.
 * The see-through part of each picture is used differently here: it marks what glows at night.
 */
const shade = (h, s, l) => `hsl(${h} ${s}% ${l}%)`;

/** Fills the picture with rows of bricks. Colours repeat at the edges, so there is no seam. */
function bricks(ctx, size, random, { rows, columns, joint, color, gap = 3 }) {
  ctx.fillStyle = joint;
  ctx.fillRect(0, 0, size, size);
  const width = size / columns, height = size / rows;
  for (let row = 0; row < rows; row++) {
    const tones = Array.from({ length: columns }, () => random());
    for (let column = -1; column <= columns; column++) {
      ctx.fillStyle = color(tones[(column + columns) % columns]);
      ctx.fillRect((column + (row % 2) / 2) * width + gap / 2, row * height + gap / 2, width - gap, height - gap);
    }
  }
}

function speckle(ctx, size, random, count, color, reach = 2) {
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) ctx.fillRect(random() * size, random() * size, 1 + random() * reach, 1 + random() * reach);
}

function wood(ctx, size, random, [x, y, width, height], hue = 20, light = 25) {
  ctx.fillStyle = shade(hue, 42, light);
  ctx.fillRect(x, y, width, height);
  const lines = Math.round((width + height) / 14);
  for (let i = 0; i < lines; i++) {
    ctx.fillStyle = `rgba(${random() < 0.5 ? '20, 8, 2' : '190, 120, 70'}, ${0.06 + random() * 0.12})`;
    if (height > width) ctx.fillRect(x + random() * width, y, 1 + random() * 2, height);
    else ctx.fillRect(x, y + random() * height, width, 1 + random() * 2);
  }
}

/** A raised frame: light from above, dark below. */
function bevel(ctx, x, y, width, height, line = 5) {
  ctx.fillStyle = 'rgba(255, 190, 120, 0.28)';
  ctx.fillRect(x, y, width, line);
  ctx.fillRect(x, y, line, height);
  ctx.fillStyle = 'rgba(15, 5, 0, 0.5)';
  ctx.fillRect(x, y + height - line, width, line);
  ctx.fillRect(x + width - line, y, line, height);
}

/** A row of small carved squares, circles and teeth, as on Newar cornices. */
function carving(ctx, y, height, size, count) {
  const step = size / count;
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = 'rgba(15, 5, 0, 0.45)';
    ctx.fillRect(i * step + step * 0.12, y + height * 0.12, step * 0.76, height * 0.76);
    ctx.fillStyle = shade(22, 42, 38);
    ctx.beginPath();
    ctx.arc((i + 0.5) * step, y + height / 2, Math.min(step, height) * 0.27, 0, 7);
    ctx.fill();
  }
}

/** Carved lattice in front of whatever is there already. */
function lattice(ctx, [x, y, width, height], step) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();
  ctx.strokeStyle = shade(22, 42, 27);
  ctx.lineWidth = step * 0.36;
  for (let i = -height; i < width + height; i += step) {
    ctx.beginPath();
    ctx.moveTo(x + i, y);
    ctx.lineTo(x + i + height, y + height);
    ctx.moveTo(x + i, y + height);
    ctx.lineTo(x + i + height, y);
    ctx.stroke();
  }
  ctx.restore();
}

/** In this order. The names are used everywhere else. */
const PAINTERS = {
  brick: (ctx, size, random) => bricks(ctx, size, random, {
    rows: 16, columns: 5, joint: shade(22, 22, 40), color: (tone) => shade(13 + tone * 7, 40 + tone * 8, 43 + tone * 9),
  }),
  /** Older, darker and uneven. */
  oldBrick: (ctx, size, random) => {
    bricks(ctx, size, random, { rows: 16, columns: 5, joint: shade(24, 20, 36), color: (tone) => shade(14 + tone * 12, 26 + tone * 12, 37 + tone * 14) });
    speckle(ctx, size, random, 700, 'rgba(30, 20, 15, 0.25)', 5);
  },
  plaster: (ctx, size, random) => {
    ctx.fillStyle = '#e9e4d8';
    ctx.fillRect(0, 0, size, size);
    speckle(ctx, size, random, 1500, 'rgba(110, 90, 70, 0.07)', 6);
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = `rgba(90, 75, 60, ${0.03 + random() * 0.05})`;
      ctx.fillRect(random() * size, 0, 4 + random() * 16, size);
    }
  },
  wood: (ctx, size, random) => {
    for (let i = 0; i < 4; i++) wood(ctx, size, random, [0, (i * size) / 4, size, size / 4 - 3], 21, 24 + random() * 5);
  },
  /** Small clay roof tiles, which are called jhingati. */
  roof: (ctx, size, random) => {
    const rows = 10, columns = 14, height = size / rows, width = size / columns;
    ctx.fillStyle = shade(14, 34, 17);
    ctx.fillRect(0, 0, size, size);
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const tone = random();
        ctx.fillStyle = shade(14 + tone * 9, 36 + tone * 8, 38 + tone * 11);
        ctx.fillRect(column * width + 1, row * height, width - 2.5, height - 5);
        ctx.fillStyle = 'rgba(255, 200, 160, 0.13)';
        ctx.fillRect(column * width + 1, row * height, width * 0.35, height - 5);
      }
    }
    speckle(ctx, size, random, 120, 'rgba(70, 85, 45, 0.3)', 7);
  },
  /** The carved window of old Newar houses, with its wide frame. */
  window: (ctx, size, random, glow) => {
    wood(ctx, size, random, [0, 0, size, size], 20, 23);
    carving(ctx, size * 0.02, size * 0.09, size, 11);
    carving(ctx, size * 0.89, size * 0.09, size, 11);
    wood(ctx, size, random, [0.15 * size, size * 0.13, 0.7 * size, size * 0.74], 22, 31);
    bevel(ctx, 0.15 * size, size * 0.13, 0.7 * size, size * 0.74, 7);
    const panes = [0.23, 0.52].map((x) => [size * x, size * 0.2, size * 0.25, size * 0.6]);
    // Both at once: light is measured when it is painted, before the carving covers it.
    glow(() => {
      ctx.fillStyle = '#6a3c1c';
      for (const pane of panes) ctx.fillRect(...pane);
    });
    for (const pane of panes) lattice(ctx, pane, size / 15);
    for (const x of [0.03, 0.88]) for (let y = 0.15; y < 0.85; y += 0.12) {
      ctx.fillStyle = shade(24, 42, 36);
      ctx.beginPath();
      ctx.arc((x + 0.045) * size, (y + 0.05) * size, size * 0.033, 0, 7);
      ctx.fill();
    }
  },
  /** A simple newer window with shutters and glass. */
  plainWindow: (ctx, size, random, glow) => {
    wood(ctx, size, random, [0, 0, size, size], 24, 33);
    glow(() => {
      const sky = ctx.createLinearGradient(0, 0, size, size);
      sky.addColorStop(0, '#54666e');
      sky.addColorStop(1, '#2a3338');
      ctx.fillStyle = sky;
      ctx.fillRect(size * 0.1, size * 0.1, size * 0.8, size * 0.8);
    });
    for (const x of [0.1, 0.46, 0.84]) wood(ctx, size, random, [x * size, 0, size * 0.07, size], 24, 36);
    wood(ctx, size, random, [0, size * 0.33, size, size * 0.06], 24, 36);
    bevel(ctx, 0, 0, size, size, 8);
  },
  door: (ctx, size, random) => {
    wood(ctx, size, random, [0, 0, size, size], 19, 20);
    carving(ctx, size * 0.01, size * 0.08, size, 12);
    for (const x of [0.13, 0.51]) {
      wood(ctx, size, random, [x * size, size * 0.12, size * 0.36, size * 0.88], 21, 29);
      bevel(ctx, x * size, size * 0.12, size * 0.36, size * 0.88, 6);
      for (const y of [0.19, 0.46, 0.73]) bevel(ctx, (x + 0.06) * size, y * size, size * 0.24, size * 0.2, 5);
    }
    ctx.fillStyle = '#c9a04c';
    for (const x of [0.455, 0.545]) {
      ctx.beginPath();
      ctx.arc(x * size, size * 0.58, size * 0.018, 0, 7);
      ctx.fill();
    }
  },
  /** An open shop: shelves with colourful goods, lit from inside. */
  shop: (ctx, size, random, glow) => {
    glow(() => {
      const light = ctx.createLinearGradient(0, 0, 0, size);
      light.addColorStop(0, '#c98a4a');
      light.addColorStop(1, '#5d3a22');
      ctx.fillStyle = light;
      ctx.fillRect(0, 0, size, size);
      for (const y of [0.3, 0.52, 0.74]) {
        for (let x = 0.07; x < 0.9; x += 0.035 + random() * 0.05) {
          const width = 0.03 + random() * 0.045, height = 0.07 + random() * 0.1;
          ctx.fillStyle = shade([4, 18, 42, 160, 205, 330][Math.floor(random() * 6)], 46, 34 + random() * 24);
          ctx.fillRect(x * size, (y - height) * size, width * size, height * size);
        }
      }
    });
    for (const y of [0.3, 0.52, 0.74]) wood(ctx, size, random, [0, y * size, size, size * 0.022], 22, 30);
    wood(ctx, size, random, [0, size * 0.8, size, size * 0.2], 21, 30);
    bevel(ctx, 0, size * 0.8, size, size * 0.2, 6);
    for (const x of [0, 0.95]) wood(ctx, size, random, [x * size, 0, size * 0.05, size], 20, 23);
    wood(ctx, size, random, [0, 0, size, size * 0.06], 20, 23);
  },
  stone: (ctx, size, random) => {
    bricks(ctx, size, random, { rows: 6, columns: 4, joint: shade(28, 9, 30), color: (tone) => shade(28 + tone * 12, 9, 47 + tone * 12), gap: 4 });
    speckle(ctx, size, random, 1400, 'rgba(50, 42, 35, 0.14)', 4);
  },
  /** Painted boards above the shops, eight in one picture. */
  signs: (ctx, size) => {
    const height = size / SIGNS.length;
    SIGNS.forEach(({ text, back, front }, i) => {
      ctx.fillStyle = back;
      ctx.fillRect(0, i * height, size, height);
      ctx.strokeStyle = front;
      ctx.lineWidth = size / 170;
      ctx.strokeRect(size * 0.012, i * height + height * 0.1, size * 0.976, height * 0.8);
      ctx.fillStyle = front;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${height * 0.52}px "Nirmala UI", "Noto Sans Devanagari", "Trebuchet MS", sans-serif`;
      ctx.fillText(text, size / 2, (i + 0.54) * height, size * 0.92);
    });
  },
  /** Bricks on edge, laid as in the lanes of the old town. */
  lane: (ctx, size, random) => {
    ctx.fillStyle = shade(20, 16, 25);
    ctx.fillRect(0, 0, size, size);
    const unit = size / 16;
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x += 1) {
      const across = (Math.floor(x / 4) + Math.floor(y / 4)) % 2 === 0;
      if (across ? x % 4 : y % 4) continue;
      const tone = random();
      ctx.fillStyle = shade(16 + tone * 10, 24 + tone * 6, 40 + tone * 7);
      ctx.fillRect(x * unit + 1, y * unit + 1, (across ? 4 : 1) * unit - 2, (across ? 1 : 4) * unit - 2);
    }
  },
  /** A band of carved wood between two floors. */
  cornice: (ctx, size, random) => {
    wood(ctx, size, random, [0, 0, size, size], 20, 24);
    carving(ctx, 0, size * 0.3, size, 12);
    for (let i = 0; i < 24; i++) {
      ctx.fillStyle = i % 2 ? shade(22, 40, 34) : shade(20, 45, 15);
      ctx.fillRect((i * size) / 24, size * 0.36, size / 24, size * 0.22);
    }
    carving(ctx, size * 0.64, size * 0.34, size, 8);
  },
  /** Gilded copper, for the tops of the temples. */
  gold: (ctx, size, random) => {
    ctx.fillStyle = '#d3a137';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = 'rgba(95, 55, 5, 0.4)';
      ctx.fillRect(0, (i * size) / 8, size, 4);
      ctx.fillStyle = 'rgba(255, 240, 180, 0.25)';
      ctx.fillRect(0, (i * size) / 8 + 5, size, 5);
    }
    speckle(ctx, size, random, 500, 'rgba(70, 45, 10, 0.2)', 6);
  },
  /** A tall window between white half columns, as on Gaddi Baithak. */
  grand: (ctx, size, random, glow) => {
    ctx.fillStyle = '#ece8dd';
    ctx.fillRect(0, 0, size, size);
    speckle(ctx, size, random, 500, 'rgba(110, 95, 75, 0.07)', 6);
    ctx.fillStyle = '#fbf8ef';
    ctx.fillRect(0, 0, size, size * 0.07);
    for (const x of [0, 0.86]) {
      const round = ctx.createLinearGradient(x * size, 0, (x + 0.14) * size, 0);
      round.addColorStop(0, '#cfc8b8');
      round.addColorStop(0.4, '#fffdf6');
      round.addColorStop(1, '#bdb5a4');
      ctx.fillStyle = round;
      ctx.fillRect(x * size, size * 0.07, size * 0.14, size);
    }
    ctx.fillStyle = '#cdc5b3';
    ctx.fillRect(size * 0.24, size * 0.16, size * 0.52, size * 0.84);
    glow(() => {
      ctx.fillStyle = '#3f4f50';
      ctx.beginPath();
      ctx.arc(size / 2, size * 0.42, size * 0.2, Math.PI, 0);
      ctx.lineTo(size * 0.7, size * 0.9);
      ctx.lineTo(size * 0.3, size * 0.9);
      ctx.fill();
    });
    ctx.strokeStyle = '#f3efe4';
    ctx.lineWidth = size * 0.014;
    for (const x of [0.4, 0.5, 0.6]) {
      ctx.beginPath();
      ctx.moveTo(x * size, size * 0.24);
      ctx.lineTo(x * size, size * 0.9);
      ctx.stroke();
    }
    for (const y of [0.44, 0.6, 0.76]) {
      ctx.beginPath();
      ctx.moveTo(size * 0.3, y * size);
      ctx.lineTo(size * 0.7, y * size);
      ctx.stroke();
    }
  },
  /** Plain white. The colour comes from the corners of the shape. */
  plain: (ctx, size) => {
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, size, size);
  },

  // For the wide city around the square: a wall with its windows or shops is one picture there.
  /** Two windows wide and one floor high. */
  oldFront: (ctx, size, random, glow) => {
    bricks(ctx, size, random, { rows: 24, columns: 15, joint: shade(24, 20, 36), color: (tone) => shade(14 + tone * 10, 32 + tone * 10, 39 + tone * 11), gap: 2 });
    for (const x of [0.13, 0.63]) part(ctx, size, [x, 0.17, 0.24, 0.52], () => PAINTERS.window(ctx, size, random, glow));
    wood(ctx, size, random, [0, size * 0.93, size, size * 0.07], 20, 26);
    for (const x of [0.1, 0.6]) for (const y of [0.13, 0.69]) wood(ctx, size, random, [x * size, y * size, size * 0.3, size * 0.045], 21, 30);
  },
  newFront: (ctx, size, random, glow) => {
    PAINTERS.plaster(ctx, size, random);
    for (const x of [0.11, 0.61]) {
      part(ctx, size, [x, 0.2, 0.28, 0.48], () => PAINTERS.plainWindow(ctx, size, random, glow));
      ctx.fillStyle = 'rgba(60, 50, 40, 0.35)';
      ctx.fillRect((x - 0.02) * size, size * 0.68, size * 0.32, size * 0.035);
      ctx.fillStyle = '#f4f0e6';
      ctx.fillRect((x - 0.03) * size, size * 0.165, size * 0.34, size * 0.03);
    }
    ctx.fillStyle = 'rgba(70, 60, 50, 0.3)';
    ctx.fillRect(0, size * 0.955, size, size * 0.045);
  },
  /** Four bays of a shopping street: open shops, a shutter and a house door, with painted boards above. */
  shopFront: (ctx, size, random, glow) => {
    PAINTERS.plaster(ctx, size, random);
    ctx.fillStyle = 'rgba(90, 50, 35, 0.45)';
    ctx.fillRect(0, 0, size, size);
    [[0.015, 'shop'], [0.265, 'shutter'], [0.515, 'shop'], [0.79, 'door']].forEach(([x, what], i) => {
      const width = what === 'door' ? 0.17 : 0.22;
      if (what === 'shutter') {
        for (let y = 0.27; y < 1; y += 0.03) {
          ctx.fillStyle = shade(200, 16, 42 + ((y * 100) % 2) * 5);
          ctx.fillRect(x * size, y * size, width * size, size * 0.026);
        }
      } else part(ctx, size, [x, 0.27, width, 0.73], () => PAINTERS[what](ctx, size, random, glow));
      if (what === 'door') return;
      const { text, back, front } = SIGNS[i * 2 + 1];
      ctx.fillStyle = back;
      ctx.fillRect(x * size, size * 0.1, width * size, size * 0.14);
      ctx.fillStyle = front;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${size * 0.05}px "Nirmala UI", "Noto Sans Devanagari", "Trebuchet MS", sans-serif`;
      ctx.fillText(text, (x + width / 2) * size, size * 0.172, width * size * 0.9);
    });
  },
  /** Boards above the food stalls, in the order of FOODS in data/food.js. */
  foodSigns: (ctx, size) => {
    [['दालभात  ·  DAL BHAT', '#7d2420', '#ffe9b8'], ['चिया  ·  TEA', '#274a3a', '#f2dca0'], ['चटपटे  ·  CHATPATE', '#b5772a', '#2b1508'], ['पानीपुरी  ·  PANI PURI', '#23355c', '#f4e9d2']].forEach(([text, back, front], i) => {
      ctx.fillStyle = back;
      ctx.fillRect(0, (i * size) / 4, size, size / 4);
      ctx.fillStyle = front;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      // The board is almost seven times as wide as it is high.
      ctx.save();
      ctx.translate(size / 2, ((i + 0.55) * size) / 4);
      ctx.scale(1, 1.66);
      ctx.font = `700 ${size * 0.082}px "Nirmala UI", "Noto Sans Devanagari", "Trebuchet MS", sans-serif`;
      ctx.fillText(text, 0, 0, size * 0.94);
      ctx.restore();
    });
  },
  /** The golden face of the stupa of Swayambhu: eyes, brows, and the Nepali number one, which stands for unity. */
  eyes: (ctx, size, random) => {
    PAINTERS.gold(ctx, size, random);
    ctx.fillStyle = 'rgba(226, 178, 66, 0.75)';
    ctx.fillRect(0, 0, size, size);
    ctx.lineCap = 'round';
    for (const side of [-1, 1]) {
      const at = (x, y) => [size * (0.5 + side * x), size * y];
      const shape = (...[from, ...curves]) => { ctx.beginPath(); ctx.moveTo(...at(...from)); for (const [a, b, c] of curves) ctx.bezierCurveTo(...at(...a), ...at(...b), ...at(...c)); };
      shape([0.08, 0.5], [[0.16, 0.4], [0.32, 0.38], [0.43, 0.44]], [[0.36, 0.52], [0.2, 0.56], [0.08, 0.5]]);
      ctx.fillStyle = '#f7f1e2';
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#2c5aa0';
      ctx.beginPath();
      ctx.arc(...at(0.25, 0.44), size * 0.065, 0, 7);
      ctx.fill();
      ctx.fillStyle = '#14100e';
      ctx.beginPath();
      ctx.arc(...at(0.25, 0.44), size * 0.03, 0, 7);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = '#1c1512';
      ctx.lineWidth = size * 0.022;
      shape([0.08, 0.5], [[0.16, 0.4], [0.32, 0.38], [0.43, 0.44]]);
      ctx.stroke();
      ctx.lineWidth = size * 0.03;
      shape([0.06, 0.34], [[0.16, 0.22], [0.34, 0.22], [0.46, 0.32]]);
      ctx.stroke();
    }
    ctx.strokeStyle = '#b3231c';
    ctx.lineWidth = size * 0.028;
    ctx.beginPath();
    ctx.arc(size * 0.5, size * 0.63, size * 0.05, 0.6, 5.6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(size * 0.54, size * 0.6);
    ctx.quadraticCurveTo(size * 0.56, size * 0.76, size * 0.47, size * 0.84);
    ctx.stroke();
  },
  asphalt: (ctx, size, random) => {
    ctx.fillStyle = shade(220, 4, 31);
    ctx.fillRect(0, 0, size, size);
    for (const light of [22, 38, 44]) speckle(ctx, size, random, 1500, `hsla(220, 5%, ${light}%, 0.5)`, 3);
  },
  /** Trodden earth and dust between houses and road. */
  dust: (ctx, size, random) => {
    ctx.fillStyle = shade(32, 13, 50);
    ctx.fillRect(0, 0, size, size);
    for (const [hue, light] of [[30, 41], [36, 58], [25, 47]]) speckle(ctx, size, random, 1300, `hsla(${hue}, 15%, ${light}%, 0.45)`, 5);
  },
  grass: (ctx, size, random) => {
    ctx.fillStyle = shade(88, 32, 34);
    ctx.fillRect(0, 0, size, size);
    for (const [hue, light] of [[95, 27], [80, 42], [70, 38]]) speckle(ctx, size, random, 2200, `hsla(${hue}, 36%, ${light}%, 0.5)`, 4);
  },
  water: (ctx, size, random) => {
    ctx.fillStyle = shade(178, 24, 33);
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 130; i++) {
      ctx.fillStyle = `hsla(185, 30%, ${random() < 0.5 ? 26 : 48}%, 0.25)`;
      ctx.fillRect(random() * size, random() * size, size * (0.05 + random() * 0.15), 2 + random() * 3);
    }
  },
};

/** Paints a smaller picture into a part of a larger one. */
function part(ctx, size, [x, y, width, height], paint) {
  ctx.save();
  ctx.translate(x * size, y * size);
  ctx.scale(width, height);
  paint();
  ctx.restore();
}

export const TILE = Object.fromEntries(Object.keys(PAINTERS).map((name, index) => [name, index]));
/** How many metres one picture covers. Pictures of whole things, such as windows, are not listed. */
export const METRES = { brick: 1.7, oldBrick: 1.7, plaster: 4, wood: 1.6, roof: 2.4, stone: 2.6, lane: 1.5, cornice: 1.6, gold: 1.2, plain: 1, asphalt: 7, dust: 6, grass: 7, water: 12 };

/** Paints everything once. `pause` lets the page react in between. */
export async function createTiles(size, pause) {
  const names = Object.keys(PAINTERS);
  const data = new Uint8Array(size * size * 4 * names.length);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const mask = document.createElement('canvas');
  mask.width = mask.height = size;
  const maskContext = mask.getContext('2d', { willReadFrequently: true });
  for (const [layer, name] of names.entries()) {
    const random = seededRandom(layer * 37 + 11);
    maskContext.clearRect(0, 0, size, size);
    let glows = false;
    // What is painted inside `glow` shines at night, as long as nothing is painted over it later.
    PAINTERS[name](ctx, size, random, (paint) => {
      glows = true;
      paint();
      maskContext.drawImage(canvas, 0, 0);
    });
    const pixels = ctx.getImageData(0, 0, size, size).data;
    const seen = glows ? maskContext.getImageData(0, 0, size, size).data : null;
    const [from, lit] = [layer * size * size * 4, GLOWING[name]];
    for (let y = 0; y < size; y++) {
      // The graphics card counts rows from below.
      const row = (size - 1 - y) * size * 4;
      for (let i = 0; i < size * 4; i += 4) {
        const source = y * size * 4 + i, target = from + row + i;
        data[target] = pixels[source];
        data[target + 1] = pixels[source + 1];
        data[target + 2] = pixels[source + 2];
        const same = seen && lit((i / 4) / size, y / size) && Math.abs(seen[source] - pixels[source]) + Math.abs(seen[source + 1] - pixels[source + 1]) < 6;
        data[target + 3] = same ? 0 : 255;
      }
    }
    await pause?.();
  }
  const texture = new THREE.DataArrayTexture(data, size, size, names.length);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/** Where in a picture light can come from. */
const inside = (left, top, right, bottom) => (x, y) => x > left && x < right && y > top && y < bottom;
const GLOWING = {
  oldFront: () => true, newFront: () => true, shopFront: () => true,
  window: inside(0.23, 0.2, 0.77, 0.8), plainWindow: inside(0.1, 0.1, 0.9, 0.9), shop: inside(0.05, 0.06, 0.95, 0.8), grand: inside(0.3, 0.2, 0.7, 0.9),
};

/** One material for the whole town. Its light follows the time of day, like every other window. */
export function createTownMaterial(tiles) {
  const material = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0xffa648, emissiveIntensity: 0.3 });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.tiles = { value: tiles };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float layer;\nattribute vec2 place;\nvarying vec2 vPlace;\nflat varying float vLayer;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPlace = place;\nvLayer = layer;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform mediump sampler2DArray tiles;\nvarying vec2 vPlace;\nflat varying float vLayer;')
      .replace('#include <map_fragment>', 'vec4 tile = texture(tiles, vec3(vPlace, vLayer));\ndiffuseColor.rgb *= tile.rgb;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= (1.0 - tile.a) * (0.35 + tile.rgb);');
  };
  return material;
}

let shared = null;
/** The painted surfaces are the same in every town, so they are made only once. */
export function townMaterial(size, pause) {
  shared ??= createTiles(size, pause).then((tiles) => Object.assign(createTownMaterial(tiles), { userData: { tiles } }));
  return shared;
}
