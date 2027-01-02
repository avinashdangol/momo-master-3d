import * as THREE from 'three';
import { box, createRidge, createTree, flatBox, lit } from './streetParts.js';
import { seededRandom } from './textures.js';
import { Builder } from './vehicles.js';

/** The views behind the stalls outside Kathmandu. Both are our own design, inspired by the places and not copies of them. */
const flat = (color) => new THREE.MeshBasicMaterial({ color, fog: false });
const v = (x, y, z) => new THREE.Vector3(x, y, z);
// One material for everything with its colours in the corners, so that it can be drawn together.
const PAINT = lit({ vertexColors: true });
const painted = (builder) => {
  const mesh = new THREE.Mesh(builder.build(), PAINT);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
};
const place = (street, mesh, x, y, z, turn = 0, scale = 1) => {
  mesh.position.set(x, y, z);
  mesh.rotation.y = turn;
  mesh.scale.setScalar(scale);
  street.add(mesh);
};
const waves = (z, height, seed, rough, color) => {
  const points = [[-44, 0]];
  for (let x = -44; x <= 44; x += 1) points.push([x, height + Math.sin(x * 0.21 + seed) * 0.5 + Math.sin(x * 0.9 + seed) * rough + Math.sin(x * 2.3 + seed * 2) * rough * 0.7]);
  return createRidge([...points, [44, 0]], z, flat(color));
};

function rhino() {
  const b = new Builder(), skin = 0x85817c, dark = 0x6f6b67;
  b.ball(0.62, skin, 0, 0.98, 0, [1.5, 0.86, 0.9]).ball(0.5, skin, 0.62, 1.02, 0, [1, 0.98, 0.95]).ball(0.5, skin, -0.62, 1, 0, [1, 1, 0.98]);
  b.ball(0.3, skin, 1.18, 0.86, 0, [1.35, 0.85, 0.78]).ball(0.19, dark, 1.52, 0.72, 0, [1.1, 0.85, 0.95]);
  b.add(new THREE.ConeGeometry(0.075, 0.3, 14).rotateZ(-0.2), 0x4d4843, 1.6, 0.95, 0);
  for (const z of [-0.17, 0.17]) b.ball(0.085, dark, 0.98, 1.17, z, [0.6, 1.2, 0.5]).ball(0.022, 0x1d1a18, 1.34, 0.93, z * 1.25);
  for (const x of [-0.68, 0.6]) for (const z of [-0.27, 0.27]) b.add(new THREE.CylinderGeometry(0.17, 0.15, 0.72, 16), skin, x, 0.36, z).add(new THREE.CylinderGeometry(0.165, 0.17, 0.08, 16), dark, x, 0.04, z);
  // Folds of the skin that look like plates.
  for (const [x, size] of [[0.33, 0.56], [-0.3, 0.56]]) b.add(new THREE.TorusGeometry(size, 0.035, 10, 30).rotateY(Math.PI / 2).scale(1, 0.95, 0.94), dark, x, 0.99, 0);
  return b.bar(v(-1.08, 1.2, 0), v(-1.17, 0.8, 0), 0.03, dark);
}

function deer() {
  const b = new Builder(), coat = 0xb0703c, light = 0xe9d8bd;
  b.ball(0.24, coat, 0, 0.74, 0, [1.6, 0.9, 0.8]).bar(v(0.3, 0.8, 0), v(0.46, 1.12, 0), 0.075, coat).ball(0.1, coat, 0.52, 1.18, 0, [1.4, 0.85, 0.8]).ball(0.045, 0x3a2a20, 0.66, 1.16, 0);
  for (const z of [-0.08, 0.08]) b.ball(0.05, coat, 0.44, 1.27, z, [0.5, 1.3, 0.6]);
  for (const x of [-0.26, 0.24]) for (const z of [-0.09, 0.09]) b.bar(v(x, 0.62, z), v(x, 0.05, z), 0.032, coat);
  for (let i = 0; i < 14; i++) b.ball(0.018, light, -0.3 + (i % 7) * 0.09, 0.8 + (i > 6 ? 0.07 : 0), (i % 2 ? 1 : -1) * 0.19);
  return b.ball(0.06, light, -0.38, 0.78, 0);
}

