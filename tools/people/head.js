import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { SIDES } from '../../src/scenes/people/joints.js';
import { blend, cut, ellipsoid, join, limb, meshShape, reach, wrapShape } from './sculpt.js';

/** The cartoon head, with its centre between the ears: large eyes, round cheeks, a small nose and a mouth that opens. */
const v = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const { smoothstep: smooth, lerp } = THREE.MathUtils;
const bell = (x, width) => Math.exp(-((x / width) ** 2));

export const EYE = { x: 0.0365, y: 0.005, radius: 0.0262 };
const MOUTH = { y: -0.0655, width: 0.0265 };

const clay = blend([
  [ellipsoid(0, 0.038, -0.014, 0.083, 0.087, 0.096)],
  [ellipsoid(0, -0.03, 0.02, 0.07, 0.078, 0.067), 0.05],
  ...SIDES.map((side) => [ellipsoid(side * 0.043, -0.04, 0.046, 0.0265, 0.024, 0.025), 0.03]),
  [ellipsoid(0, -0.096, 0.056, 0.022, 0.015, 0.019), 0.03],
  [limb(v(-0.04, 0.035, 0.072), v(0.04, 0.035, 0.072), 0.008), 0.03],
]);
/** How far forward a shape reaches at this point of the face. */
const frontOf = (shape, x, y) => {
  let z = 0.15;
  while (shape(x, y, z) > 0) z -= 0.0005;
  return z;
};
const EYE_Z = frontOf(clay, EYE.x, EYE.y) - EYE.radius + 0.005;

function headShape() {
  const eyes = SIDES.map((side) => ellipsoid(side * EYE.x, EYE.y, EYE_Z + EYE.radius - 0.006, 0.0235, 0.0205, 0.0125));
  const nose = blend([
    [limb(v(0, 0.0, 0.087), v(0, -0.026, 0.098), 0.0045, 0.0068)],
    [ellipsoid(0, -0.0295, 0.1045, 0.0122, 0.0106, 0.0108), 0.01],
    ...SIDES.map((side) => [ellipsoid(side * 0.0112, -0.0325, 0.095, 0.0068, 0.0065, 0.0085), 0.007]),
  ]);
  const lipZ = frontOf(clay, 0, MOUTH.y), edgeZ = frontOf(clay, 0.024, MOUTH.y);
  const lips = SIDES.flatMap((side) => [
    limb(v(side * 0.0245, MOUTH.y + 0.0005, edgeZ - 0.002), v(side * 0.003, MOUTH.y + 0.0045, lipZ), 0.0018, 0.0034),
    limb(v(side * 0.0225, MOUTH.y - 0.001, edgeZ - 0.002), v(0, MOUTH.y - 0.0055, lipZ), 0.0018, 0.0042),
  ]);
  return (x, y, z) => {
    let d = clay(x, y, z);
    for (const eye of eyes) d = cut(d, eye(x, y, z), 0.004);
    d = join(d, nose(x, y, z), 0.014);
    for (const lip of lips) d = join(d, lip(x, y, z), 0.005);
    return d;
  };
}

/** Each mood moves the same points, so one head can mix them. `move` returns [x, y, z]. */
function morph(geometry, move) {
  const p = geometry.attributes.position, moved = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (z > 0.02) moved.set(move(Math.abs(x), y, Math.sign(x)), i * 3);
  }
  return new THREE.BufferAttribute(moved, 3);
}
const corner = (x, y) => bell(x - MOUTH.width, 0.0145) * bell(y - MOUTH.y, 0.014);
const cheek = (x, y) => bell(x - 0.043, 0.018) * bell(y + 0.034, 0.018);
const MOODS = {
  smile: (x, y, side) => {
    const c = corner(x, y), up = cheek(x, y), lip = bell(x, 0.015) * bell(y - MOUTH.y, 0.011);
    return [side * c * 0.007, c * 0.0105 + up * 0.0045 - lip * 0.0022, up * 0.005 - c * 0.004];
  },
  frown: (x, y, side) => {
    const c = corner(x, y), lip = bell(x, 0.014) * bell(y - MOUTH.y, 0.011);
    return [-side * c * 0.002, -c * 0.0082 + lip * 0.002, lip * 0.0015 - c * 0.001];
  },
  open: (x, y) => {
    const across = Math.max(0, 1 - (x / (MOUTH.width * 1.02)) ** 2), from = y - MOUTH.y;
    const upper = smooth(from, -0.0017, 0.0017), near = from > 0 ? bell(from, 0.013) : bell(from, 0.034);
    const inside = 1 - Math.abs(upper * 2 - 1);
    return [0, Math.sqrt(across) * near * lerp(-0.0185, 0.0045, upper), -Math.min(1, inside * 1.6) * across * 0.02 - (from < -0.012 ? near * across * 0.003 : 0)];
  },
  // Lips pushed forward in a small ring, to blow on hot food.
  blow: (x, y, side) => {
    const near = bell(x, 0.024) * bell(y - MOUTH.y, 0.014);
    return [-side * corner(x, y) * 0.0125, 0, near * 0.0085 + corner(x, y) * 0.003];
  },
};

