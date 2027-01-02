import * as THREE from 'three';
import { HIP, JOINTS, SIDES } from './joints.js';
import { fit } from './fit.js';
import { createCloth } from './patterns.js';

/** Skirts, belts, sashes, waistcoats and hats. All of them are measured on the sculpted body, so they fit every build. */
const { smoothstep, lerp, clamp } = THREE.MathUtils;
const ROWS = 32, COLUMNS = 48, LOW = 0.84, HIGH = 1.47;
const JOINT = Object.fromEntries(JOINTS.map(([name], i) => [name, i]));
const measured = new Map();

/** How far the cloth of a top reaches from the middle of the body: at a height, in a direction. 0 is the front, a quarter turn is the left. */
function tailor(top, build) {
  const key = `${top}:${build}`;
  if (measured.has(key)) return measured.get(key);
  const p = fit(`top_${top}`, build).attributes.position;
  const grid = Array.from({ length: ROWS }, () => new Float32Array(COLUMNS));
  const row = (y) => ((y - LOW) / (HIGH - LOW)) * (ROWS - 1), column = (angle) => ((angle / (Math.PI * 2)) * COLUMNS + COLUMNS * 2) % COLUMNS;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.round(row(y));
    if (r < 0 || r >= ROWS || Math.abs(x) > 0.17 + (y < 1.05 ? 0.05 : 0)) continue;
    const c = Math.round(column(Math.atan2(x, z))) % COLUMNS;
    grid[r][c] = Math.max(grid[r][c], Math.hypot(x, z));
  }
  // Empty places take over their neighbours, and everything is smoothed once.
  for (let pass = 0; pass < 6; pass++) {
    for (const line of grid) line.forEach((value, c) => { if (!value) line[c] = Math.max(line[(c + 1) % COLUMNS], line[(c + COLUMNS - 1) % COLUMNS]); });
  }
  const smooth = grid.map((line, r) => line.map((value, c) => {
    const around = [line[(c + 1) % COLUMNS], line[(c + COLUMNS - 1) % COLUMNS], grid[Math.max(0, r - 1)][c], grid[Math.min(ROWS - 1, r + 1)][c]];
    return Math.max(value, (value * 2 + around.reduce((sum, other) => sum + other, 0)) / 6);
  }));
  const radius = (y, angle) => {
    const r = clamp(row(y), 0, ROWS - 1.001), c = column(angle), r0 = Math.floor(r), c0 = Math.floor(c) % COLUMNS, c1 = (c0 + 1) % COLUMNS;
    return lerp(lerp(smooth[r0][c0], smooth[r0][c1], c % 1), lerp(smooth[r0 + 1][c0], smooth[r0 + 1][c1], c % 1), r % 1);
  };
  measured.set(key, radius);
  return radius;
}

/** A sheet of cloth. `place(u, v)` gives a point, and u and v go from 0 to 1. */
function sheet(across, down, place, { flip = false } = {}) {
  const positions = [], uvs = [], index = [];
  for (let j = 0; j <= down; j++) {
    for (let i = 0; i <= across; i++) {
      const u = i / across, v = j / down;
      positions.push(...place(u, v));
      uvs.push(u, 1 - v);
      if (i < across && j < down) {
        const a = j * (across + 1) + i, b0 = a + 1, c = a + across + 1, d = c + 1;
        index.push(...(flip ? [a, b0, c, b0, d, c] : [a, c, b0, b0, c, d]));
      }
    }
  }
  const geometry = new THREE.BufferGeometry().setIndex(index);
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.computeVertexNormals();
  return geometry;
}

/** Ties every point to joints. `weigh(x, y, z)` returns up to four [joint, share]. */
function tie(geometry, weigh) {
  const p = geometry.attributes.position, joints = new Uint16Array(p.count * 4), weights = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) {
    weigh(p.getX(i), p.getY(i), p.getZ(i)).forEach(([name, share], k) => { joints[i * 4 + k] = JOINT[name]; weights[i * 4 + k] = share; });
  }
  geometry.setAttribute('skinIndex', new THREE.BufferAttribute(joints, 4));
  geometry.setAttribute('skinWeight', new THREE.BufferAttribute(weights, 4));
  return geometry;
}
const onSpine = () => [['spine', 1]];
const onWaist = (x, y) => { const s = smoothstep(y, 0.93, 1.05); return [['spine', s], ['body', 1 - s]]; };
/** A skirt follows both legs, more of the nearer one, so that it makes a lap when its owner sits down. */
function onLegs(x, y) {
  const left = smoothstep(x, -0.09, 0.09), body = smoothstep(y, 0.79, 0.93);
  if (body > 0) return [['body', body], ['hip0', (1 - body) * (1 - left)], ['hip1', (1 - body) * left]];
  const shin = 1 - smoothstep(y, 0.39, 0.53);
  return [['hip0', (1 - left) * (1 - shin)], ['hip1', left * (1 - shin)], ['knee0', (1 - left) * shin], ['knee1', left * shin]];
}

