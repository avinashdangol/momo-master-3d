import * as THREE from 'three';
import { SEATS, TABLES } from './places.js';
import { mergeStatic } from './mergeStatic.js';
import { COLOR } from './palette.js';
import { asphaltTexture, brickTexture, latticeTexture, pavingTexture, relief, seededRandom, woodTexture } from './textures.js';

/** Both edges of the road behind the pavement where customers eat. */
const ROAD = { near: -4.45, far: -8.05 };
const SHOP_COLORS = [0xc4452f, 0xe0a63a, 0x4f8f5b, 0x3f6f9c, 0xe8dcc0, 0x8d4f7a];

// Lambert is much cheaper than Standard, and nobody inspects the street up close.
const lit = (options) => new THREE.MeshLambertMaterial(options);

function box(width, height, depth, material, x, y, z) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

/** The street behind the stall. Nothing here is interactive. */
export function createStreet(city = 'kathmandu') {
  const street = new THREE.Group();
  /** Changed by the weather and the time of day. */
  street.userData = { wet: [], glowing: [] };
  const stone = (map, name, options) => {
    const material = new THREE.MeshStandardMaterial({ map, ...relief(name, map, options) });
    street.userData.wet.push(material);
    return material;
  };
  const open = city === 'basantapur', [width, depth] = open ? [700, 700] : [50, 30];
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), stone(pavingTexture([width * 0.28, depth * 0.28]), 'paving', { depth: 0.8, roughness: [0.78, 1] }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  street.add(ground);

  // The houses of Basantapur come from the map. They are added when they are ready.
  if (!open) buildRoad(street, stone);
  if (city === 'pokhara') buildLakeside(street);
  if (city === 'kathmandu') buildOldTown(street);

  street.add(createStringLights([[-7.5, 4.3, -2.2], [-2.6, 3.95, -1.6], [2.8, 4, -1.6], [8, 4.4, -2.2]]));
  street.add(createSeating(), createDiningTable(0));
  street.add(createPlant(-5.7, -3.3, 5), createPlant(3.9, -3.2, 8));
  return mergeStatic(street);
}

function buildRoad(street, stone) {
  const road = new THREE.Mesh(new THREE.PlaneGeometry(50, ROAD.near - ROAD.far), stone(asphaltTexture([12, 1]), 'asphalt', { depth: 0.5, roughness: [0.8, 1] }));
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0.02, (ROAD.near + ROAD.far) / 2);
  road.receiveShadow = true;
  street.add(road);
  const kerb = lit({ color: 0x9a8878 }), paint = lit({ color: 0xd8c9ae });
  for (const z of [ROAD.near + 0.07, ROAD.far - 0.07]) {
    for (let x = -24.5; x < 25; x += 1) street.add(box(0.97, 0.09, 0.15, kerb, x, 0.045, z));
  }
  for (let x = -24; x < 25; x += 1.9) street.add(box(0.95, 0.004, 0.09, paint, x, 0.024, (ROAD.near + ROAD.far) / 2));
}

