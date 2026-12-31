import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { blend, cut, ellipsoid, join, limb, meshShape, reach, wrapShape } from './sculpt.js';

/** Joint positions in metres. The arms are sculpted slightly spread, so they do not stick to the body. */
export const HIP = 0.9;
const HIP_X = 0.086, HIP_Y = 0.87, KNEE_Y = 0.46, ANKLE_Y = 0.075;
const SHOULDER_X = 0.168, SHOULDER_Y = 1.4;
export const UPPER_ARM = 0.27, FOREARM = 0.25, HEAD_Y = 1.665, SPINE_Y = 0.95;
export const SPREAD = 0.62;

const v = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const smooth = THREE.MathUtils.smoothstep;
const SIDES = [-1, 1];

/** Every joint: name, parent and position while sculpting. */
export const JOINTS = [
  ['body', null, v(0, HIP)],
  ['spine', 'body', v(0, SPINE_Y)],
  ['head', 'spine', v(0, HEAD_Y, 0.012)],
  ...SIDES.flatMap((side, i) => {
    const shoulder = v(side * SHOULDER_X, SHOULDER_Y);
    const along = (length) => v(shoulder.x + side * Math.sin(SPREAD) * length, shoulder.y - Math.cos(SPREAD) * length);
    return [
      [`shoulder${i}`, 'spine', shoulder],
      [`elbow${i}`, `shoulder${i}`, along(UPPER_ARM)],
      [`hand${i}`, `elbow${i}`, along(UPPER_ARM + FOREARM)],
      [`hip${i}`, 'body', v(side * HIP_X, HIP_Y)],
      [`knee${i}`, `hip${i}`, v(side * HIP_X, KNEE_Y)],
      [`ankle${i}`, `knee${i}`, v(side * HIP_X, ANKLE_Y)],
    ];
  }),
];
const JOINT_INDEX = Object.fromEntries(JOINTS.map(([name], i) => [name, i]));
const P = Object.fromEntries(JOINTS.map(([name, , position]) => [name, position]));

// ---------- Which joint moves which point ----------

/** Lets each point follow its nearest joints, blended softly so elbows and knees bend smoothly. */
function skin(geometry, bones, softness = 0.022) {
  const p = geometry.attributes.position;
  const indices = new Uint16Array(p.count * 4), weights = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const near = bones
      .filter(([name]) => !/\d$/.test(name) || Math.sign(P[name].x) === (Math.sign(x) || 1))
      .map(([name, distance]) => [JOINT_INDEX[name], distance(x, y, z)])
      .sort((a, b) => a[1] - b[1]).slice(0, 4);
    let total = 0;
    near.forEach(([joint, d], k) => {
      indices[i * 4 + k] = joint;
      total += weights[i * 4 + k] = Math.exp((near[0][1] - d) / softness);
    });
    for (let k = 0; k < 4; k++) weights[i * 4 + k] /= total;
  }
  geometry.setAttribute('skinIndex', new THREE.BufferAttribute(indices, 4));
  geometry.setAttribute('skinWeight', new THREE.BufferAttribute(weights, 4));
  return geometry;
}
/** Attaches a whole part to one joint, whichever side it is on. */
function follow(geometry, name) {
  const count = geometry.attributes.position.count;
  const indices = new Uint16Array(count * 4), weights = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) { indices[i * 4] = JOINT_INDEX[name]; weights[i * 4] = 1; }
  geometry.setAttribute('skinIndex', new THREE.BufferAttribute(indices, 4));
  geometry.setAttribute('skinWeight', new THREE.BufferAttribute(weights, 4));
  return geometry;
}
/** Parts from Three.js itself need the same set of attributes before they can be joined. */
function plain(geometry) {
  geometry.deleteAttribute('uv');
  geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(geometry.attributes.position.count * 3).fill(1), 3));
  return geometry;
}

// ---------- Clothes ----------