/** Half earth, half grass: a house as in the villages of the Tharu, with patterns of our own on the wall. */
function mudHouse(width, seed) {
  const b = new Builder(), random = seededRandom(seed), earth = 0xc08a58, white = 0xf1e4cc, red = 0x9c4327, thatch = [0xb89452, 0xa9863f, 0xc4a263];
  b.box(width, 2.3, 2.2, earth, 0, 1.15, 0).box(width + 0.3, 0.28, 2.7, 0xa87446, 0, 0.14, 0).box(0.85, 1.65, 0.06, 0x5b3a22, 0.1, 1.08, 1.11).box(1.05, 0.1, 0.1, 0x3f2918, 0.1, 1.95, 1.12);
  for (const x of [-width / 2 + 0.85, width / 2 - 0.75]) b.box(0.6, 0.55, 0.05, 0x3a2719, x, 1.5, 1.11).box(0.72, 0.07, 0.09, 0x6c4528, x, 1.81, 1.12).box(0.72, 0.07, 0.09, 0x6c4528, x, 1.2, 1.12);
  // A painted band: triangles, dots and lines.
  b.box(width, 0.05, 0.03, white, 0, 0.98, 1.11).box(width, 0.05, 0.03, red, 0, 0.42, 1.11);
  for (let x = -width / 2 + 0.2; x < width / 2 - 0.1; x += 0.3) if (x < -0.45 || x > 0.65) b.add(new THREE.CircleGeometry(0.13, 3).rotateZ(Math.PI / 2), Math.round(x * 10) % 2 ? white : red, x, 0.68, 1.125).add(new THREE.CircleGeometry(0.03, 12), white, x + 0.15, 0.83, 1.125);
  // A thick roof of grass in layers.
  for (const side of [1, -1]) for (let i = 0; i < 6; i++) b.add(new THREE.BoxGeometry(width + 1.1 - i * 0.06, 0.17, 0.62).rotateX(side * 0.66), thatch[Math.floor(random() * 3)], 0, 2.25 + i * 0.25, side * (1.72 - i * 0.33));
  return b.box(width + 0.9, 0.2, 0.4, thatch[1], 0, 3.72, 0);
}

