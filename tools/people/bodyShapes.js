import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { FINGERS, HIP_X, JOINTS, SIDES, SPREAD } from '../../src/scenes/people/joints.js';
import { sculptHead } from './head.js';
import { blend, cut, ellipsoid, limb, meshShape } from './sculpt.js';

const v = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const { smoothstep: smooth, lerp } = THREE.MathUtils;
const JOINT_INDEX = Object.fromEntries(JOINTS.map(([name], i) => [name, i]));
const P = Object.fromEntries(JOINTS.map(([name, , position]) => [name, position]));

// ---------- Which joint moves which point ----------

/** Lets each point follow its nearest joints, blended softly so elbows and knees bend smoothly. */
function skin(geometry, bones, softness = 0.022, bothSides = true) {
  const p = geometry.attributes.position;
  const indices = new Uint16Array(p.count * 4), weights = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const near = bones
      .filter(([name]) => !bothSides || !/\d$/.test(name) || Math.sign(P[name].x) === (Math.sign(x) || 1))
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

/** What makes each garment different. `sleeve` is where it ends: 1 at the elbow, 2 at the wrist. */
const TOPS = {
  shirt: { thick: 0, hem: 0.86, sleeve: 2, neck: 0.058 },
  tee: { thick: 0.002, hem: 0.855, sleeve: 0.78, neck: 0.066 },
  hoodie: { thick: 0.0085, hem: 0.875, sleeve: 2, neck: 0.07, cuffs: true },
  kurta: { thick: 0.003, hem: 0.6, sleeve: 2, neck: 0.06 },
};
function top(kind) {
  const { thick, hem, sleeve, neck: opening, cuffs } = TOPS[kind];
  const parts = [
    [ellipsoid(0, 1.3, -0.004, 0.158 + thick, 0.17, 0.108 + thick)],
    [ellipsoid(0, 1.12, 0.004, 0.139 + thick, 0.18, 0.101 + thick), 0.07],
    [ellipsoid(0, 0.93, 0.002, 0.157 + thick, 0.2, 0.116 + thick), 0.07],
  ];
  const sleeves = SIDES.map((_, i) => [
    limb(P[`shoulder${i}`], P[`elbow${i}`], 0.056 + thick, 0.046 + thick + (kind === 'tee' ? 0.008 : 0)),
    limb(P[`elbow${i}`], P[`hand${i}`], 0.045 + thick, 0.037 + thick),
  ]);
  const ends = SIDES.map((_, i) => {
    const [from, to] = sleeve > 1 ? [P[`elbow${i}`], P[`hand${i}`]] : [P[`shoulder${i}`], P[`elbow${i}`]];
    return { at: from.clone().lerp(to, sleeve > 1 ? sleeve - 1 : sleeve), way: to.clone().sub(from).normalize() };
  });
  /** A sleeve that stops in a clean edge. */
  const arms = sleeves.map((pair, i) => pair.map((arm) => (x, y, z) => {
    const { at, way } = ends[i];
    const along = (x - at.x) * way.x + (y - at.y) * way.y + (z - at.z) * way.z;
    return cut(arm(x, y, z) - (cuffs ? Math.exp(-(((along + 0.03) / 0.012) ** 2)) * 0.004 : 0), -along - 0.012, 0.008);
  }));
  SIDES.forEach((side, i) => {
    parts.push([limb(v(side * 0.145, 1.413, -0.008), v(side * 0.035, 1.475, -0.014), 0.043 + thick, 0.045), 0.05]);
    parts.push([arms[i][0], 0.035]);
    if (sleeve > 1) parts.push([arms[i][1], 0.02]);
  });
  if (kind === 'kurta') parts.push([ellipsoid(0, 0.76, 0.002, 0.172, 0.3, 0.118), 0.05]);
  const body = blend(parts);
  const neck = limb(v(0, kind === 'tee' ? 1.474 : 1.49, -0.008), v(0, 1.62, 0.008), opening);
  const shape = (x, y, z) => {
    let d = body(x, y, z);
    // Folds: soft at the waist, tighter around the elbows.
    const waist = Math.exp(-(((y - (cuffs ? 0.95 : 1.03)) / 0.09) ** 2));
    d += waist * 0.0026 * Math.sin(y * 80 + Math.sin(x * 23) * 3.2 + x * 26 + z * 14);
    const elbow = P[x < 0 ? 'elbow0' : 'elbow1'];
    if (sleeve > 1) {
      const bend = Math.exp(-((x - elbow.x) ** 2 + (y - elbow.y) ** 2 + z * z) / 0.0055);
      d += bend * 0.0028 * Math.sin((y * 0.8 - Math.abs(x) * 0.6) * 125 + z * 60);
    }
    if (kind === 'kurta' && y < 0.9) d += (0.9 - y) * 0.02 * Math.sin(Math.atan2(x, z) * 10); // Falls in soft pleats.
    d = cut(d, neck(x, y, z), 0.008);
    d = cut(d, y - hem, 0.01);
    if (kind === 'tee') d = cut(d, 1.482 - y - z * 0.32, 0.012);
    if (cuffs) d += Math.exp(-(((y - hem - 0.05) / 0.014) ** 2)) * 0.006;
    return d;
  };
  const geometry = meshShape(shape, [-0.57, hem - 0.02, -0.16], [0.57, 1.55, 0.16], 0.0165);
  const legs = kind === 'kurta' ? SIDES.map((_, i) => [`hip${i}`, limb(P[`hip${i}`].clone().setY(0.86), P[`knee${i}`], 0.1, 0.1)]) : [];
  return skin(geometry, [
    ['spine', blend([...parts.slice(0, 2), parts[3], parts[sleeve > 1 ? 6 : 5]])],
    ['body', kind === 'kurta' ? ellipsoid(0, 0.97, 0, 0.15, 0.1, 0.11) : ellipsoid(0, 0.9, 0, 0.15, 0.13, 0.11)], ...legs,
    ...SIDES.flatMap((_, i) => [[`shoulder${i}`, sleeves[i][0]], [`elbow${i}`, sleeves[i][1]]]),
  ]);
}

function trousers() {
  const parts = [[ellipsoid(0, 0.91, 0, 0.13, 0.1, 0.095)]];
  SIDES.forEach((side, i) => {
    parts.push([limb(P[`hip${i}`], P[`knee${i}`], 0.072, 0.0515), 0.035]);
    parts.push([limb(P[`knee${i}`], P[`ankle${i}`], 0.0535, 0.045), 0.03]);
  });
  const legs = blend(parts);
  const shape = (x, y, z) => {
    let d = legs(x, y, z);
    d += Math.exp(-(((y - 0.13) / 0.05) ** 2)) * 0.0025 * Math.sin(y * 150 + x * 45);
    d += Math.exp(-(((y - 0.47) / 0.05) ** 2)) * 0.001 * Math.sin(y * 110 + z * 60);
    return cut(d, y - 0.05, 0.006);
  };
  const geometry = meshShape(shape, [-0.18, 0.03, -0.13], [0.18, 1.04, 0.13], 0.0185);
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
  const one = meshShape(shape, [-0.06, -0.02, -0.07], [0.06, 0.12, 0.2], 0.013, 0.02);
  return mergeGeometries(SIDES.map((side, i) => follow(one.clone().rotateY(side * 0.1).translate(side * HIP_X, 0, -0.01), `ankle${i}`)));
}

function bareArms() {
  const arms = SIDES.map((_, i) => [limb(P[`shoulder${i}`], P[`elbow${i}`], 0.045, 0.0375), limb(P[`elbow${i}`], P[`hand${i}`], 0.0385, 0.027)]);
  const shape = blend(arms.flatMap(([upper, lower]) => [[upper, 0.03], [lower, 0.02]]));
  const inside = (x, y, z) => cut(shape(x, y, z), Math.abs(x) - 0.2, 0.004);
  return skin(meshShape(inside, [-0.52, 0.93, -0.07], [0.52, 1.42, 0.07], 0.0145), SIDES.flatMap((_, i) => [[`shoulder${i}`, arms[i][0]], [`elbow${i}`, arms[i][1]]]));
}

/** Relaxed hands. Every finger has its own joints, so they can point, hold and wave. */
function hands() {
  const fingers = FINGERS.map(([base, middle, tip], f) => (f < 4
    ? [[limb(base, middle, 0.0104, 0.0098), 0.008], [limb(middle, tip, 0.0098, 0.0082), 0.003]]
    : [[limb(base, middle, 0.0145, 0.0112), 0.014], [limb(middle, tip, 0.0112, 0.0092), 0.004]]));
  const palm = blend([[ellipsoid(0, -0.058, 0, 0.0185, 0.05, 0.0455)], [limb(v(0, 0.03, 0), v(0, -0.03, 0), 0.027, 0.0255), 0.025]]);
  // Fingers blend into the palm, but not into each other.
  const shape = (x, y, z) => {
    let d = palm(x, y, z);
    const hand = d;
    for (const [[lower, soft], [upper, tip]] of fingers) d = Math.min(d, blend([[() => hand], [lower, soft], [upper, tip]])(x, y, z));
    return d;
  };
  const right = meshShape(shape, [-0.05, -0.19, -0.062], [0.042, 0.06, 0.09], 0.0054, 0.012);
  return SIDES.map((side, i) => {
    const hand = skin(right.clone(), [
      [`hand${i}`, palm],
      ...fingers.flatMap(([[lower], [upper]], f) => [[`finger${f}a${i}`, lower], [`finger${f}b${i}`, upper]]),
    ], 0.0035, false);
    if (side < 0) {
      hand.scale(-1, 1, 1);
      const order = hand.index.array;
      for (let t = 0; t < order.length; t += 3) [order[t], order[t + 1]] = [order[t + 1], order[t]];
    }
    const { x, y, z } = P[`hand${i}`];
    return hand.rotateZ(side * SPREAD).translate(x, y, z);
  });
}

function neck() {
  const shape = blend([[limb(v(0, 1.42, -0.012), v(0, 1.62, 0.004), 0.053, 0.046)]]);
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
  // Button strip, buttons and a breast pocket, laid on the cloth.
  for (let i = 0; i < 7; i++) {
    const y = 1.425 - i * 0.075, z = frontOfChest(0, y);
    parts.push(new THREE.BoxGeometry(0.026, 0.078, 0.003).rotateX(Math.atan2(frontOfChest(0, y - 0.03) - frontOfChest(0, y + 0.03), 0.06) * -1).translate(0, y, z));
    parts.push(new THREE.CylinderGeometry(0.0052, 0.0052, 0.003, 12).rotateX(Math.PI / 2).translate(0, y, z + 0.0035));
  }
  parts.push(new THREE.BoxGeometry(0.062, 0.066, 0.004).rotateX(-0.1).rotateY(0.34).translate(0.075, 1.3, frontOfChest(0.075, 1.3)));
  return follow(mergeGeometries(parts.map(plain)), 'spine');
}
/** How far the cloth of a shirt reaches forward at a height. */
function frontOfChest(x, y) {
  const body = blend([[ellipsoid(0, 1.3, -0.004, 0.158, 0.17, 0.108)], [ellipsoid(0, 1.12, 0.004, 0.139, 0.18, 0.101), 0.07], [ellipsoid(0, 0.93, 0.002, 0.157, 0.2, 0.116), 0.07], [limb(v(-0.145, 1.413, -0.008), v(0.145, 1.413, -0.008), 0.05), 0.05]]);
  let z = 0.2;
  while (body(x, y, z) > 0) z -= 0.0005;
  return z + 0.0005;
}

/** A hood lying on the back, two cords and a front pocket. */
function hood() {
  const shape = blend([
    [(x, y, z) => { // A thick roll around the neck, lower in front.
      const angle = Math.atan2(x, z + 0.008), lift = 1.484 - Math.cos(angle) * 0.038;
      const r = 0.079 + Math.cos(angle) * 0.003;
      return Math.hypot(Math.hypot(x, z + 0.008) - r, (y - lift) * 0.8) - lerp(0.011, 0.032, ((1 - Math.cos(angle)) / 2) ** 0.8);
    }],
    [ellipsoid(0, 1.43, -0.118, 0.085, 0.075, 0.036), 0.03],
  ]);
  const cords = SIDES.map((side) => plain(new THREE.CapsuleGeometry(0.0032, 0.085, 4, 8).rotateX(-0.14).translate(side * 0.03, 1.405, 0.107)));
  const pocket = plain(new THREE.SphereGeometry(1, 22, 12, 0, Math.PI).scale(0.088, 0.05, 0.02).translate(0, 1.015, 0.104));
  return follow(mergeGeometries([meshShape(shape, [-0.14, 1.34, -0.18], [0.14, 1.56, 0.13], 0.011, 0.03), ...cords, pocket]), 'spine');
}

/** The ribbed neckline of a T-shirt. */
function neckline() {
  const ring = new THREE.TorusGeometry(0.071, 0.0068, 10, 40).scale(1, 1, 1.5).rotateX(Math.PI / 2 + 0.3).translate(0, 1.463, 0.002);
  return follow(plain(ring), 'spine');
}

/** Raised collar, front edge and hem of a kurta. */
function kurtaTrim() {
  const ring = new THREE.TorusGeometry(0.0615, 0.0085, 10, 32, Math.PI * 1.9);
  ring.rotateZ(Math.PI / 2 + Math.PI * 0.05).scale(1, 1, 2.1).rotateX(Math.PI / 2 + 0.24).translate(0, 1.492, 0);
  const edge = new THREE.CapsuleGeometry(0.0075, 0.15, 4, 10).scale(1.5, 1, 0.5).rotateX(-0.12).translate(0, 1.385, 0.1);
  const buttons = [0, 1, 2].map((i) => new THREE.SphereGeometry(0.0055, 10, 8).translate(0, 1.43 - i * 0.045, 0.099 + i * 0.0055));
  return follow(mergeGeometries([ring, edge, ...buttons].map(plain)), 'spine');
}

export function sculptPeople() {
  const { parts, numbers } = sculptHead();
  return {
    geometries: {
      ...parts,
      ...Object.fromEntries(Object.keys(TOPS).map((kind) => [`top_${kind}`, top(kind)])),
      trim_shirt: collar(), trim_hoodie: hood(), trim_kurta: kurtaTrim(), trim_tee: neckline(),
      trousers: trousers(), shoes: shoes(), arms: bareArms(),
      skin: mergeGeometries([neck(), ...hands()]),
    },
    numbers,
  };
}