const point = (radius, angle, y) => [Math.sin(angle) * radius, y, Math.cos(angle) * radius];
const TOP_OF_SKIRT = 1.0;

/** How far a skirt reaches: over the hips like the body, and then straight or wide down to the hem. */
function skirtRadius(body, { flare = 1 }) {
  return (y, angle) => {
    const hips = body(Math.max(y, 0.88), angle) + 0.014;
    if (y > 0.88) return hips;
    const wide = 1 / Math.hypot(Math.sin(angle) / (0.168 + 0.045 * flare), Math.cos(angle) / (0.128 + 0.05 * flare));
    return lerp(hips, Math.max(wide, hips * 0.97), smoothstep(0.88 - y, 0, 0.72));
  };
}

/** The point of the cloth in front or behind, for a distance from the middle and a height. */
function onCloth(body, x, y, front) {
  let angle = front ? 0 : Math.PI;
  for (let i = 0; i < 12; i++) { const turn = Math.asin(clamp(x / body(y, angle), -0.99, 0.99)); angle = front ? turn : Math.PI - turn; }
  return new THREE.Vector3(x, y, Math.cos(angle) * body(y, angle));
}

/** A strip of cloth that lies on the body along a path. */
function ribbon(body, path, width, closed) {
  const curve = new THREE.CatmullRomCurve3(path, closed), at = new THREE.Vector3(), way = new THREE.Vector3(), out = new THREE.Vector3(), side = new THREE.Vector3();
  return tie(sheet(84, 6, (u, v) => {
    curve.getPointAt(closed ? u % 1 : u, at);
    curve.getTangentAt(closed ? u % 1 : u, way);
    out.set(at.x * 0.6, Math.max(0, at.y - 1.39) * 2.4, at.z).normalize();
    side.crossVectors(way, out).normalize();
    // Gathered where it crosses the shoulder.
    at.addScaledVector(side, (v - 0.5) * width * (1 - smoothstep(at.y, 1.3, 1.45) * 0.45));
    const near = at.y > LOW && at.y < 1.42 ? body(at.y, Math.atan2(at.x, at.z)) : 0, now = Math.hypot(at.x, at.z);
    if (near > now) { at.x *= near / now; at.z *= near / now; }
    return at.addScaledVector(out, 0.015 + Math.sin(v * Math.PI * 4) * 0.0025).toArray();
  }), (x, y) => (y > 1.06 ? onSpine() : onWaist(x, y)));
}