function paint(geometry) {
  const p = geometry.attributes.position, color = geometry.attributes.color;
  const tint = (i, r, g, b, amount) => color.setXYZ(i,
    color.getX(i) * lerp(1, r, amount), color.getY(i) * lerp(1, g, amount), color.getZ(i) * lerp(1, b, amount));
  for (let i = 0; i < p.count; i++) {
    const x = Math.abs(p.getX(i)), y = p.getY(i), z = p.getZ(i);
    if (z < 0.02) continue;
    const across = x / MOUTH.width, from = y - MOUTH.y;
    if (across < 1.02) {
      const upper = 0.0072 * (1 - Math.min(1, across) ** 1.7), lower = 0.0088 * (1 - Math.min(1, across) ** 2);
      const lips = from > 0 ? 1 - smooth(from, upper - 0.002, upper + 0.0008) : 1 - smooth(-from, lower - 0.002, lower + 0.0008);
      tint(i, 0.9, 0.56, 0.54, lips);
      tint(i, 0.16, 0.045, 0.05, (1 - smooth(Math.abs(from), 0.0009, 0.0019)) * (1 - Math.min(1, across) ** 8));
    }
    tint(i, 1.04, 0.8, 0.77, cheek(x, y) * 0.55);
    tint(i, 1.02, 0.84, 0.81, bell(x, 0.013) * bell(y + 0.031, 0.012) * 0.6);
  }
}

const mirrored = (geometry) => {
  const copy = geometry.clone().scale(-1, 1, 1), order = copy.index.array;
  for (let t = 0; t < order.length; t += 3) [order[t], order[t + 1]] = [order[t + 1], order[t]];
  return copy;
};
function ears() {
  const shape = blend([
    [ellipsoid(0, 0, 0, 0.009, 0.029, 0.0195)],
    [ellipsoid(-0.004, -0.022, 0.006, 0.0075, 0.011, 0.01), 0.01],
  ]);
  const hollow = ellipsoid(0.0105, 0.003, 0.002, 0.008, 0.0185, 0.0112);
  const right = meshShape((x, y, z) => cut(shape(x, y, z), hollow(x, y, z), 0.004), [-0.02, -0.045, -0.03], [0.02, 0.045, 0.03], 0.0048, 0.01);
  right.rotateY(-0.5).rotateX(-0.12);
  return SIDES.map((side) => (side < 0 ? mirrored(right) : right.clone()).translate(side * 0.083, -0.002, -0.008));
}

/** White, iris, pupil and a small light, in one shape. Looks along z. */
function eye() {
  const cap = (radius, angle, [r, g, b]) => {
    const part = new THREE.SphereGeometry(radius, 26, 5, 0, Math.PI * 2, 0, angle).rotateX(Math.PI / 2);
    return dyed(part, () => [r, g, b]);
  };
  const { radius } = EYE;
  const iris = cap(radius * 1.006, 0.53, [0, 0, 0]);
  const p = iris.attributes.position, color = iris.attributes.color;
  for (let i = 0; i < p.count; i++) {
    // Lighter at the bottom, as if light falls through it.
    const light = smooth(-p.getY(i) / radius, -0.35, 0.45);
    color.setXYZ(i, lerp(0.06, 0.3, light), lerp(0.022, 0.115, light), lerp(0.01, 0.035, light));
  }
  return mergeGeometries([
    dyed(new THREE.SphereGeometry(radius, 26, 18), (x, y) => { const s = 0.93 - smooth(y / radius, 0.1, 0.8) * 0.3; return [s, s * 0.975, s * 0.95]; }),
    cap(radius * 1.003, 0.6, [0.035, 0.018, 0.012]), iris, cap(radius * 1.009, 0.28, [0.008, 0.005, 0.005]),
    dyed(new THREE.SphereGeometry(0.0034, 10, 8).scale(1, 1, 0.4).translate(-0.0052, 0.0066, radius * 0.96), () => [1, 1, 1]),
  ]);
}
function dyed(geometry, colorAt) {
  geometry.deleteAttribute('uv');
  const p = geometry.attributes.position, colors = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) colors.set(colorAt(p.getX(i), p.getY(i), p.getZ(i)), i * 3);
  return geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}