function shirt() {
  const parts = [
    [ellipsoid(0, 1.3, -0.004, 0.158, 0.17, 0.108)],
    [ellipsoid(0, 1.12, 0.004, 0.139, 0.18, 0.101), 0.07],
    [ellipsoid(0, 0.95, 0.002, 0.155, 0.15, 0.112), 0.07],
  ];
  SIDES.forEach((side, i) => {
    parts.push([limb(v(side * 0.145, 1.413, -0.008), v(side * 0.035, 1.475, -0.014), 0.043, 0.045), 0.05]);
    parts.push([limb(P[`shoulder${i}`], P[`elbow${i}`], 0.056, 0.046), 0.035]);
    parts.push([limb(P[`elbow${i}`], P[`hand${i}`], 0.045, 0.037), 0.02]);
  });
  const body = blend(parts);
  const neck = limb(v(0, 1.45, -0.005), v(0, 1.6, 0.008), 0.058);
  const wrists = SIDES.map((_, i) => ({ at: P[`hand${i}`], way: P[`hand${i}`].clone().sub(P[`elbow${i}`]).normalize() }));
  const shape = (x, y, z) => {
    let d = body(x, y, z);
    // Folds: soft at the waist, tighter around the elbows.
    const waist = Math.exp(-(((y - 1.03) / 0.09) ** 2));
    d += waist * 0.002 * Math.sin(y * 80 + Math.sin(x * 23) * 3.2 + x * 26 + z * 14);
    const elbow = P[x < 0 ? 'elbow0' : 'elbow1'];
    const bend = Math.exp(-((x - elbow.x) ** 2 + (y - elbow.y) ** 2 + z * z) / 0.0055);
    d += bend * 0.0022 * Math.sin((y * 0.8 - Math.abs(x) * 0.6) * 125 + z * 60);
    d = cut(d, neck(x, y, z), 0.008);
    d = cut(d, y - 0.86, 0.01);
    for (const { at, way } of wrists) {
      if (at.x * x > 0) d = cut(d, -((x - at.x) * way.x + (y - at.y) * way.y + (z - at.z) * way.z) - 0.012, 0.006);
    }
    return d;
  };
  const geometry = meshShape(shape, [-0.56, 0.84, -0.15], [0.56, 1.55, 0.15], 0.0125);
  return skin(geometry, [
    ['spine', blend([...parts.slice(0, 2), parts[3], parts[6]])],
    ['body', ellipsoid(0, 0.9, 0, 0.15, 0.13, 0.11)],
    ...SIDES.flatMap((_, i) => [
      [`shoulder${i}`, limb(P[`shoulder${i}`], P[`elbow${i}`], 0.056, 0.046)],
      [`elbow${i}`, limb(P[`elbow${i}`], P[`hand${i}`], 0.045, 0.037)],
    ]),
  ]);
}

function trousers() {
  const parts = [[ellipsoid(0, 0.91, 0, 0.143, 0.11, 0.1)]];
  SIDES.forEach((side, i) => {
    parts.push([limb(P[`hip${i}`], P[`knee${i}`], 0.077, 0.059), 0.035]);
    parts.push([limb(P[`knee${i}`], P[`ankle${i}`], 0.058, 0.05), 0.02]);
  });
  const legs = blend(parts);
  const shape = (x, y, z) => {
    let d = legs(x, y, z);
    d += Math.exp(-(((y - 0.13) / 0.05) ** 2)) * 0.0025 * Math.sin(y * 150 + x * 45);
    d += Math.exp(-(((y - 0.47) / 0.05) ** 2)) * 0.0015 * Math.sin(y * 110 + z * 60);
    return cut(d, y - 0.05, 0.006);
  };
  const geometry = meshShape(shape, [-0.18, 0.03, -0.13], [0.18, 1.04, 0.13], 0.0135);
  return skin(geometry, [
    ['body', parts[0][0]],
    ...SIDES.flatMap((_, i) => [[`hip${i}`, parts[1 + i * 2][0]], [`knee${i}`, parts[2 + i * 2][0]]]),
  ]);
}

function shoes() {
  const shape = (x, y, z) => cut(blend([
    [ellipsoid(0, 0.03, 0.095, 0.045, 0.036, 0.085)],
    [ellipsoid(0, 0.045, 0, 0.041, 0.056, 0.052), 0.04],
  ])(x, y, z), y - 0.002, 0.004);
  const one = meshShape(shape, [-0.06, -0.02, -0.07], [0.06, 0.12, 0.2], 0.01, 0.02);
  return mergeGeometries(SIDES.map((side, i) => follow(one.clone().rotateY(side * 0.1).translate(side * HIP_X, 0, -0.01), `ankle${i}`)));
}