/** Kathmandu: brick houses with carved windows, and small shops. */
function buildOldTown(street) {
  const wood = lit({ map: woodTexture([1, 1], 1, 24) });
  const woodLight = lit({ map: woodTexture([1, 1], 1, 33) });
  const lattice = lit({
    map: latticeTexture(), emissiveMap: latticeTexture(true), emissive: 0xffffff, emissiveIntensity: 0.75,
  });
  street.userData.glowing.push(lattice);
  const tile = lit({ color: COLOR.terracotta });

  /** Window inspired by carved Newah woodwork: stepped frame, wide lintel and sill. */
  function carvedWindow(x, y, z, width = 1.15, height = 1.25) {
    const group = new THREE.Group();
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(width, height), lattice);
    screen.position.z = 0.09;
    group.add(
      screen,
      box(width + 0.36, height + 0.3, 0.12, wood, 0, 0, 0),
      box(0.13, height + 0.1, 0.24, woodLight, -width / 2 - 0.03, 0, 0.08),
      box(0.13, height + 0.1, 0.24, woodLight, width / 2 + 0.03, 0, 0.08),
      box(0.08, height, 0.2, woodLight, 0, 0, 0.08),
      box(width + 0.75, 0.13, 0.32, woodLight, 0, height / 2 + 0.1, 0.1),
      box(width + 0.5, 0.1, 0.26, wood, 0, height / 2 + 0.21, 0.08),
      box(width + 0.75, 0.13, 0.36, woodLight, 0, -height / 2 - 0.1, 0.12),
      box(width + 0.4, 0.1, 0.26, wood, 0, -height / 2 - 0.21, 0.08),
    );
    group.position.set(x, y, z);
    street.add(group);
  }

  /** Sloping tiled eave held up by slanted wooden struts. */
  function tiledEave(x, y, z, width) {
    const slope = new THREE.Group();
    slope.add(box(width, 0.1, 1.3, wood, 0, 0, 0));
    const count = Math.floor(width / 0.24);
    const tiles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.11, 0.11, 1.34, 8), tile, count);
    const matrix = new THREE.Matrix4();
    const turn = new THREE.Matrix4().makeRotationX(Math.PI / 2);
    for (let i = 0; i < count; i++) {
      tiles.setMatrixAt(i, matrix.makeTranslation(-width / 2 + 0.12 + i * (width / count), 0.08, 0).multiply(turn));
    }
    tiles.castShadow = true;
    slope.add(tiles);
    slope.rotation.x = 0.42;
    slope.position.set(x, y, z + 0.5);
    street.add(slope);
    for (let sx = -width / 2 + 0.5; sx < width / 2; sx += 1.6) {
      const strut = box(0.1, 1, 0.1, woodLight, x + sx, y - 0.45, z + 0.32);
      strut.rotation.x = 0.7;
      street.add(strut);
    }
  }

  // Houses of different heights and brick tones, on the far side of the road.
  const houses = [
    { x: -12.8, width: 6.8, height: 6.2, z: -10.2, hue: 13, windows: [[-14.4, 3.3], [-12.2, 3.3]] },
    { x: 12.6, width: 6.4, height: 6.6, z: -10.1, hue: 14, windows: [[11, 3.3], [13.4, 3.3]] },
    { x: -6.6, width: 5.4, height: 5.4, z: -9.9, hue: 17, windows: [[-7.6, 3.2], [-5.2, 3.2]] },
    { x: -0.4, width: 6.8, height: 6.8, z: -10.2, hue: 11, windows: [[-2.7, 3.3], [-0.4, 3.3], [1.9, 3.3]] },
    { x: 6.2, width: 6.2, height: 5.9, z: -9.8, hue: 20, windows: [[4.4, 3.2], [6.8, 3.2]] },
  ];
  for (const { x, width, height, z, hue, windows } of houses) {
    const map = brickTexture([width / 2.1, height / 2.1], hue);
    const brick = lit({ map, normalMap: relief('brick', map, { depth: 1.1 }).normalMap });
    street.add(box(width, height, 2, brick, x, height / 2, z - 1));
    street.add(box(width + 0.06, 0.16, 0.2, woodLight, x, 2.3, z + 0.06));
    windows.forEach(([wx, wy]) => carvedWindow(wx, wy, z + 0.06));
    tiledEave(x, height - 0.45, z, width + 0.3);
  }

  // Doors and a rolled-down shop shutter at street level.
  for (const [x, z] of [[-4.9, -9.9], [4.3, -9.8], [-11, -10.2], [10.6, -10.1]]) {
    street.add(box(1.5, 2.2, 0.16, wood, x, 1.1, z + 0.06));
    street.add(box(0.58, 1.9, 0.1, woodLight, x - 0.32, 0.98, z + 0.14));
    street.add(box(0.58, 1.9, 0.1, woodLight, x + 0.32, 0.98, z + 0.14));
  }
  const shutter = lit({ color: 0x4d7f80 });
  for (let i = 0; i < 12; i++) street.add(box(2.1, 0.15, 0.1, shutter, 7.2, 0.18 + i * 0.17, -9.74));
  street.add(createShop(-2, -10.14, 2.6, 3), createShop(1.45, -10.14, 2.4, 12), createShop(-7.7, -9.84, 2.3, 21), createShop(13.6, -10.04, 2.4, 40));

  // Distant hills.
  const hillMaterial = new THREE.MeshBasicMaterial({ color: 0x8c5f77, fog: false });
  for (const [x, radius, scaleY] of [[-11, 9, 0.75], [3, 12, 0.72], [14, 10, 0.8]]) {
    const hill = new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 12), hillMaterial);
    hill.scale.set(1, scaleY, 0.3);
    hill.position.set(x, -1, -26);
    street.add(hill);
  }
}