/** Chitwan: a river with a dugout canoe, tall grass with a rhino and deer, and the forest behind. */
export function buildJungle(street) {
  const random = seededRandom(41);
  street.userData.mist = 0.45;
  const grass = flatBox(70, 7, lit({ color: 0x7c8f45 }), 0, 0.012, -9), bank = flatBox(90, 20, lit({ color: 0x8f9a4b }), 0, 0.13, -30), water = flatBox(90, 9.4, lit({ color: 0x5f9384, emissive: 0x28443d, emissiveIntensity: 0.55 }), 0, 0.03, -16.2);
  street.add(grass, bank, water);
  const ripple = lit({ color: 0xa3b8a5 }), sand = lit({ color: 0xcbb585 });
  for (let i = 0; i < 34; i++) street.add(flatBox(0.8 + random() * 2.4, 0.03, ripple, (random() - 0.5) * 44, 0.05, -12.8 - random() * 7));
  for (let x = -24; x < 24; x += 2.3) street.add(box(2.6, 0.16, 0.9 + random() * 0.5, sand, x, 0.06, -20.6 + Math.sin(x) * 0.2));

  // Tall grass on the other bank, one mesh for all blades.
  const blades = new THREE.InstancedMesh(new THREE.ConeGeometry(0.06, 1, 4), lit({ color: 0xffffff }), 1500), at = new THREE.Object3D(), color = new THREE.Color();
  for (let i = 0; i < 1500; i++) {
    const near = i < 260;
    at.position.set((random() - 0.5) * (near ? 34 : 46), 0, near ? -11 - random() * 0.7 : -22 - random() * 7);
    const height = near ? 0.25 + random() * 0.3 : 0.7 + random() * 0.9;
    at.scale.set(1, height, 1);
    at.position.y = height / 2;
    at.rotation.set((random() - 0.5) * 0.35, random() * 3, (random() - 0.5) * 0.35);
    at.updateMatrix();
    blades.setMatrixAt(i, at.matrix);
    blades.setColorAt(i, color.setHSL(0.15 + random() * 0.07, 0.42, 0.36 + random() * 0.2));
  }
  street.add(blades);

  street.add(waves(-46, 4.6, 3, 0.08, 0x9db3b4), waves(-41, 3.3, 8, 0.2, 0x6c8c62), waves(-37, 2.5, 1, 0.28, 0x4c7242));
  for (let i = 0; i < 13; i++) { const x = -23 + i * 3.8 + random(), height = 3.4 + random() * 1.6; street.add(createTree(x, -31 - random() * 2.5, height, i + 60)); }
  for (const [x, z, height] of [[-7.9, -10.9, 3.5], [8.2, -10.8, 3.2], [-15.5, -10.6, 4]]) street.add(createTree(x, z, height, x + 90));
  place(street, painted(rhino()), 0.5, 0.02, -10.3, 0.2, 0.85);
  place(street, painted(rhino()), 10.5, 0.1, -23.4, Math.PI - 0.3, 1.1);
  for (const [x, z, turn] of [[-3.1, -10.5, 0.25], [-4.5, -10.9, 2.7], [-9.5, -22, 0.4]]) place(street, painted(deer()), x, 0.1, z, turn, 1.15);

  // A canoe cut from one tree, and the wooden tower to look out for animals.
  const canoe = new Builder();
  canoe.add(new THREE.CapsuleGeometry(0.28, 4.2, 8, 18).rotateZ(Math.PI / 2).scale(1, 0.72, 1), 0x6a4528, 0, 0.12, 0).box(3.9, 0.05, 0.34, 0x3a2616, 0, 0.31, 0);
  for (const x of [-1.2, 0, 1.2]) canoe.box(0.2, 0.05, 0.46, 0x9a6d40, x, 0.35, 0);
  place(street, painted(canoe), 4.6, 0.03, -12.1, 0.1);
  const tower = new Builder();
  for (const x of [-0.9, 0.9]) for (const z of [-0.7, 0.7]) tower.bar(v(x * 1.25, 0, z * 1.25), v(x, 3.1, z), 0.075, 0x6b472b);
  tower.box(2.3, 0.12, 1.9, 0x8a5f38, 0, 3.1, 0);
  for (const y of [3.45, 3.8]) for (const z of [-0.9, 0.9]) tower.box(2.3, 0.07, 0.07, 0x7a5230, 0, y, z);
  for (const x of [-1.05, 1.05]) for (const z of [-0.85, 0.85]) tower.box(0.09, 1.7, 0.09, 0x6b472b, x, 3.95, z);
  tower.add(new THREE.ConeGeometry(1.95, 1.05, 4).rotateY(Math.PI / 4).scale(1, 1, 0.85), 0xb08c49, 0, 5.3, 0);
  for (let i = 0; i < 9; i++) tower.box(0.6, 0.05, 0.05, 0x8a5f38, 0, 0.3 + i * 0.33, 1.0 - i * 0.025);
  place(street, painted(tower), 13.6, 0, -23.5, -0.25, 1.1);

  place(street, painted(mudHouse(5.2, 5)), -12.2, 0, -10.6, 0.06);
  place(street, painted(mudHouse(5, 9)), 12.3, 0, -10.6, -0.06);
}