const PIECES = {
  skirt(body, { hem = 0.1, pleats, flare = 1 }) {
    const radius = skirtRadius(body, { flare });
    return tie(sheet(64, 34, (u, v) => {
      const angle = u * Math.PI * 2, y = lerp(TOP_OF_SKIRT, hem, v), low = smoothstep(v, 0.1, 0.9);
      const folds = pleats ? Math.sin(angle * 16) * 0.008 * low : Math.sin(angle * 5 + 0.6) * 0.006 * low;
      // One edge of the wrapped cloth lies on top of the rest.
      const wrap = smoothstep(angle, 0.5, 0.56) * (1 - smoothstep(angle, 0.56, 2.4)) * 0.007;
      return point(radius(y, angle) + folds + wrap, angle, y);
    }), onLegs);
  },
  apron(body) {
    const radius = skirtRadius(body, {});
    return tie(sheet(16, 20, (u, v) => {
      const angle = lerp(-0.72, 0.72, u), y = lerp(TOP_OF_SKIRT, 0.24, v);
      return point(radius(y, angle) + 0.014, angle, y);
    }), onLegs);
  },
  belt(body) {
    return tie(sheet(48, 9, (u, v) => {
      const angle = u * Math.PI * 2, y = lerp(1.065, 0.965, v) + Math.sin(angle + 0.7) * 0.006;
      // A long cloth wound around the waist three times.
      return point(body(y, angle) + 0.022 + Math.abs(Math.sin(v * Math.PI * 3)) * 0.008, angle, y);
    }), onWaist);
  },
  /** From one shoulder to the opposite hip, in front and behind. Its ends are under the belt. */
  sash(body, { width = 0.075 }) {
    const side = (front) => Array.from({ length: 21 }, (_, i) => onCloth(body, lerp(-0.13, 0.098, i / 20), lerp(1.0, 1.425, i / 20), front));
    return ribbon(body, [...side(true), new THREE.Vector3(0.1, 1.468, -0.006), ...side(false).reverse(), new THREE.Vector3(-0.165, 0.995, 0)], width, true);
  },
  /** A long scarf around the neck. Both ends hang down in front. */
  stole(body, { width = 0.078, length = 0.36 }) {
    const end = (side) => Array.from({ length: 12 }, (_, i) => onCloth(body, side * lerp(0.082, 0.07, i / 11), lerp(1.42, 1.42 - length * (side > 0 ? 1 : 0.86), i / 11), true));
    const around = [-0.09, -0.05, 0, 0.05, 0.09].map((x) => new THREE.Vector3(x, 1.468 + (0.09 - Math.abs(x)) * 0.2, -0.012 - Math.cos((x / 0.09) * 1.4) * 0.066));
    return ribbon(body, [...end(-1).reverse(), ...around, ...end(1)], width, false);
  },
  /** Without sleeves: two fronts, a back and the parts over the shoulders. `wrap` closes it in front. */
  waistcoat(body, { wrap }) {
    const bottom = wrap ? 0.98 : 0.92, top = 1.42, arm = 1.27, gap = 0.016, half = Math.PI / 2;
    const hole = (y) => smoothstep(y, arm - 0.02, arm + 0.07) * 0.62;
    const opening = (y) => (wrap ? smoothstep(y, 1.2, 1.43) * 0.5 : 0.1 + smoothstep(y, 1.2, 1.43) * 0.42);
    // An open one hangs over the belt. A robe is held together by it.
    const over = (y) => (wrap ? 0 : (1 - smoothstep(y, 1.04, 1.16)) * 0.021);
    const at = (y, angle) => point(body(y, angle) + gap + over(y), angle, y);
    const parts = [sheet(28, 22, (u, v) => { const y = lerp(top, bottom, v), from = half + hole(y); return at(y, lerp(from, Math.PI * 2 - from, u)); })];
    for (const side of SIDES) {
      parts.push(sheet(16, 22, (u, v) => { const y = lerp(top, bottom, v); return at(y, side * lerp(opening(y), half - hole(y), u)); }, { flip: side < 0 }));
      parts.push(sheet(8, 8, (u, v) => {
        const front = at(top, side * lerp(opening(top), half - hole(top), u)), from = half + hole(top), back = at(top, side * lerp(Math.PI, from, lerp(0.16, 1, u)));
        const x = lerp(front[0], back[0], v), high = 1.475 - Math.max(0, Math.abs(x) - 0.06) * 0.42;
        return [x, lerp(top, high + gap, Math.sin(v * Math.PI)), lerp(front[2], back[2], v)];
      }, { flip: side > 0 }));
    }
    return parts.map((part) => tie(part, (x, y) => (y > 1.06 ? onSpine() : onWaist(x, y))));
  },
};

/** Puts on everything that belongs to a dress. */
export function wearCostume(person, { pieces, hat, crossed }, garment, build, add) {
  const body = tailor(garment, build), { face, root } = person;
  pieces.forEach(([kind, colour, options = {}], i) => {
    if (kind === 'necklace') return;
    const { pattern, bands, border } = options, map = pattern || bands || border ? createCloth({ colour, pattern, bands, border, kind }) : null;
    const material = (person.mat[`piece${i}`] = new THREE.MeshStandardMaterial({ color: map ? 0xffffff : colour, roughness: 0.92, side: THREE.DoubleSide, map }));
    // From far away the picture is left out, and the cloth has one colour.
    material.userData.dye = new THREE.Color(colour);
    for (const geometry of [PIECES[kind](body, options)].flat()) {
      const mesh = new THREE.SkinnedMesh(geometry, material);
      mesh.bind(person.skeleton, new THREE.Matrix4());
      mesh.castShadow = kind === 'skirt' || kind === 'waistcoat';
      mesh.receiveShadow = true;
      mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.85, 0), 1.2);
      root.add(mesh);
    }
  });
  const jewel = pieces.find(([kind]) => kind === 'necklace');
  if (jewel) necklace(person, body, jewel[1], jewel[2], add);
  if (crossed) crossing(person, body, add);
  if (hat) HATS[hat[0]](person, face, hat, add);
}

const SPINE_AT = HIP + 0.05;
/** On the chest, where a height and a direction meet the cloth, measured from the waist. */
const onChest = (body, y, angle, gap) => { const [x, , z] = point(body(y, angle) + gap, angle, y); return new THREE.Vector3(x, y - SPINE_AT, z); };