const grey = (shade) => () => [shade, shade, shade];

/** Half a shell around the eye. Its rim is the edge of the eyelid, with a line of lashes. */
function lid(upper) {
  const radius = EYE.radius + 0.0016;
  const shell = dyed(new THREE.SphereGeometry(radius, 26, 9, 0, Math.PI * 2, upper ? 0 : Math.PI / 2, Math.PI / 2), grey(1));
  const rim = dyed(new THREE.TorusGeometry(radius - 0.0003, 0.0011, 7, 30).rotateX(Math.PI / 2), grey(upper ? 0.16 : 0.95));
  return mergeGeometries([shell, rim]);
}
function lashes() {
  const radius = EYE.radius + 0.002;
  const line = new THREE.CatmullRomCurve3([-0.95, -0.5, 0, 0.5, 0.9, 1.12].map((a, i) => v(Math.sin(a) * (radius + (i > 3 ? 0.002 * (i - 3) : 0)), i > 3 ? 0.0012 * (i - 3) : 0, Math.cos(a) * radius)));
  return dyed(new THREE.TubeGeometry(line, 24, 0.0017, 6), grey(0.12));
}

/** Hair follows the head in thick soft locks, and dips under the skin at the hairline. */
const HAIR = {
  short: { front: 0.64, volume: 0.009, top: 0.016, locks: [9, 0.0042], lift: 0.01 },
  quiff: { front: 0.6, volume: 0.007, top: 0.016, locks: [8, 0.0035], lift: 0.026 },
  curly: { front: 0.62, volume: 0.02, top: 0.016, curls: 0.0075 },
  long: { front: 0.66, volume: 0.013, top: 0.008, locks: [10, 0.0036], drape: true },
  bun: { front: 0.8, volume: 0.007, top: 0.007, locks: [13, 0.0022] },
  ponytail: { front: 0.77, volume: 0.008, top: 0.008, locks: [13, 0.0022] },
  thin: { front: 1.06, volume: 0.007, top: 0.002, locks: [10, 0.002] },
};
function hair(head, style) {
  const { front, volume, top, locks, curls = 0, lift = 0, drape } = HAIR[style];
  const fall = blend([
    [ellipsoid(0, 0.045, -0.02, 0.094, 0.094, 0.11)],
    [ellipsoid(0, -0.085, -0.046, 0.1, 0.13, 0.06), 0.06],
  ]);
  const ridge = (angle, y) => (locks ? (Math.abs(Math.sin(angle * locks[0] * 0.5 + y * 2.6 + 0.4)) - 0.5) * locks[1] : 0)
    + curls * (Math.sin(angle * 11 + Math.sin(y * 17) * 1.4) * Math.sin(y * 13 + Math.sin(angle * 7)) + 0.2);
  const radius = (x, y, z) => {
    const angle = Math.atan2(x, z), side = Math.abs(angle) / Math.PI;
    const skinAt = reach(head, x, y, z, 0.3);
    // Height of the hairline from the forehead, past the temples and ears, to the neck.
    const temple = drape ? smooth(side, 0.3, 0.44) : smooth(side, 0.24, 0.36);
    const parting = Math.sin(angle * 2.2 + 0.7) * 0.07 * (1 - temple);
    const line = Math.min(front, 0.98) + (front > 1 ? 0.3 * (1 - temple) : 0) + parting - temple * (drape ? 2.1 : front > 1 ? 0.9 : front + 0.06) - smooth(side, 0.42, 0.62) * (drape ? 0 : 0.52);
    const cover = smooth(y, line - 0.07, line + 0.1);
    const height = skinAt + volume + smooth(y, 0.2, 0.9) * top + lift * bell(angle - 0.35, 0.75) * smooth(y, 0.45, 0.85) * (1 - smooth(y, 0.93, 1) * 0.4);
    const outer = drape ? Math.max(height, reach(fall, x, y, z, 0.4)) : height;
    return lerp(skinAt - 0.01, outer + ridge(angle, y) * smooth(1 - Math.abs(y), 0, 0.12), cover);
  };
  const geometry = wrapShape(null, { radius, across: 92, down: 46, detail: 0.8 });
  const p = geometry.attributes.position, colors = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const length = Math.hypot(p.getX(i), p.getY(i), p.getZ(i)), y = p.getY(i) / length;
    const deep = ridge(Math.atan2(p.getX(i), p.getZ(i)), y) / ((locks?.[1] ?? 0) * 0.5 + curls || 1);
    colors.fill(0.92 + deep * 0.2 + smooth(y, 0.3, 0.9) * 0.08, i * 3, i * 3 + 3);
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const ball = (r, x, y, z, sx = 1, sy = 1, sz = 1) => dyed(new THREE.SphereGeometry(r, 22, 16).scale(sx, sy, sz).translate(x, y, z), (a, b) => grey(0.9 + Math.sin(b * 260 + a * 130) * 0.1)());
  if (style === 'bun') return mergeGeometries([geometry, ball(0.046, 0, 0.068, -0.126, 1, 0.92, 0.85)]);
  if (style === 'ponytail') {
    const tail = blend([[ellipsoid(0, 0.045, -0.135, 0.026, 0.026, 0.03)], [limb(v(0, 0.03, -0.155), v(0, -0.07, -0.155), 0.03, 0.022), 0.03], [limb(v(0, -0.07, -0.155), v(0, -0.14, -0.125), 0.022, 0.006), 0.02]]);
    return mergeGeometries([geometry, meshShape((x, y, z) => tail(x, y, z) + Math.sin(Math.atan2(x, z + 0.15) * 7) * 0.0015, [-0.05, -0.17, -0.21], [0.05, 0.09, -0.08], 0.009, 0.02)]);
  }
  return geometry;
}

