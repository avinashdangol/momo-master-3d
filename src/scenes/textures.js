import * as THREE from 'three';

/** Repeatable random numbers, so the street looks the same on every visit. */
export function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function canvasTexture(width, height, draw, { repeat = null } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  if (repeat) {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(...repeat);
  }
  return texture;
}

const reliefs = new Map();
/** Calculations for the first picture. They wait until the menu is on screen. */
let waiting = [];

export async function finishReliefs(nextFrame) {
  const work = waiting ?? [];
  waiting = null;
  for (const job of work) {
    job();
    await nextFrame();
  }
}

/**
 * Bumps and shine for a surface, calculated from its picture: bright parts stand out, dark
 * joints lie deeper and are rougher. Textures with the same `name` share one result.
 */
export function relief(name, texture, { depth = 1.5, roughness = [0.75, 1] } = {}) {
  if (!reliefs.has(name)) {
    // Half the size is enough for bumps, and four times quicker to calculate.
    const w = 256, h = 256;
    const small = document.createElement('canvas');
    small.width = w;
    small.height = h;
    const context = small.getContext('2d', { willReadFrequently: true });
    const bright = new Float32Array(w * h), work = waiting ?? [];
    work.push(() => {
      context.drawImage(texture.image, 0, 0, w, h);
      const { data } = context.getImageData(0, 0, w, h);
      for (let i = 0; i < bright.length; i++) bright[i] = (data[i * 4] * 0.3 + data[i * 4 + 1] * 0.6 + data[i * 4 + 2] * 0.1) / 255;
    });
    const at = (x, y) => bright[((y + h) % h) * w + ((x + w) % w)];
    const paint = (write) => {
      const map = canvasTexture(w, h, () => {}, { repeat: [1, 1] });
      map.colorSpace = THREE.NoColorSpace;
      const ctx = map.image.getContext('2d'), image = ctx.createImageData(w, h);
      work.push(() => {
        for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) {
          write(image.data, i, x, y);
          image.data[i + 3] = 255;
        }
        ctx.putImageData(image, 0, 0);
      });
      return map;
    };
    const slope = depth * 3;
    reliefs.set(name, {
      normalMap: paint((out, i, x, y) => {
        const dx = (at(x - 1, y) - at(x + 1, y)) * slope, dy = (at(x, y + 1) - at(x, y - 1)) * slope, length = Math.hypot(dx, dy, 1);
        out[i] = (dx / length) * 127 + 128;
        out[i + 1] = (dy / length) * 127 + 128;
        out[i + 2] = 127 / length + 128;
      }),
      roughnessMap: paint((out, i, x, y) => {
        out[i + 1] = (roughness[1] + (roughness[0] - roughness[1]) * Math.min(1, at(x, y) * 2)) * 255;
      }),
    });
    if (!waiting) work.forEach((job) => job());
  }
  const maps = reliefs.get(name);
  return Object.fromEntries(Object.entries(maps).map(([kind, original]) => {
    const map = original.clone();
    map.repeat.copy(texture.repeat);
    return [kind, map];
  }));
}

/** Fine lines of polished metal. */
export function brushedSteel() {
  const random = seededRandom(73);
  const map = canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#009a00';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 500; i++) {
      ctx.fillStyle = `rgba(0, ${random() < 0.5 ? 90 : 215}, 0, ${0.05 + random() * 0.14})`;
      ctx.fillRect(random() * w - 40, random() * h, 60 + random() * 150, 1);
    }
  }, { repeat: [3, 1] });
  map.colorSpace = THREE.NoColorSpace;
  return map;
}

const shade = (h, s, l) => `hsl(${h} ${s}% ${l}%)`;

export function brickTexture(repeat, hue = 13) {
  const random = seededRandom(7);
  return canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = shade(24, 28, 34);
    ctx.fillRect(0, 0, w, h);
    const rows = 12, columns = 6, bw = w / columns, bh = h / rows;
    for (let row = 0; row < rows; row++) {
      // Brick colours repeat at the edges, so the texture tiles without a visible seam.
      const tones = Array.from({ length: columns }, () => random());
      for (let col = -1; col <= columns; col++) {
        const tone = tones[(col + columns) % columns];
        ctx.fillStyle = shade(hue + tone * 6, 32 + tone * 9, 33 + tone * 9);
        ctx.beginPath();
        ctx.roundRect((col + (row % 2) / 2) * bw + 3, row * bh + 3, bw - 6, bh - 6, 5);
        ctx.fill();
      }
    }
  }, { repeat });
}

export function woodTexture(repeat, planks = 1, lightness = 34) {
  const random = seededRandom(31);
  return canvasTexture(256, 256, (ctx, w, h) => {
    const plankHeight = h / planks;
    for (let p = 0; p < planks; p++) {
      ctx.fillStyle = shade(22, 47, lightness + random() * 6);
      ctx.fillRect(0, p * plankHeight, w, plankHeight);
      for (let i = 0; i < 26 / planks; i++) {
        const y = (p + random()) * plankHeight;
        ctx.strokeStyle = `rgba(50, 24, 10, ${0.08 + random() * 0.16})`;
        ctx.lineWidth = 1 + random() * 2;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(w / 3, y + random() * 8 - 4, (w * 2) / 3, y + random() * 8 - 4, w, y);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(35, 15, 5, 0.65)';
      if (planks > 1) ctx.fillRect(0, p * plankHeight, w, 3);
    }
  }, { repeat });
}

export function pavingTexture(repeat) {
  const random = seededRandom(99);
  return canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = shade(25, 14, 27);
    ctx.fillRect(0, 0, w, h);
    const size = w / 5;
    for (let y = 0; y < 5; y++) {
      for (let x = 0; x < 5; x++) {
        ctx.fillStyle = shade(22 + random() * 12, 15, 41 + random() * 9);
        ctx.beginPath();
        ctx.roundRect(x * size + 3, y * size + 3, size - 6, size - 6, 9);
        ctx.fill();
      }
    }
  }, { repeat });
}