/** Pokhara: the lake with its boats, green hills and snow peaks, between two small guest houses. */
function buildLakeside(street) {
  const random = seededRandom(17);
  const flat = (color) => new THREE.MeshBasicMaterial({ color, fog: false });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(90, 24), lit({ color: 0x4f97a6, emissive: 0x1d4a58, emissiveIntensity: 0.6 }));
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, 0.03, -23);
  street.add(water);
  const ripple = lit({ color: 0x8cc0c6 });
  for (let i = 0; i < 46; i++) street.add(flatBox(0.8 + random() * 2.2, 0.03, ripple, (random() - 0.5) * 44, 0.05, -11.8 - random() * 20));

  // A low stone wall along the shore.
  const stones = [0x8f8a80, 0xa39c8e, 0x7c7870].map((color) => lit({ color }));
  for (let x = -17; x < 17; x += 0.62) for (const y of [0.14, 0.4]) {
    street.add(box(0.56, 0.24, 0.3, stones[Math.floor(random() * 3)], x + (y > 0.2 ? 0.3 : 0), y, -10.1));
  }

  // Snow peaks behind darker hills.
  const ridge = (points, z, material) => {
    const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
    const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), material);
    mesh.position.z = z;
    street.add(mesh);
  };
  const peaks = [[-34, 3.4], [-26, 5], [-21, 4.2], [-16, 6.7], [-12.4, 4.6], [-5, 5.6], [2, 4.4], [9, 5.2], [14.2, 7.3], [15.2, 6.2], [16, 6.9], [20.5, 4.2], [27, 5.4], [34, 3.2]];
  ridge([[-34, 0], ...peaks, [34, 0]], -46, flat(0xe9edf4));
  for (let i = 1; i < peaks.length - 1; i++) {
    const [x, y] = peaks[i], [nx, ny] = peaks[i + 1];
    if (y > ny) ridge([[x, y], [nx, ny], [(x + nx) / 2 - 1, ny * 0.6], [x + 0.5, y * 0.62]], -45.9, flat(0xb9c3d6));
  }
  const hills = [[0x5f8268, -39, 2.5, 5], [0x47704c, -36.5, 1.5, 11]];
  for (const [color, z, height, seed] of hills) {
    const points = [[-40, 0]];
    for (let x = -40; x <= 40; x += 2) points.push([x, height + Math.sin(x * 0.24 + seed) * 0.7 + Math.sin(x * 0.7 + seed) * 0.25]);
    ridge([...points, [40, 0]], z, flat(color));
  }

  // The colourful wooden rowing boats of the lake.
  const hull = new THREE.Shape([[-1.5, 0.42], [-1.05, 0], [1.05, 0], [1.5, 0.42], [1.05, 0.3], [-1.05, 0.3]].map(([x, y]) => new THREE.Vector2(x, y)));
  const boats = [[-5.6, -12.6, 0x2f6fae], [-1.1, -13.8, 0xc4452f], [2.3, -12.4, 0xe0a63a], [6.3, -14.2, 0x3f8a54], [-9.4, -14.6, 0xc4452f]];
  for (const [x, z, color] of boats) {
    const boat = new THREE.Group();
    const side = new THREE.Mesh(new THREE.ExtrudeGeometry(hull, { depth: 0.75, bevelEnabled: false }), lit({ color }));
    side.position.z = -0.375;
    side.castShadow = false;
    boat.add(side, flatBox(1.9, 0.6, lit({ color: 0x8a5a36 }), 0, 0.31, 0));
    for (const seat of [-0.6, 0, 0.6]) boat.add(box(0.18, 0.05, 0.74, lit({ color: 0xb98a55 }), seat, 0.38, 0));
    boat.position.set(x, 0.02, z);
    boat.rotation.y = (random() - 0.5) * 0.7;
    boat.scale.setScalar(1.15);
    street.add(boat);
  }

  // Guest houses at both sides, with balconies.
  const plaster = [0xe6d7b8, 0xc9dcd8];
  [[-11.6, 5.4], [11.8, 5.6]].forEach(([x, width], i) => {
    const wall = lit({ color: plaster[i] }), wood = lit({ color: 0x7a4a2c }), glass = lit({ color: 0x3d5964, emissive: 0xffb45e, emissiveIntensity: 0.25 });
    street.userData.glowing.push(glass);
    street.add(box(width, 5.6, 2, wall, x, 2.8, -11), box(width + 0.5, 0.18, 2.7, lit({ color: 0x9c4a35 }), x, 5.7, -10.8), box(width + 0.2, 0.12, 0.9, wood, x, 2.72, -9.7));
    for (let bar = -width / 2; bar <= width / 2; bar += 0.3) street.add(box(0.05, 0.62, 0.05, wood, x + bar, 3.08, -9.32));
    street.add(box(width + 0.1, 0.07, 0.08, wood, x, 3.42, -9.32));
    for (const dx of [-1.6, 0, 1.6]) street.add(box(0.95, 1.3, 0.08, wood, x + dx, 4, -9.98), box(0.8, 1.15, 0.1, glass, x + dx, 4, -9.96));
    for (const dx of [-1.5, 1.4]) street.add(box(1.35, 1.5, 0.08, wood, x + dx, 1.2, -9.98), box(1.2, 1.35, 0.1, glass, x + dx, 1.2, -9.96));
  });
  for (const [x, height] of [[-8.1, 3.3], [8.3, 3]]) street.add(createTree(x, -10.7, height, x + 20));
}