function brow() {
  const curve = new THREE.CatmullRomCurve3([v(-0.02, -0.003, 0.001), v(-0.007, 0.002, 0.003), v(0.008, 0.0035, 0), v(0.0225, -0.0025, -0.009)]);
  const tube = new THREE.TubeGeometry(curve, 18, 0.0042, 8), p = tube.attributes.position;
  for (let i = 0; i < p.count; i++) { // Thinner towards the outside.
    const share = smooth(p.getX(i), -0.006, 0.024), middle = curve.getPoint(Math.min(1, Math.max(0, (p.getX(i) + 0.02) / 0.0425)));
    p.setY(i, lerp(p.getY(i), middle.y, share * 0.62));
  }
  tube.computeVertexNormals();
  return dyed(tube.scale(1, 1, 0.7), grey(1));
}

/** Moustache and beard lie on the skin, so they follow the face. */
function beards(shape) {
  const on = (x, y, out) => v(x, y, frontOf(shape, x, y) + out);
  const moustache = blend(SIDES.flatMap((side) => [
    [limb(on(side * 0.003, -0.0515, -0.001), on(side * 0.014, -0.0535, -0.001), 0.0045, 0.0052), 0.005],
    [limb(on(side * 0.014, -0.0535, -0.001), on(side * 0.027, -0.061, -0.001), 0.005, 0.0022), 0.005],
  ]));
  return dyedShape(meshShape(moustache, [-0.04, -0.075, 0.05], [0.04, -0.04, 0.12], 0.0034, 0.008));
}
const dyedShape = (geometry) => geometry;

export function sculptHead() {
  const shape = headShape();
  const face = wrapShape(shape, { across: 72, heights: [[2.05, 0.5, 2.4], [2.215, 0.045, 16]], down: 92 });
  paint(face);
  const head = mergeGeometries([face, ...ears()]);
  head.morphAttributes.position = Object.values(MOODS).map((move) => morph(head, move));
  const lipZ = frontOf(shape, 0, MOUTH.y);
  const teeth = dyed(new THREE.CylinderGeometry(0.034, 0.034, 0.0095, 18, 1, true, -0.62, 1.24).translate(0, MOUTH.y + 0.002, lipZ - 0.0382), (x) => grey(0.97 - Math.abs(x) * 9)());
  return {
    shape,
    parts: {
      head, teeth, eye: eye(), upperLid: lid(true), lowerLid: lid(false), lashes: lashes(), brow: brow(), moustache: beards(shape),
      ...Object.fromEntries(Object.keys(HAIR).map((style) => [`hair_${style}`, hair(shape, style)])),
    },
    numbers: { eyeX: EYE.x, eyeY: EYE.y, eyeZ: EYE_Z, browZ: frontOf(shape, 0.036, 0.045) },
  };
}
