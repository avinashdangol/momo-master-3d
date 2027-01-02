import * as THREE from 'three';
import { rectangle } from '../../world/Obstacles.js';
import { readCity } from '../../world/cityFile.js';
import { SHELF } from '../keepsakes.js';
import { SEATS, TABLES } from '../places.js';

/** What every town that one can walk through has in common. */

/** Things around the stall that nobody can walk through, in scene metres. */
export const AROUND_THE_STALL = [
  rectangle(0, 0, 5.7, 1.7), rectangle(3.3, 0.3, 0.7, 0.7), rectangle(-3.15, 0.95, 1, 0.35), rectangle(-4.7, -0.9, 1.3, 1, 0.25),
  ...TABLES.map(({ x, z, width, depth }) => rectangle(x, z, width, depth)),
  ...SEATS.map(({ x, z }) => rectangle(x, z, 0.36, 0.36)),
  rectangle(SHELF.x, SHELF.z, SHELF.width, SHELF.depth, -SHELF.turn),
  rectangle(-5.7, -3.3, 0.6, 0.6), rectangle(3.9, -3.2, 0.6, 0.6),
].map((points) => ({ points, height: 1 }));

/** A packed file. Some servers unpack it on the way. */
export async function loadFile(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`The file answered ${response.status}`);
  const file = await response.arrayBuffer(), [first, second] = new Uint8Array(file, 0, 2);
  return first === 0x1f && second === 0x8b ? new Response(new Blob([file]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : file;
}

/** The houses, roads and waters of a city. Null when they could not be loaded. */
export async function loadCity(url, toScene) {
  try {
    return readCity(await loadFile(url), toScene);
  } catch (error) {
    console.warn(error);
    return null;
  }
}

/** Where one can walk on the map of a city, a little inside of its edge. */
export function limitsOf({ limits }) {
  const [west, north, east, south] = limits.map((value, i) => value + (i < 2 ? 14 : -14));
  return [[west, north], [east, north], [east, south], [west, south]];
}

/** The hills around the valley, far behind the roofs. Their colour follows the haze. */
export function createHills(base = 34, tint = null, depth = 2) {
  const points = [], index = [], steps = 90;
  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2, x = Math.sin(angle) * 330, z = Math.cos(angle) * 330;
    const height = base + (Math.sin(angle * 3 + 1) * 12 + Math.sin(angle * 7) * 7 + Math.sin(angle * 17) * 3) * (base / 34);
    points.push(x, -depth, z, x, height, z);
    if (i < steps) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.setIndex(index);
  const material = new THREE.MeshBasicMaterial({ color: 0x8fa3b4, fog: false, side: THREE.DoubleSide });
  // Green hills close by, or blue ones far away.
  if (tint) material.userData = { tint, strength: 0.62 };
  return new THREE.Mesh(geometry, material);
}

/**
 * Snow mountains behind the hills. `peaks` are [degrees to the east of north, height in degrees], `north` is the
 * direction of north in the scene. They stand one and a half times as high as in reality, as they feel when one is there.
 */
export function createPeaks(peaks, north) {
  const FAR = 338, STEP = 1, rad = Math.PI / 180, rough = (x) => Math.sin(x * 2.1) * 0.5 + Math.sin(x * 5.3 + 1) * 0.3 + Math.sin(x * 11.7 + 2) * 0.2;
  const from = peaks[0][0] - 14, to = peaks.at(-1)[0] + 14, crest = (at) => {
    let height = 3.2 + rough(at * 0.35) * 0.9;
    for (const [where, high] of peaks) height = Math.max(height, high - Math.abs(at - where) ** 0.95 * 0.72 + rough(at) * 0.2 * Math.min(1, Math.abs(at - where)));
    return height;
  };
  const columns = Math.round((to - from) / STEP), rows = [1, 0.82, 0.62, 0.4, 0], spots = [];
  for (let i = 0; i <= columns; i++) {
    const at = from + i * STEP, high = crest(at);
    spots.push(rows.map((share, row) => {
      const inner = row > 0 && row < 4, angle = north - (at + (inner ? rough(at * 1.1 + row * 9) * 0.5 : 0)) * rad, height = Math.tan(high * 1.5 * rad * (share + (inner ? rough(at * 1.3 + row * 5) * 0.06 : 0))) * FAR;
      return [Math.sin(angle) * FAR, height, Math.cos(angle) * FAR, height];
    }));
  }
  const positions = [], colors = [], color = new THREE.Color();
  const face = (a, b, c) => {
    // The sun comes from the side: one flank of every ridge is bright, the other one blue.
    const slope = (a[1] + b[1] + c[1]) / 3, turn = Math.sin(a[0] * 1.7 + a[1] * 0.9 + c[1] * 1.3), lit = THREE.MathUtils.clamp((b[1] - a[1]) * 0.14 + turn * 0.3 + 0.55, 0, 1);
    color.set(slope < 24 ? 0x5f7286 : 0xffffff).lerp(new THREE.Color(slope < 24 ? 0x8499ab : 0x9db4cf), slope < 24 ? lit : 1 - lit);
    if (slope >= 24 && turn > 0.72 && slope < 55) color.set(0x8c9aaa);
    // Further down everything disappears in the haze.
    for (const [x, y, z] of [a, b, c]) { const clear = THREE.MathUtils.smoothstep(y, 14, 58); positions.push(x, y, z); colors.push(...[color.r, color.g, color.b].map((value, i) => THREE.MathUtils.lerp([0.5, 0.58, 0.68][i], value, clear))); }
  };
  for (let i = 0; i < columns; i++) for (let row = 0; row < 4; row++) {
    const [a, b, c, d] = [spots[i][row + 1], spots[i + 1][row + 1], spots[i + 1][row], spots[i][row]];
    face(a, b, c);
    face(a, c, d);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide }));
  // In the light of the haze: white at noon, golden in the evening, dark blue at night.
  mesh.onBeforeRender = (renderer, { fog }) => { if (fog) mesh.material.color.copy(fog.color).multiplyScalar(1.3); };
  return mesh;
}