const flatBox = (width, depth, material, x, y, z) => {
  const mesh = box(width, 0.01, depth, material, x, y, z);
  mesh.castShadow = false;
  return mesh;
};

function createTree(x, z, height, seed) {
  const random = seededRandom(Math.round(seed * 10));
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, height * 0.6, 10), lit({ color: 0x6a4630 }));
  trunk.position.y = height * 0.3;
  group.add(trunk);
  const greens = [0x4e8a45, 0x5f9a4c, 0x3f7a3f].map((color) => lit({ color }));
  for (let i = 0; i < 11; i++) {
    const angle = random() * Math.PI * 2, radius = random() * 0.85;
    const leaves = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5 + random() * 0.35, 1), greens[i % 3]);
    leaves.position.set(Math.cos(angle) * radius, height * 0.62 + random() * height * 0.38, Math.sin(angle) * radius * 0.7);
    group.add(leaves);
  }
  group.position.set(x, 0, z);
  return group;
}

/** A small open shop at street level: lit from inside, with goods on shelves. */
function createShop(x, z, width, seed) {
  const random = seededRandom(seed);
  const group = new THREE.Group();
  const glow = new THREE.MeshBasicMaterial({ color: 0xd9914e }), frame = lit({ color: COLOR.woodDark });
  const goods = SHOP_COLORS.map((color) => lit({ color, emissive: color, emissiveIntensity: 0.25 }));
  const back = new THREE.Mesh(new THREE.PlaneGeometry(width, 1.9), glow);
  back.position.set(0, 1, 0.02);
  group.add(back, box(width + 0.24, 0.16, 0.3, frame, 0, 2.02, 0.1));
  for (const side of [-1, 1]) group.add(box(0.12, 2, 0.24, frame, side * (width / 2 + 0.06), 1, 0.08));
  for (const y of [0.42, 0.88, 1.34]) {
    group.add(box(width, 0.05, 0.3, frame, 0, y, 0.14));
    for (let gx = -width / 2 + 0.12; gx < width / 2 - 0.1; gx += 0.17) {
      const height = 0.14 + random() * 0.18;
      group.add(box(0.13, height, 0.14, goods[Math.floor(random() * goods.length)], gx, y + height / 2 + 0.02, 0.17));
    }
  }
  const shade = box(width + 0.3, 0.04, 0.85, goods[seed % goods.length], 0, 2, 0.5);
  shade.rotation.x = 0.35;
  group.add(shade);
  group.position.set(x, 0, z);
  return group;
}