function yak(load) {
  const b = new Builder(), coat = 0x2f2622, light = 0x4a3c34;
  b.ball(0.5, coat, 0, 0.95, 0, [1.55, 0.85, 0.85]).ball(0.4, coat, 0.48, 1.15, 0, [1, 0.95, 0.9]).ball(0.22, coat, 1.02, 0.95, 0, [1.3, 0.95, 0.9]).ball(0.13, 0x9b8a7c, 1.25, 0.86, 0, [0.9, 0.85, 1]);
  // Long hair hangs down at the sides.
  for (let i = 0; i < 11; i++) for (const z of [-1, 1]) b.add(new THREE.ConeGeometry(0.11, 0.62, 8).rotateX(Math.PI), i % 2 ? coat : light, -0.68 + i * 0.13, 0.62, z * 0.34);
  for (const x of [-0.5, 0.5]) for (const z of [-0.2, 0.2]) b.add(new THREE.CylinderGeometry(0.09, 0.075, 0.5, 12), coat, x, 0.25, z);
  for (const z of [-1, 1]) b.bar(v(1, 1.12, z * 0.14), v(1.02, 1.2, z * 0.36), 0.032, 0xd9ccb4).bar(v(1.02, 1.2, z * 0.36), v(1.08, 1.42, z * 0.4), 0.022, 0xd9ccb4).ball(0.022, 0x0f0c0b, 1.17, 1.03, z * 0.17).ball(0.03, load, 0.9, 1.1, z * 0.2);
  b.ball(0.16, light, -0.85, 0.75, 0, [0.7, 1.9, 0.7]);
  return b.box(0.62, 0.07, 0.95, 0xb5342b, 0, 1.4, 0).box(0.55, 0.42, 0.3, load, 0, 1.2, 0.52).box(0.55, 0.42, 0.3, load, 0, 1.2, -0.52).box(0.45, 0.24, 0.6, 0xd9b36a, 0, 1.54, 0);
}