/** Worn asphalt with patches and a few cracks. */
export function asphaltTexture(repeat) {
  const random = seededRandom(57);
  return canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = shade(24, 9, 27);
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) {
      ctx.fillStyle = `rgba(${random() < 0.5 ? '15, 10, 10' : '190, 165, 145'}, ${random() * 0.2})`;
      ctx.fillRect(random() * w, random() * h, 2, 2);
    }
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = `rgba(25, 18, 18, ${0.1 + random() * 0.12})`;
      ctx.beginPath();
      ctx.ellipse(80 + random() * (w - 160), 60 + random() * (h - 120), 30 + random() * 45, 15 + random() * 25, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }, { repeat });
}

export function stripeTexture(colorA, colorB, stripes) {
  return canvasTexture(1024, 64, (ctx, w, h) => {
    for (let i = 0; i < stripes; i++) {
      ctx.fillStyle = i % 2 ? colorB : colorA;
      ctx.fillRect((i * w) / stripes, 0, w / stripes + 1, h);
    }
  });
}

/** Carved wooden lattice. With `glow`, returns only the light coming through the gaps. */
export function latticeTexture(glow = false) {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = glow ? '#ffb347' : '#2a130a';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = glow ? '#000' : '#6d3d22';
    ctx.lineWidth = 13;
    const step = w / 6;
    for (let i = -6; i <= 12; i++) {
      ctx.beginPath();
      ctx.moveTo(i * step, 0);
      ctx.lineTo(i * step + h, h);
      ctx.moveTo(i * step, h);
      ctx.lineTo(i * step + h, 0);
      ctx.stroke();
    }
    if (glow) return;
    ctx.fillStyle = '#9a6035';
    for (let y = 0; y <= 12; y++) {
      for (let x = y % 2; x <= 12; x += 2) {
        ctx.beginPath();
        ctx.arc((x * step) / 2, (y * step) / 2, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
}

/** A sky whose colours can change during the day. Colours go from the top down. */
export function skyTexture() {
  const texture = canvasTexture(4, 256, () => {});
  const context = texture.image.getContext('2d');
  texture.paint = (colors) => {
    const gradient = context.createLinearGradient(0, 0, 0, 256);
    [0, 0.35, 0.6, 1].forEach((stop, i) => gradient.addColorStop(stop, colors[i]));
    context.fillStyle = gradient;
    context.fillRect(0, 0, 4, 256);
    texture.needsUpdate = true;
  };
  return texture;
}

const SIGN_FONT = '"Trebuchet MS", "Nirmala UI", "Noto Sans Devanagari", sans-serif';

/** With `glow`, returns only the letters and the frame, which shine at night. */
export function signTexture(glow = false) {
  return canvasTexture(1024, 256, (ctx, w, h) => {
    ctx.fillStyle = glow ? '#1a0402' : '#8f2417';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#f4b73c';
    ctx.lineWidth = 8;
    ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 32, w - 64, h - 64);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff1d8';
    ctx.font = `bold 92px ${SIGN_FONT}`;
    ctx.fillText('MOMO MASTER', w / 2 + 125, h / 2 + 6);
    ctx.fillStyle = '#f4b73c';
    ctx.font = `bold 108px ${SIGN_FONT}`;
    ctx.fillText('मःमः', 168, h / 2 + 8);
  });
}

/** The board beside the stall. `paint` writes every dish with its price. Dishes that are still locked are dim, with a padlock. */
export function menuBoardTexture() {
  const w = 832, h = 1216;
  const texture = canvasTexture(w, h, () => {});
  // The board is seen from the side and from far away. This keeps small letters crisp.
  texture.anisotropy = 16;
  const ctx = texture.image.getContext('2d');
  const padlock = (x, y) => {
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(x, y - 12, 12, Math.PI, 0);
    ctx.stroke();
    ctx.fillRect(x - 19, y - 12, 38, 29);
  };
  texture.paint = (dishes) => {
    ctx.fillStyle = '#14211a';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#f4b73c';
    ctx.lineWidth = 8;
    ctx.strokeRect(16, 16, w - 32, h - 32);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffc94f';
    ctx.font = `bold 124px ${SIGN_FONT}`;
    ctx.fillText('मेनु', w / 2, 108);
    ctx.fillRect(60, 190, w - 120, 6);
    const line = Math.min(104, (h - 236) / dishes.length);
    dishes.forEach(({ name, price, open, main }, i) => {
      const y = 208 + line * (i + 0.5);
      ctx.font = `bold 61px ${SIGN_FONT}`;
      ctx.textAlign = 'left';
      ctx.fillStyle = !open ? '#8fa396' : main ? '#ffd766' : '#ffffff';
      // Long names are drawn narrower, so they never touch the price.
      ctx.fillText(name, 44, y, w - 270);
      if (open) {
        ctx.textAlign = 'right';
        ctx.fillText(price, w - 44, y);
      } else {
        ctx.fillStyle = ctx.strokeStyle = '#8fa396';
        padlock(w - 76, y);
      }
    });
    texture.needsUpdate = true;
  };
  return texture;
}

export function puffTexture() {
  return canvasTexture(64, 64, (ctx) => {
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.5, 'rgba(255,255,255,0.4)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
  });
}