function createStringLights(anchors) {
  const group = new THREE.Group();
  const bulbs = [];
  const cable = new THREE.MeshBasicMaterial({ color: 0x2b1711 });
  for (let i = 0; i < anchors.length - 1; i++) {
    const from = new THREE.Vector3(...anchors[i]);
    const to = new THREE.Vector3(...anchors[i + 1]);
    const middle = from.clone().lerp(to, 0.5);
    middle.y -= 0.7;
    const curve = new THREE.QuadraticBezierCurve3(from, middle, to);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.012, 5), cable));
    for (let j = 0; j < 9; j++) bulbs.push(curve.getPoint(j / 9));
  }
  const mesh = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.055, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd98a }), bulbs.length);
  const matrix = new THREE.Matrix4();
  bulbs.forEach((point, i) => mesh.setMatrixAt(i, matrix.makeTranslation(point.x, point.y - 0.06, point.z)));
  group.add(mesh);
  return group;
}

/** Wooden table with three stools, to the left of the stall. */
function createSeating() {
  const group = new THREE.Group();
  const wood = lit({ map: woodTexture([1, 1], 3, 36) });
  const legWood = lit({ color: COLOR.woodDark });
  group.add(box(1.25, 0.08, 0.9, wood, 0, 0.78, 0));
  for (const x of [-0.5, 0.5]) for (const z of [-0.33, 0.33]) group.add(box(0.08, 0.76, 0.08, legWood, x, 0.38, z));
  for (const [x, z] of [[-0.95, 0.1], [0.15, 0.9], [0.95, 0.25]]) {
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.09, 20), wood);
    seat.position.set(x, 0.47, z);
    seat.castShadow = seat.receiveShadow = true;
    group.add(seat);
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2;
      const leg = box(0.055, 0.45, 0.055, legWood, x + Math.cos(angle) * 0.15, 0.22, z + Math.sin(angle) * 0.15);
      group.add(leg);
    }
  }
  group.position.set(-4.7, 0, -0.9);
  group.rotation.y = 0.25;
  return group;
}

/** A table where customers eat, on the street side of the counter. */
export function createDiningTable(index) {
  const group = new THREE.Group();
  const wood = lit({ map: woodTexture([1.4, 1], 3, 38) });
  const dark = lit({ color: COLOR.woodDark });
  const { x, z, width, depth, height } = TABLES[index];
  group.add(box(width, 0.06, depth, wood, x, height - 0.03, z), box(width - 0.2, 0.07, 0.05, dark, x, height - 0.1, z));
  for (const dx of [-1, 1]) for (const dz of [-1, 1]) {
    group.add(box(0.07, height - 0.06, 0.07, dark, x + dx * (width / 2 - 0.1), (height - 0.06) / 2, z + dz * (depth / 2 - 0.08)));
  }
  for (const seat of SEATS.slice(index * 2, index * 2 + 2)) {
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.19, 0.06, 20), wood);
    top.position.set(seat.x, 0.45, seat.z);
    top.castShadow = true;
    group.add(top);
    for (const dx of [-0.11, 0.11]) for (const dz of [-0.11, 0.11]) group.add(box(0.045, 0.43, 0.045, dark, seat.x + dx, 0.215, seat.z + dz));
  }
  return group;
}

function createPlant(x, z, seed) {
  const random = seededRandom(seed);
  const group = new THREE.Group();
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.18, 0.42, 18), lit({ color: COLOR.terracotta }));
  pot.position.y = 0.21;
  pot.castShadow = true;
  group.add(pot);
  const leaves = new THREE.InstancedMesh(new THREE.SphereGeometry(0.12, 8, 6), lit({ color: COLOR.green }), 30);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 30; i++) {
    const angle = random() * Math.PI * 2, radius = random() * 0.3;
    dummy.position.set(Math.cos(angle) * radius, 0.48 + random() * 0.55, Math.sin(angle) * radius);
    dummy.rotation.set(random() * 2, random() * 6, random() * 2);
    dummy.scale.set(1, 0.35, 1.5);
    dummy.updateMatrix();
    leaves.setMatrixAt(i, dummy.matrix);
  }
  leaves.castShadow = true;
  group.add(leaves);
  group.position.set(x, 0, z);
  return group;
}