function hands() {
  // One relaxed right hand, pointing down, palm towards the body. The left one is its mirror image.
  const fingers = [0.031, 0.011, -0.01, -0.029].map((z, i) => {
    const length = [0.066, 0.075, 0.07, 0.055][i];
    const knuckle = v(0, -0.088, z), middle = v(-0.007, -0.088 - length * 0.5, z * 1.02), tip = v(-0.022, -0.088 - length * 0.92, z * 0.98);
    return [[limb(knuckle, middle, 0.0092, 0.0084), 0.008], [limb(middle, tip, 0.0084, 0.0068), 0.003]];
  });
  const shape = blend([
    [ellipsoid(0, -0.055, 0, 0.0165, 0.046, 0.041)],
    [limb(v(0, 0.03, 0), v(0, -0.03, 0), 0.026, 0.024), 0.025],
    ...fingers.flat(),
    [limb(v(-0.004, -0.032, 0.03), v(-0.013, -0.068, 0.055), 0.0125, 0.0095), 0.014],
    [limb(v(-0.013, -0.068, 0.055), v(-0.018, -0.093, 0.058), 0.0092, 0.0075), 0.004],
  ]);
  const right = meshShape(shape, [-0.045, -0.18, -0.055], [0.04, 0.06, 0.08], 0.0052, 0.012);
  return SIDES.map((side, i) => {
    const hand = right.clone();
    if (side < 0) {
      hand.scale(-1, 1, 1);
      const order = hand.index.array;
      for (let t = 0; t < order.length; t += 3) [order[t], order[t + 1]] = [order[t + 1], order[t]];
    }
    const { x, y, z } = P[`hand${i}`];
    return follow(hand.rotateZ(side * SPREAD).translate(x, y, z), `hand${i}`);
  });
}

function neck() {
  const shape = blend([[limb(v(0, 1.42, -0.012), v(0, 1.62, 0.004), 0.054, 0.05)]]);
  const geometry = meshShape(shape, [-0.08, 1.35, -0.09], [0.08, 1.69, 0.08], 0.012, 0.05);
  // The chin throws a soft shadow on the neck.
  const p = geometry.attributes.position, color = geometry.attributes.color;
  for (let i = 0; i < p.count; i++) {
    const shade = 1 - smooth(p.getY(i), 1.49, 1.58) * 0.35;
    color.setXYZ(i, shade, shade * 0.95, shade * 0.92);
  }
  return skin(geometry, [['spine', (x, y) => y - 1.53], ['head', (x, y) => 1.53 - y]], 0.03);
}

function collar() {
  const ring = new THREE.TorusGeometry(0.0605, 0.0125, 10, 32, Math.PI * 1.86);
  ring.rotateZ(Math.PI / 2 + Math.PI * 0.07).scale(1, 1, 1.9).rotateX(Math.PI / 2 + 0.26).translate(0, 1.492, 0.0);
  const parts = [ring];
  for (const side of SIDES) {
    // Two folded collar points, lying on the chest.
    const point = new THREE.Shape([[0.004, 0], [0.05, 0.022], [0.056, 0.008], [0.03, -0.034]].map(([x, y]) => new THREE.Vector2(x * side, y)));
    const flap = new THREE.ExtrudeGeometry(point, { depth: 0.004, bevelSize: 0.0025, bevelThickness: 0.0025, bevelSegments: 2 });
    const order = flap.attributes.position.count;
    flap.setIndex([...Array(order).keys()]);
    parts.push(flap.rotateX(-0.42).rotateY(side * 0.3).translate(0, 1.468, 0.072));
  }
  return follow(mergeGeometries(parts.map(plain)), 'spine');
}

// ---------- Head, with its centre between the ears ----------