/** Namche: stone lodges on terraces, yaks with loads, pines, and very high mountains close by. */
export function buildMountainVillage(street) {
  const random = seededRandom(77), stones = [0x9a958c, 0x857f76, 0xaaa59a, 0x77736c].map((color) => lit({ color })), stone = () => stones[Math.floor(random() * 4)];
  street.userData.mist = 0.3;
  // The path is made of large flat stones.
  for (let x = -17; x < 17; x += 0.92) for (const z of [-5.1, -6, -6.9]) street.add(flatBox(0.86 - random() * 0.08, 0.84 - random() * 0.08, stone(), x + (z < -5.5 && z > -6.5 ? 0.45 : 0), 0.022, z));

  // Mountains: snow in front of the sky, darker rock below, and shadow on one side of each peak.
  const peaks = [[-36, 3.6], [-30, 5.2], [-26.5, 4.3], [-20.5, 7.4], [-17.2, 5.5], [-14.6, 6.5], [-10.5, 4.3], [-5, 5.8], [-1, 4.8], [4.5, 6], [8.6, 4.5], [13.6, 7.8], [15.6, 6.2], [17.2, 6.9], [22, 4.5], [28.5, 5.6], [36, 3.4]];
  street.add(createRidge([[-36, 0], ...peaks, [36, 0]], -46, flat(0xeef2f8)));
  for (let i = 1; i < peaks.length - 1; i++) {
    const [x, y] = peaks[i], [nx, ny] = peaks[i + 1], [px, py] = peaks[i - 1];
    if (y < ny && y < py) continue;
    street.add(createRidge([[x, y], [nx, ny], [(x + nx) / 2, ny * 0.72], [x + 0.9, y * 0.7], [x + 0.35, y * 0.84]], -45.9, flat(0xb4c1d8)));
  }
  const rock = [[-36, 0]];
  for (let x = -36; x <= 36; x += 1) rock.push([x, 2.7 + Math.sin(x * 0.33 + 1) * 0.5 + (x % 2 ? 0.4 : -0.25)]);
  street.add(createRidge([...rock, [36, 0]], -45, flat(0x7c8498)), waves(-41, 1.9, 5, 0.1, 0x66786a), waves(-38, 1.2, 2, 0.16, 0x4f6a50));

  // Terraces that rise behind the path, each with a dry stone wall and houses.
  const roofs = [0x2f6ca3, 0x3f8a66, 0xb8402f, 0x2f6ca3, 0x7a3f8a];
  const terraces = [[-9.6, 0, 0.5], [-15, 0.5, 0.35], [-20.5, 0.85, 0.35], [-26, 1.2, 0.3]];
  const walls = new Builder(), shade = [0x9a958c, 0x857f76, 0xaaa59a, 0x77736c];
  for (const [z, low, high] of terraces) {
    street.add(box(60, low + high, 5.6, lit({ color: 0x7d8a55 }), 0, (low + high) / 2 - 0.02, z - 2.85));
    for (let y = low + 0.12; y < low + high; y += 0.25) for (let x = -20; x < 20; x += 0.52) walls.box(0.49 - random() * 0.05, 0.23, 0.2 + random() * 0.05, shade[Math.floor(random() * 4)], x + (Math.round(y * 4) % 2) * 0.26, y, z);
  }
  street.add(painted(walls));

  const glass = lit({ color: 0x3a4a57, emissive: 0xffb45e, emissiveIntensity: 0.3 });
  street.userData.glowing.push(glass);
  const lodge = (x, z, y, width, floors, roof, seed, scale = 1) => {
    const b = new Builder(), some = seededRandom(seed), height = floors * 1.75, frame = [0x2c6e8f, 0xa8442e, 0x3c7a52][seed % 3];
    b.box(width, height, 2, 0xb7b0a2, 0, height / 2, 0);
    for (let row = 0.14; row < height; row += 0.27) for (let sx = -width / 2 + 0.2; sx < width / 2 - 0.1; sx += 0.42) b.box(0.38 - some() * 0.08, 0.23, 0.05, shade[Math.floor(some() * 4)], sx, row, 1);
    for (let floor = 0; floor < floors; floor++) for (let wx = -width / 2 + 0.75; wx < width / 2 - 0.4; wx += 1.15) {
      const wy = floor * 1.75 + 1;
      b.box(0.86, 1.02, 0.1, frame, wx, wy, 1.03).box(0.98, 0.09, 0.14, 0xf0ead9, wx, wy + 0.53, 1.05).box(0.06, 0.9, 0.05, 0xf0ead9, wx, wy, 1.11);
      street.add(box(0.7 * scale, 0.86 * scale, 0.04, glass, x + wx * scale, y + wy * scale, z + 1.09 * scale));
    }
    for (const side of [1, -1]) b.add(new THREE.BoxGeometry(width + 0.5, 0.08, 1.5).rotateX(side * 0.5), roof, 0, height + 0.3, side * 0.63);
    for (const end of [-1, 1]) b.add(new THREE.CylinderGeometry(0.62, 0.62, 0.1, 3).rotateX(Math.PI / 2).rotateZ(Math.PI).scale(1.5, 0.75, 1).rotateY(Math.PI / 2), 0xa9a294, end * (width / 2 - 0.06), height + 0.2, 0);
    place(street, painted(b), x, y, z, 0, scale);
  };
  lodge(-12.4, -11.2, 0.5, 5.4, 2, roofs[0], 3);
  lodge(12.7, -11.2, 0.5, 5.6, 2, roofs[2], 4);
  // Smaller ones further up, low enough to leave the mountains free.
  [-13.5, -10, -6.6, -3.4, 0.2, 3.4, 6.8, 10.1, 13.6].forEach((x, i) => lodge(x, -16.6, 0.85, 4, 1, roofs[i % 5], i + 7, 0.66));
  [-15, -11.9, -8.3, -4.8, 1.6, 5, 8.6, 12, 15.2].forEach((x, i) => lodge(x, -22, 1.2, 4, 1, roofs[(i + 2) % 5], i + 20, 0.62));

  const pine = (x, y, z, height) => {
    const b = new Builder();
    b.add(new THREE.CylinderGeometry(0.08, 0.13, height * 0.35, 10), 0x5d4230, 0, height * 0.17, 0);
    for (let i = 0; i < 5; i++) b.add(new THREE.ConeGeometry((0.78 - i * 0.13) * height * 0.3, height * 0.3, 12), i % 2 ? 0x2f5a3d : 0x376746, 0, height * (0.33 + i * 0.145), 0);
    place(street, painted(b), x, y, z);
  };
  for (const [x, y, z, height] of [[-8.8, 0.5, -10.7, 2.9], [8.9, 0.5, -10.6, 2.6], [-16.5, 0.5, -10.5, 4], [-8.2, 0.85, -15.9, 1.8], [8.5, 0.85, -15.9, 1.9], [-13.6, 1.2, -21.4, 2.2], [-10, 1.5, -27, 2], [10.4, 1.5, -27, 2.2], [13.9, 1.2, -21.4, 2]]) pine(x, y, z, height);
  place(street, painted(yak(0x3d6f9c)), -2.1, 0.02, -6.3, 0.12, 0.95);
  place(street, painted(yak(0x4f8f5b)), 2.2, 0.02, -7, 0.3, 0.9);
}