/** A daura and a cholo close across the chest, and are tied at the side. */
function crossing(person, body, add) {
  person.mat.seam = new THREE.MeshStandardMaterial({ color: new THREE.Color(person.look.shirt).lerp(new THREE.Color(person.look.lashes ? 0xe0ad3c : 0x8a7f6c), 0.55), roughness: 0.9 });
  const line = new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => onChest(body, lerp(1.43, 1.13, i / 8), lerp(0.42, -0.95, i / 8), 0.002)));
  add(person.spine, new THREE.TubeGeometry(line, 24, 0.0032, 6), person.mat.seam);
  for (const [y, angle] of [[1.34, -0.02], [1.18, -0.75]]) {
    for (const turn of [-0.7, 0.55]) add(person.spine, new THREE.CapsuleGeometry(0.003, 0.02, 3, 6), person.mat.seam, ...onChest(body, y - 0.012, angle + turn * 0.12, 0.005).toArray()).rotation.z = turn;
  }
  add(person.spine, new THREE.TorusGeometry(0.061, 0.0075, 8, 30).rotateX(Math.PI / 2 + 0.24).scale(1, 1, 1), person.mat.seam, 0, 1.49 - SPINE_AT, 0);
}

function necklace(person, body, colour, { coins } = {}, add) {
  const material = (person.mat.beads = new THREE.MeshStandardMaterial({ color: colour, roughness: 0.35, metalness: coins ? 0.35 : 0.1 }));
  for (const low of coins ? [1.335, 1.375] : [1.31, 1.345, 1.38]) {
    const points = [];
    for (let i = 0; i <= 14; i++) { const a = lerp(-1.25, 1.25, i / 14), y = low + (Math.abs(a) / 1.25) ** 2 * (1.452 - low); points.push(onChest(body, y, a * 0.82, 0.011)); }
    add(person.spine, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 40, 0.0042, 6), material);
    if (coins && low < 1.34) {
      const gold = person.mat.gold;
      for (let i = 3; i <= 11; i++) add(person.spine, new THREE.CylinderGeometry(0.0125, 0.0125, 0.0025, 14).rotateX(Math.PI / 2), gold, points[i].x, points[i].y - 0.013, points[i].z + 0.003).rotation.y = Math.atan2(points[i].x, points[i].z);
    }
  }
}

const HATS = {
  /** The Nepali cap, in plain cloth or in Dhaka weave. Higher on one side. */
  topi(person, face, [, colour, pattern], add) {
    const cap = new THREE.Group();
    cap.name = 'cap';
    cap.position.set(0, 0.056, -0.016);
    cap.rotation.set(-0.12, 0, 0.05);
    cap.scale.set(1.14, 1.14, 1.27);
    face.add(cap);
    const material = (person.mat.hat = new THREE.MeshStandardMaterial({ color: pattern ? 0xffffff : colour, roughness: 0.9, map: pattern ? createCloth({ colour, pattern, kind: 'topi' }) : null }));
    material.userData.dye = new THREE.Color(colour);
    const outline = [[0.0925, 0], [0.0925, 0.035], [0.088, 0.072], [0.077, 0.09], [0.042, 0.084], [0, 0.078]];
    const curve = new THREE.CatmullRomCurve3(outline.map(([r, y]) => new THREE.Vector3(r, y, 0)), false, 'centripetal');
    const shape = new THREE.LatheGeometry(curve.getPoints(24).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y)), 36);
    const p = shape.attributes.position, uv = shape.attributes.uv;
    for (let i = 0; i < p.count; i++) { if (p.getY(i) > 0.05) p.setY(i, p.getY(i) + p.getX(i) * 0.16); }
    shape.computeVertexNormals();
    add(cap, shape, material, 0, 0, 0, true);
  },
  /** A warm round hat with its brim turned up. */
  woollen(person, face, [, colour, brim], add) {
    const cap = new THREE.Group();
    cap.name = 'cap';
    cap.position.set(0, 0.052, -0.014);
    cap.rotation.x = -0.1;
    cap.scale.set(1.2, 1.2, 1.33);
    face.add(cap);
    person.mat.hat = new THREE.MeshStandardMaterial({ color: colour, roughness: 0.95 });
    person.mat.brim = new THREE.MeshStandardMaterial({ color: brim, roughness: 1 });
    add(cap, new THREE.SphereGeometry(0.094, 30, 14, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.98, 1), person.mat.hat, 0, 0.012, 0, true);
    add(cap, new THREE.TorusGeometry(0.096, 0.0155, 12, 36).scale(1, 1, 1.7).rotateX(Math.PI / 2), person.mat.brim, 0, 0.016, 0, true);
  },
};