function headShape() {
  const eyes = SIDES.map((side) => ellipsoid(side * 0.0325, 0.006, 0.099, 0.021, 0.0125, 0.021));
  const clay = blend([
    [ellipsoid(0, 0.036, -0.016, 0.0755, 0.083, 0.094)],
    [ellipsoid(0, -0.03, 0.022, 0.0615, 0.083, 0.0655), 0.045],
    // Jaw corners, chin and cheekbones.
    ...SIDES.map((side) => [ellipsoid(side * 0.043, -0.062, 0.012, 0.02, 0.026, 0.032), 0.035]),
    [ellipsoid(0, -0.1, 0.058, 0.025, 0.017, 0.02), 0.03],
    ...SIDES.map((side) => [ellipsoid(side * 0.043, -0.024, 0.056, 0.018, 0.015, 0.018), 0.025]),
    [limb(v(-0.043, 0.026, 0.069), v(0.043, 0.026, 0.069), 0.0095), 0.022],
  ]);
  const nose = blend([
    [limb(v(0, 0.014, 0.084), v(0, -0.03, 0.1005), 0.0062, 0.0082)],
    [ellipsoid(0, -0.034, 0.1015, 0.0105, 0.009, 0.0105), 0.008],
    ...SIDES.map((side) => [ellipsoid(side * 0.0125, -0.0375, 0.0905, 0.0072, 0.0066, 0.0095), 0.007]),
  ]);
  const upperLip = SIDES.map((side) => limb(v(side * 0.0235, -0.0665, 0.0765), v(side * 0.003, -0.0625, 0.0885), 0.002, 0.0046));
  const lowerLip = SIDES.map((side) => limb(v(side * 0.021, -0.0685, 0.0765), v(0, -0.073, 0.0865), 0.002, 0.0056));
  const lips = [...upperLip, ...lowerLip];
  return (x, y, z) => {
    let d = clay(x, y, z);
    for (const eye of eyes) d = cut(d, eye(x, y, z), 0.016);
    d = join(d, nose(x, y, z), 0.013);
    for (const lip of lips) d = join(d, lip(x, y, z), 0.005);
    return d;
  };
}

/** Moves the corners of the mouth, so one head can smile or frown. */
function mouthMorph(geometry, up) {
  const p = geometry.attributes.position, moved = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (z < 0.03) continue;
    const corner = Math.exp(-(((Math.abs(x) - 0.026) / 0.013) ** 2) - (((y + 0.067) / 0.013) ** 2));
    const cheek = Math.exp(-(((Math.abs(x) - 0.042) / 0.016) ** 2) - (((y + 0.032) / 0.018) ** 2));
    moved[i * 3] = Math.sign(x) * corner * 0.0045 * Math.max(0, up);
    moved[i * 3 + 1] = corner * 0.0085 * up + cheek * 0.003 * Math.max(0, up);
    moved[i * 3 + 2] = -corner * 0.003 + cheek * 0.004 * Math.max(0, up);
  }
  return new THREE.BufferAttribute(moved, 3);
}

function paintFace(geometry) {
  const p = geometry.attributes.position, color = geometry.attributes.color;
  const tint = (i, r, g, b, amount) => color.setXYZ(i,
    color.getX(i) * (1 + (r - 1) * amount), color.getY(i) * (1 + (g - 1) * amount), color.getZ(i) * (1 + (b - 1) * amount));
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (z < 0.02) continue;
    const across = Math.abs(x) / 0.0245;
    if (across < 1) {
      const middle = -0.0672 - (1 - across) * 0.0006;
      const upper = 0.0078 * (1 - across ** 1.6), lower = 0.0098 * (1 - across ** 2);
      const lips = y > middle ? 1 - smooth(y - middle, upper - 0.002, upper + 0.001) : 1 - smooth(middle - y, lower - 0.002, lower + 0.001);
      tint(i, 0.86, 0.55, 0.52, lips);
      tint(i, 0.35, 0.22, 0.22, Math.exp(-(((y - middle) / 0.0012) ** 2)) * 0.75 * (1 - across ** 6));
    }
    const cheek = Math.exp(-(((Math.abs(x) - 0.042) / 0.018) ** 2) - (((y + 0.03) / 0.018) ** 2));
    tint(i, 1.02, 0.86, 0.84, cheek * 0.6);
    tint(i, 1, 0.88, 0.86, Math.exp(-((x / 0.012) ** 2) - (((y + 0.034) / 0.012) ** 2)) * 0.6);
  }
}

function ears() {
  const shape = blend([
    [ellipsoid(0, 0, 0, 0.0085, 0.031, 0.0185)],
    [ellipsoid(-0.004, -0.024, 0.006, 0.007, 0.011, 0.009), 0.01],
  ]);
  const hollow = ellipsoid(0.0105, 0.003, 0.002, 0.008, 0.02, 0.0105);
  const right = meshShape((x, y, z) => cut(shape(x, y, z), hollow(x, y, z), 0.004), [-0.02, -0.045, -0.03], [0.02, 0.045, 0.03], 0.0048, 0.01);
  return SIDES.map((side) => {
    const ear = right.clone().rotateY(-0.35).rotateX(-0.12);
    if (side < 0) {
      ear.scale(-1, 1, 1);
      const order = ear.index.array;
      for (let t = 0; t < order.length; t += 3) [order[t], order[t + 1]] = [order[t + 1], order[t]];
    }
    return ear.translate(side * 0.0745, 0.002, -0.006);
  });
}

/** Hair follows the head, and dips under the skin at the hairline so the edge looks natural. */
function hair(head, style) {
  const long = style === 'long';
  const drape = blend([
    [ellipsoid(0, 0.045, -0.02, 0.087, 0.09, 0.106)],
    [ellipsoid(0, -0.075, -0.052, 0.089, 0.125, 0.052), 0.06],
  ]);
  const radius = (x, y, z) => {
    const angle = Math.atan2(x, z), side = Math.abs(angle) / Math.PI;
    const strands = Math.sin(angle * 23 + y * 9) * 0.0012 + Math.sin(angle * 11 - y * 5) * 0.0016;
    const skinAt = reach(head, x, y, z, 0.3);
    // Height of the hairline from the forehead, past the temples and ears, to the neck.
    const temple = long ? smooth(side, 0.3, 0.44) : smooth(side, 0.24, 0.36);
    const parting = Math.sin(angle * 2.2 + 0.7) * 0.07 * (1 - temple);
    const front = { short: 0.7, long: 0.68, bun: 0.72 }[style];
    const line = front + parting - temple * (long ? 2.1 : 0.74) - smooth(side, 0.42, 0.62) * (long ? 0 : 0.5);
    const cover = smooth(y, line - 0.05, line + 0.1);
    const volume = style === 'short' ? 0.009 + smooth(y, 0.2, 0.9) * 0.011 : 0.01;
    const top = long ? Math.max(skinAt + volume, reach(drape, x, y, z, 0.4)) : skinAt + volume;
    return THREE.MathUtils.lerp(skinAt - 0.01, top + strands, cover);
  };
  const geometry = wrapShape(null, { radius, across: 84, down: 48, detail: 0.6 });
  const p = geometry.attributes.position, colors = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const angle = Math.atan2(p.getX(i), p.getZ(i));
    const streak = 0.85 + Math.sin(angle * 23 + p.getY(i) * 60) * 0.09 + Math.sin(angle * 11) * 0.06;
    colors.fill(streak, i * 3, i * 3 + 3);
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  if (style !== 'bun') return geometry;
  return mergeGeometries([geometry, plain(new THREE.SphereGeometry(0.043, 22, 16).scale(1, 0.92, 0.85).translate(0, 0.035, -0.132))]);
}

function brow() {
  const curve = new THREE.CatmullRomCurve3([v(-0.017, -0.003, 0), v(-0.005, 0.0015, 0.002), v(0.009, 0.0018, 0), v(0.019, -0.003, -0.007)]);
  return new THREE.TubeGeometry(curve, 14, 0.0029, 6).scale(1, 1.05, 0.6);
}

/** The slow part, cut into steps so the page can keep responding in between. */
const STEPS = {
  head: () => {
    const shape = headShape();
    const face = wrapShape(shape);
    paintFace(face);
    const whole = mergeGeometries([face, ...ears()]);
    whole.morphAttributes.position = [mouthMorph(whole, 1), mouthMorph(whole, -0.55)];
    whole.morphTargetsRelative = true;
    return whole;
  },
  shirt, trousers, shoes, collar, brow,
  skin: () => mergeGeometries([neck(), ...hands()]),
  hairShort: () => hair(headShape(), 'short'),
  hairLong: () => hair(headShape(), 'long'),
  hairBun: () => hair(headShape(), 'bun'),
};
const made = {};
const make = (name) => (made[name] ??= STEPS[name]());

/** Everybody shares these shapes, so each one is sculpted only once. */
export function bodyShapes() {
  Object.keys(STEPS).forEach(make);
  if (!made.eyeZ) {
    // How far forward the skin is, so eyes sit just behind it and eyebrows on top of it.
    const shape = headShape();
    const frontAt = (x, y) => {
      let z = 0.14;
      while (shape(x, y, z) > 0) z -= 0.0005;
      return z;
    };
    made.eyeZ = frontAt(0.0325, 0.004);
    made.browZ = frontAt(0.034, 0.029);
  }
  return made;
}

/** Sculpts everything step by step while the menu is open, so the first customer causes no pause. */
export async function prepareBodyShapes() {
  for (const name of Object.keys(STEPS)) {
    await new Promise((resolve) => setTimeout(resolve, 30));
    make(name);
  }
  bodyShapes();
}
