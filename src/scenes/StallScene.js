import * as THREE from 'three';
import { COOKING } from '../data/config.js';
import { RECIPES, SAUCES } from '../data/recipes.js';
import { createExtraDishes } from './extraDishes.js';
import { Pendulum, Physics, throwSpeed } from '../physics/Physics.js';
import { mergeStatic } from './mergeStatic.js';
import { COLOR } from './palette.js';
import { createMomoGeometry } from './momoGeometry.js';
import { Swarm } from './Swarm.js';
import { SteamParticles } from './SteamParticles.js';
import { Tweens, ease } from './Tweens.js';
import { TABLES } from './places.js';
import { brushedSteel, menuBoardTexture, relief, seededRandom, signTexture, stripeTexture, woodTexture } from './textures.js';

const TOP = 1; // Height of the counter surface.
const MOMO_RADIUS = 0.105;
const PORTION = RECIPES.veg_momo.portionSize;
const SPOT = {
  mixingBowl: [-0.5, TOP, 0.4],
  tray: [-1.8, TOP, 0.42],
  plate: [0.62, TOP, 0.42],
  steamer: [1.95, TOP, -0.08],
};
/** Where a drink or side stands, seen from the middle of the plate. */
const EXTRA_SPOT = [-0.6, 0, 0.26];
/** How many pieces of an ingredient fly into the mixing bowl. */
const PIECES = 9;
const BOWL_X = { flour: -2.25, vegetables: -1.63, spices: -1.01, chicken: -0.39, buffalo: 0.23 };
/** Customers are smaller than the food on the counter, so their plate is too. */
const SERVED_PLATE_SCALE = 0.5;
const STEAMER_FLOOR = TOP + 0.77;
const PAN_FLOOR = TOP + 0.27;
/** The steamer changes from steel to brass to copper as it gets better. */
const STEAMER_COLORS = [COLOR.steel, 0xd8bd78, 0xd98a5a];

const lit = (options) => new THREE.MeshStandardMaterial({ roughness: 0.7, ...options });

/** 0 degrees points to the lower left and 100 to the lower right, like an oven dial. */
const dialAngle = (temperature) => THREE.MathUtils.degToRad(225 - temperature * 2.7);

function mesh(geometry, material, x = 0, y = 0, z = 0) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(x, y, z);
  object.castShadow = object.receiveShadow = true;
  return object;
}
const box = (w, h, d, material, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), material, x, y, z);
const cylinder = (top, bottom, h, material, x, y, z, segments = 36) =>
  mesh(new THREE.CylinderGeometry(top, bottom, h, segments), material, x, y, z);

function bowlGeometry(radius, height) {
  const profile = [[0, 0], [0.5, 0], [0.8, 0.35], [1, 1], [0.93, 1], [0.74, 0.42], [0.45, 0.12], [0, 0.12]];
  return new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x * radius, y * height)), 40);
}

function ringPoint(index, radius, [x, , z], y) {
  const angle = (index / PORTION) * Math.PI * 2 + 0.3;
  return new THREE.Vector3(x + Math.cos(angle) * radius, y, z + Math.sin(angle) * radius);
}
const trayPoint = (i) =>
  new THREE.Vector3(SPOT.tray[0] + ((i % 5) - 2) * 0.225, TOP + 0.05, SPOT.tray[2] + (Math.floor(i / 5) - 0.5) * 0.25);
const platePoint = (i) => ringPoint(i, 0.33, SPOT.plate, TOP + 0.045);
/** In the soup bowl, seven lie around the edge and three in the middle. */
function soupPoint(i) {
  const [count, radius, turn] = i < 7 ? [7, 0.315, 0.2] : [3, 0.12, 0.9];
  const angle = (i / count) * Math.PI * 2 + turn;
  return new THREE.Vector3(SPOT.plate[0] + Math.cos(angle) * radius, TOP + 0.085, SPOT.plate[2] + Math.sin(angle) * radius);
}
const BROTH = { plate: 0.066, soup: 0.15 };

/** What falling things land on: the counter, a table or the ground. */
function surfaceHeight(x, z) {
  if (Math.abs(x) < 2.8 && Math.abs(z) < 0.8) return TOP;
  const table = TABLES.find((each) => Math.abs(x - each.x) < each.width / 2 && Math.abs(z - each.z) < each.depth / 2);
  return table?.height ?? 0;
}

/** The stall, its interactive objects and all cooking animations. Contains no game rules. */
export class StallScene {
  constructor() {
    this.root = new THREE.Group();
    /** Parts that never move. Merged after building. */
    this.fixed = new THREE.Group();
    this.root.add(this.fixed);
    this.tweens = new Tweens();
    this.physics = new Physics(surfaceHeight);
    this.steam = new SteamParticles();
    this.steam.origin.set(SPOT.steamer[0], TOP + 1.15, SPOT.steamer[2]);
    /** id -> group. Everything the player can point at. */
    this.interactive = new Map();
    this.hovered = null;
    this.time = 0;

    this.materials = {
      steel: lit({ color: COLOR.steel, metalness: 0.75, roughness: 0.5, roughnessMap: brushedSteel() }),
      steelDark: lit({ color: COLOR.steelDark, metalness: 0.5, roughness: 0.45 }),
      wood: lit({ map: woodTexture([1, 1], 1, 36) }),
      woodDark: lit({ color: COLOR.woodDark }),
      cream: lit({ color: COLOR.cream, roughness: 0.45 }),
      momo: lit({ color: COLOR.momoRaw, roughness: 0.5 }),
    };

    this.sauces = Object.fromEntries([['tomato', COLOR.achar], ['sesame', 0xd9a860], ['chilli', 0x8e1a12], ['jhol', 0xe08a2c]]
      .map(([id, color]) => [id, lit({ color, roughness: 0.3 })]));

    this.#buildStructure();
    this.#buildIngredients();
    this.#buildMixingBowl();
    this.#buildTrayAndPlate();
    this.#buildSauces();
    this.#buildStoveAndSteamer();
    this.#buildMomosAndCoins();
    this.#buildArrow();
    mergeStatic(this.fixed);
    this.root.add(this.steam.points);
    this.reset();
  }

  #register(id, group, position) {
    group.position.set(...position);
    group.userData.id = id;
    this.interactive.set(id, group);
    this.root.add(group);
    return group;
  }

  // ---------- Building ----------

  #buildStructure() {
    const { steel, wood, woodDark } = this.materials;
    const plankMap = woodTexture([2, 1], 5, 34);
    const planks = lit({ map: plankMap, roughness: 1, ...relief('planks', plankMap, { depth: 1.2, roughness: [0.6, 0.95] }) });
    this.fixed.add(
      box(5.5, 0.86, 1.5, planks, 0, 0.47, 0),
      box(5.72, 0.09, 1.72, wood, 0, 0.92, 0),
      box(5.6, 0.04, 1.6, steel, 0, 0.98, 0),
      box(5.6, 0.08, 1.56, woodDark, 0, 0.04, 0),
    );
    for (const x of [-2.72, 2.72]) for (const z of [-0.74, 0.74]) {
      this.fixed.add(box(0.11, z < 0 ? 3 : 2.78, 0.11, wood, x, z < 0 ? 1.5 : 1.39, z));
    }

    // Striped awning with a scalloped front edge.
    const stripes = 16, width = 6, red = '#b9301f', cream = '#f8e7c6';
    const cloth = lit({ map: stripeTexture(red, cream, stripes), roughness: 0.95 });
    const awning = box(width, 0.05, 1.95, cloth, 0, 2.9, 0.05);
    awning.rotation.x = 0.17;
    this.fixed.add(awning);
    const scallop = new THREE.CircleGeometry(width / stripes / 2, 18, Math.PI, Math.PI);
    const cloths = [red, cream].map((color) => lit({ color, roughness: 0.95, side: THREE.DoubleSide }));
    for (let i = 0; i < stripes; i++) {
      this.fixed.add(mesh(scallop, cloths[i % 2], -width / 2 + (i + 0.5) * (width / stripes), 2.74, 1.015));
    }

    const sign = box(3.1, 0.78, 0.09, [wood, wood, wood, wood, (this.signMaterial = lit({ map: signTexture(), emissiveMap: signTexture(true), emissive: 0xffffff, emissiveIntensity: 0 })), wood], 0, 3.3, 0.55);
    sign.rotation.x = -0.06;
    this.fixed.add(sign, box(0.07, 0.6, 0.07, woodDark, -1.2, 3, 0.48), box(0.07, 0.6, 0.07, woodDark, 1.2, 3, 0.48));

    // Partly lit from within, so that it can be read in the shade and in the evening.
    this.menuBoard = menuBoardTexture();
    const paper = lit({ map: this.menuBoard, emissiveMap: this.menuBoard, emissive: 0xffffff, emissiveIntensity: 0.55, roughness: 1 });
    // Takes a finer step of the picture than usual, because letters may be crisp where a surface should be smooth.
    paper.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <map_fragment>', 'diffuseColor *= texture2D(map, vMapUv, -0.9);')
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= texture2D(emissiveMap, vEmissiveMapUv, -0.9).rgb;');
    };
    const board = new THREE.Group();
    board.add(box(1.14, 1.666, 0.05, [wood, wood, wood, wood, paper, wood], 0, 0.855, 0));
    board.rotation.set(-0.14, 0.2, 0);
    this.#register('board', board, [-3.32, 0.02, 1.12]);

    // Two warm lamps hanging under the awning.
    const glow = new THREE.MeshBasicMaterial({ color: 0xffe0a0 });
    const shade = lit({ color: COLOR.gold, side: THREE.DoubleSide });
    this.lamps = [-1.5, 1.05].map((x) => {
      const lamp = new THREE.Group();
      lamp.add(
        box(0.015, 0.34, 0.015, woodDark, 0, -0.17, 0),
        mesh(new THREE.ConeGeometry(0.17, 0.16, 24, 1, true), shade, 0, -0.37, 0),
        mesh(new THREE.SphereGeometry(0.065, 14, 10), glow, 0, -0.44, 0),
      );
      // Without shadows, so that swinging lamps do not make the whole picture slower.
      lamp.children.forEach((part) => { part.castShadow = false; });
      lamp.position.set(x, 2.79, 0.1);
      this.root.add(lamp);
      return { lamp, swing: new Pendulum(0.42) };
    });
  }

  #buildIngredients() {
    const geometry = bowlGeometry(0.27, 0.19);
    const mound = new THREE.SphereGeometry(0.22, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2);
    const chunk = new THREE.BoxGeometry(0.06, 0.05, 0.06);
    const looks = {
      flour: { base: 0xfffaf0 },
      vegetables: { base: 0x6ba644, bits: [0x86bf4f, 0xf08a35, 0xe9f0c9, 0x3f8a3a] },
      spices: { base: 0xc7661f, bits: [0xe0a02c, 0x9c3418, 0xd97824], size: 0.55 },
      chicken: { base: 0xf0b9a0, bits: [0xf7cbb4, 0xeaa88e] },
      buffalo: { base: 0x8c3229, bits: [0xa5443a, 0x7a2720, 0xc06a5c] },
    };
    const dummy = new THREE.Object3D(), color = new THREE.Color();
    Object.entries(looks).forEach(([id, { base, bits, size = 1 }], index) => {
      const group = new THREE.Group();
      group.add(mesh(geometry, this.materials.steel));
      const heap = mesh(mound, lit({ color: base, roughness: 0.95 }), 0, 0.12, 0);
      heap.scale.y = 0.55;
      group.add(heap);
      if (bits) {
        const random = seededRandom(20 + index);
        const pieces = new THREE.InstancedMesh(chunk, lit({ color: 0xffffff }), 46);
        for (let i = 0; i < 46; i++) {
          const angle = random() * Math.PI * 2, radius = Math.sqrt(random()) * 0.19;
          dummy.position.set(Math.cos(angle) * radius, 0.13 + Math.sqrt(1 - (radius / 0.22) ** 2) * 0.115, Math.sin(angle) * radius);
          dummy.rotation.set(random() * 3, random() * 3, random() * 3);
          dummy.scale.setScalar(size * (0.75 + random() * 0.5));
          dummy.updateMatrix();
          pieces.setMatrixAt(i, dummy.matrix);
          pieces.setColorAt(i, color.set(bits[i % bits.length]));
        }
        pieces.castShadow = true;
        group.add(pieces);
      }
      this.#register(`ingredient:${id}`, group, [BOWL_X[id], TOP, -0.42]);
    });

    // The handful that flies from an ingredient bowl to the mixing bowl.
    const lump = new THREE.IcosahedronGeometry(0.045, 0);
    const colors = Object.values(looks).flatMap(({ base, bits = [base] }) => Array.from({ length: PIECES }, (_, i) => bits[i % bits.length]));
    this.pieces = new Swarm(lump, lit({ color: 0xffffff, roughness: 0.95 }), colors.length, { colors });
    this.root.add(this.pieces.mesh);
    this.handfuls = Object.fromEntries(Object.keys(looks).map((id, i) => [id, this.pieces.parts.slice(i * PIECES, (i + 1) * PIECES)]));
  }

  #buildMixingBowl() {
    const group = new THREE.Group();
    group.add(mesh(bowlGeometry(0.42, 0.29), this.materials.steel));
    this.dough = new THREE.Group();
    this.dough.position.y = 0.13;
    this.doughMaterial = lit({ color: COLOR.momo, roughness: 0.85 });
    const blob = mesh(new THREE.SphereGeometry(0.29, 28, 16), this.doughMaterial);
    blob.scale.y = 0.55;
    this.dough.add(blob);
    const fillings = [[0x4e9a3b, 'vegetables'], [0xf08a35, 'vegetables'], [0xc7661f, 'spices'], [0xeaa88e, 'chicken'], [0x8c3229, 'buffalo']];
    this.bits = new Swarm(new THREE.BoxGeometry(0.05, 0.03, 0.05), lit({ color: 0xffffff }), 25, { colors: fillings.map(([color]) => color) });
    this.doughBits = this.bits.parts;
    this.doughBits.forEach((bit, i) => {
      const angle = (i / 25) * Math.PI * 2, radius = 0.1 + (Math.floor(i / 5) % 3) * 0.055;
      bit.position.set(Math.cos(angle) * radius, 0.16 * Math.sqrt(1 - (radius / 0.29) ** 2), Math.sin(angle) * radius);
      bit.userData.ingredient = fillings[i % 5][1];
    });
    this.dough.add(this.bits.mesh);
    group.add(this.dough);
    this.#register('mixingBowl', group, SPOT.mixingBowl);
  }

  #buildTrayAndPlate() {
    const { steel, cream } = this.materials;
    const tray = new THREE.Group();
    tray.add(
      box(1.26, 0.03, 0.62, steel, 0, 0.025, 0),
      box(1.26, 0.06, 0.025, steel, 0, 0.05, 0.31), box(1.26, 0.06, 0.025, steel, 0, 0.05, -0.31),
      box(0.025, 0.06, 0.62, steel, 0.63, 0.05, 0), box(0.025, 0.06, 0.62, steel, -0.63, 0.05, 0),
    );
    this.#register('tray', mergeStatic(tray), SPOT.tray);

    const profile = [[0, 0], [0.3, 0], [0.42, 0.03], [0.52, 0.075], [0.52, 0.09], [0.4, 0.045], [0, 0.035]];
    const plateGeometry = new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), 56);
    const plate = new THREE.Group();
    const rim = mesh(new THREE.TorusGeometry(0.505, 0.012, 8, 56), lit({ color: COLOR.red }), 0, 0.086, 0);
    rim.rotation.x = Math.PI / 2;
    this.acharDip = mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.015, 28), this.sauces.tomato, 0, 0.115, 0);
    // Soup momo swim in a deep plate of broth.
    this.broth = mesh(new THREE.CylinderGeometry(0.47, 0.4, 0.03, 40), this.sauces.jhol, 0, 0.066, 0);
    this.garnish = new THREE.Group();
    const leaf = lit({ color: COLOR.green });
    for (let i = 0; i < 5; i++) {
      const piece = mesh(new THREE.SphereGeometry(0.028, 8, 6), leaf, Math.cos(i * 1.7) * 0.045, 0.13, Math.sin(i * 1.7) * 0.045);
      piece.scale.y = 0.4;
      this.garnish.add(piece);
    }
    mergeStatic(this.garnish);
    this.flatPlate = new THREE.Group();
    this.flatPlate.add(mesh(plateGeometry, cream), rim, mesh(bowlGeometry(0.155, 0.12), steel, 0, 0.03, 0), this.acharDip, this.garnish);
    // Jhol momo come in a deep bowl, with coriander, sesame and drops of chilli oil on the soup.
    this.soupBowl = new THREE.Group();
    const edge = mesh(new THREE.TorusGeometry(0.545, 0.017, 8, 56), lit({ color: COLOR.red }), 0, 0.236, 0);
    edge.rotation.x = Math.PI / 2;
    this.soupBowl.add(mergeStatic(new THREE.Group().add(mesh(bowlGeometry(0.56, 0.235), lit({ color: COLOR.cream, roughness: 0.35 })), edge)));
    this.toppings = new THREE.Group();
    const oil = lit({ color: 0xb8320f, roughness: 0.15 }), sesame = lit({ color: 0xfff0cc });
    for (let i = 0; i < 44; i++) {
      const angle = i * 2.4, radius = 0.068 * Math.sqrt(i);
      const [material, size, flat] = i % 3 === 0 ? [leaf, 0.021, 0.3] : i % 3 === 1 ? [oil, 0.014 + (i % 4) * 0.004, 0.15] : [sesame, 0.008, 0.6];
      const piece = mesh(new THREE.SphereGeometry(size, 7, 5), material, Math.cos(angle) * radius, BROTH.soup + 0.016, Math.sin(angle) * radius);
      piece.scale.set(1, flat, material === leaf ? 0.6 : 1);
      piece.rotation.y = i;
      this.toppings.add(piece);
    }
    mergeStatic(this.toppings);
    this.soupBowl.add(this.toppings);
    plate.add(this.flatPlate, this.soupBowl, this.broth);
    // Drinks and sides stand beside the plate and travel with it.
    this.extras = createExtraDishes();
    for (const extra of Object.values(this.extras)) {
      extra.position.set(...EXTRA_SPOT);
      plate.add(extra);
    }
    this.#register('plate', plate, SPOT.plate);

    // Spare plates stacked behind the serving plate.
    for (let i = 0; i < 4; i++) {
      const spare = mesh(plateGeometry, cream, 1.42, TOP + i * 0.045, 0.52);
      spare.scale.setScalar(0.52);
      this.fixed.add(spare);
    }
  }

  /** One bowl per sauce. Bowls the player does not own yet stay hidden. */
  #buildSauces() {
    const clay = lit({ color: COLOR.terracotta });
    const seeds = lit({ color: 0xf3d08a });
    const geometry = bowlGeometry(0.19, 0.16);
    SAUCES.forEach(({ id }, index) => {
      const group = new THREE.Group();
      const ladle = cylinder(0.01, 0.01, 0.3, this.materials.steelDark, 0.07, 0.21, -0.02, 8);
      ladle.rotation.z = -0.5;
      group.add(mesh(geometry, clay), cylinder(0.153, 0.153, 0.015, this.sauces[id], 0, 0.115, 0, 28), ladle);
      for (let i = 0; i < 8; i++) {
        group.add(mesh(new THREE.SphereGeometry(0.01, 6, 5), id === 'jhol' ? this.sauces.sesame : seeds, Math.cos(i * 2.4) * 0.015 * i, 0.124, Math.sin(i * 2.4) * 0.015 * i));
      }
      this.#register(`sauce:${id}`, mergeStatic(group), [0.74 + (index % 2) * 0.42, TOP, -0.56 + Math.floor(index / 2) * 0.36]);
    });
  }

  #buildStoveAndSteamer() {
    const { steel, steelDark, woodDark } = this.materials;
    const black = lit({ color: 0x2b2624, roughness: 0.6 });
    const [x, , z] = SPOT.steamer;
    this.fixed.add(box(1.16, 0.13, 0.95, steelDark, x, TOP + 0.065, z), cylinder(0.32, 0.36, 0.05, black, x, TOP + 0.15, z));
    for (const dx of [-0.35, 0.35]) {
      const knob = cylinder(0.055, 0.055, 0.05, black, x + dx, TOP + 0.065, z + 0.49, 18);
      knob.rotation.x = Math.PI / 2;
      this.fixed.add(knob);
    }
    const flameMaterial = new THREE.MeshBasicMaterial({ color: 0x5cb6ff, transparent: true, opacity: 0.85 });
    this.flames = new THREE.Group();
    this.fire = new Swarm(new THREE.ConeGeometry(0.035, 0.12, 7), flameMaterial, 18, { castShadow: false });
    this.fire.parts.forEach((flame, i) => flame.position.set(Math.cos((i / 18) * Math.PI * 2) * 0.42, 0, Math.sin((i / 18) * Math.PI * 2) * 0.42));
    this.flames.add(this.fire.mesh);
    this.flames.position.set(x, TOP + 0.19, z);
    this.root.add(this.flames);

    const steamer = new THREE.Group();
    const wall = new THREE.CylinderGeometry(0.5, 0.5, 0.2, 48, 1, true);
    const wallMaterial = this.steamerMaterial = lit({ color: COLOR.steel, metalness: 0.75, roughness: 0.33, side: THREE.DoubleSide });
    const ring = new THREE.TorusGeometry(0.505, 0.018, 8, 48);
    for (let tier = 0; tier < 3; tier++) {
      const y = 0.3 + tier * 0.21;
      steamer.add(mesh(wall, wallMaterial, 0, y, 0));
      for (const edge of [-0.1, 0.1]) {
        const band = mesh(ring, steel, 0, y + edge, 0);
        band.rotation.x = Math.PI / 2;
        steamer.add(band);
      }
      for (const side of [-1, 1]) steamer.add(box(0.1, 0.05, 0.16, woodDark, side * 0.55, y, 0));
    }
    steamer.add(cylinder(0.49, 0.49, 0.02, steelDark, 0, STEAMER_FLOOR - TOP - 0.01, 0, 48));

    this.lid = new THREE.Group();
    const dome = mesh(new THREE.SphereGeometry(0.53, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2), wallMaterial);
    dome.scale.y = 0.42;
    this.lid.add(dome, cylinder(0.035, 0.035, 0.06, steelDark, 0, 0.24, 0, 14), mesh(new THREE.SphereGeometry(0.065, 16, 12), woodDark, 0, 0.29, 0));
    steamer.add(this.lid);
    // Temperature dial on the front. The needle turns from 0 to 100 degrees.
    const dial = new THREE.Group();
    const face = cylinder(0.125, 0.125, 0.03, this.materials.cream, 0, 0, 0, 32);
    const frame = cylinder(0.145, 0.145, 0.025, steelDark, 0, 0, -0.004, 32);
    face.rotation.x = frame.rotation.x = Math.PI / 2;
    dial.add(face, frame);
    const { temperatures: degrees } = COOKING;
    for (const [from, to, color] of [[0, degrees.perfectFrom, 0xcfc4ae], [degrees.perfectFrom, degrees.perfectTo, 0x2f7a35], [degrees.perfectTo, 100, 0xb4552a]]) {
      const arc = new THREE.RingGeometry(0.08, 0.11, 24, 1, dialAngle(to), dialAngle(from) - dialAngle(to));
      const band = new THREE.Mesh(arc, new THREE.MeshBasicMaterial({ color }));
      band.position.z = 0.017;
      dial.add(band);
    }
    this.needle = new THREE.Group();
    this.needle.add(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.014, 0.006), new THREE.MeshBasicMaterial({ color: COLOR.red })));
    this.needle.children[0].position.x = 0.045;
    this.needle.position.z = 0.022;
    dial.add(this.needle);
    dial.position.set(-0.14, 0.51, 0.52);
    dial.rotation.y = -0.2;
    steamer.add(dial);
    mergeStatic(this.lid);
    mergeStatic(steamer, [this.lid, dial]);
    this.tower = steamer;
    this.pan = this.#createPan();
    const cooker = new THREE.Group();
    cooker.add(steamer, this.pan);
    this.#register('steamer', cooker, SPOT.steamer);

    // Gas cylinder and hose beside the counter.
    const red = lit({ color: COLOR.gas, roughness: 0.4 });
    const tank = new THREE.Group();
    const profile = [[0, 0], [0.26, 0], [0.33, 0.08], [0.33, 0.68], [0.25, 0.83], [0.09, 0.9], [0, 0.9]];
    const handle = mesh(new THREE.TorusGeometry(0.15, 0.022, 8, 28), red, 0, 1.04, 0);
    handle.rotation.x = Math.PI / 2;
    tank.add(
      mesh(new THREE.LatheGeometry(profile.map(([px, py]) => new THREE.Vector2(px, py)), 36), red),
      cylinder(0.3355, 0.3355, 0.07, this.materials.cream, 0, 0.4, 0),
      cylinder(0.05, 0.05, 0.16, steelDark, 0, 0.96, 0, 14), handle,
    );
    for (let i = 0; i < 3; i++) {
      tank.add(cylinder(0.016, 0.016, 0.2, red, Math.cos(i * 2.1) * 0.15, 0.95, Math.sin(i * 2.1) * 0.15, 8));
    }
    tank.position.set(3.3, 0, 0.3);
    const hose = new THREE.CatmullRomCurve3(
      [[3.3, 1.02, 0.3], [3.12, 1.24, 0.1], [2.85, 1.12, -0.1], [2.5, 1.07, -0.12]].map((p) => new THREE.Vector3(...p)));
    this.fixed.add(tank, mesh(new THREE.TubeGeometry(hose, 24, 0.022, 8), black));
  }

  /** A wide pan with hot oil, used instead of the steamer. */
  #createPan() {
    const pan = new THREE.Group();
    const iron = lit({ color: 0x3a3533, metalness: 0.5, roughness: 0.5 });
    const handle = cylinder(0.028, 0.034, 0.62, this.materials.woodDark, -0.72, 0.34, 0.24, 12);
    handle.rotation.set(0, 0.35, 1.35);
    pan.add(mesh(bowlGeometry(0.56, 0.24), iron, 0, 0.17, 0), handle);
    mergeStatic(pan);
    this.oil = mesh(new THREE.CylinderGeometry(0.46, 0.42, 0.02, 40), lit({ color: 0xd9a030, roughness: 0.12, transparent: true, opacity: 0.8 }), 0, 0.27, 0);
    this.oil.castShadow = false;
    pan.add(this.oil);
    return pan;
  }

  #cookPoint(i) {
    return ringPoint(i, this.frying ? 0.29 : 0.31, SPOT.steamer, this.frying ? PAN_FLOOR : STEAMER_FLOOR);
  }

  #buildMomosAndCoins() {
    this.dumplings = new Swarm(createMomoGeometry(), this.materials.momo, PORTION);
    this.momos = this.dumplings.parts;
    this.momos.forEach((momo, i) => { momo.rotation.y = i * 1.3; });
    const coin = new THREE.CylinderGeometry(0.075, 0.075, 0.018, 20);
    const gold = lit({ color: COLOR.gold, metalness: 0.45, roughness: 0.3, emissive: 0x6b3d00 });
    this.cash = new Swarm(coin, gold, 12);
    this.coins = this.cash.parts;
    this.sparks = new Swarm(new THREE.OctahedronGeometry(0.035), new THREE.MeshBasicMaterial({ color: 0xffd34d }), 18, { castShadow: false });
    this.root.add(this.dumplings.mesh, this.cash.mesh, this.sparks.mesh);
  }

  #buildArrow() {
    this.arrow = new THREE.Mesh(
      new THREE.ConeGeometry(0.1, 0.2, 4), new THREE.MeshBasicMaterial({ color: 0xffd34d, depthTest: false }));
    this.arrow.rotation.x = Math.PI;
    this.arrow.renderOrder = 10;
    this.root.add(this.arrow);
    this.arrowTarget = null;
  }

  // ---------- Animations, called when the game rules say something happened ----------

  #platePoint(i) {
    return this.soup ? soupPoint(i) : platePoint(i);
  }

  /** How full the dish is: soup rises from the bottom of the bowl. */
  #setBroth(amount) {
    const width = this.soup ? 0.72 + 0.3 * amount : 1;
    this.broth.position.y = this.soup ? 0.05 + (BROTH.soup - 0.05) * amount : BROTH.plate;
    this.broth.scale.set(width, 1, width);
    this.toppings.visible = this.soup && amount === 1 && this.broth.visible;
  }

  /** Puts the right pot on the stove for the next recipe. */
  prepare({ method, coated, sauces }) {
    this.coated = coated;
    this.soup = Boolean(coated && sauces?.[0] === 'jhol');
    this.soupBowl.visible = this.soup;
    this.flatPlate.visible = !this.soup;
    this.#setBroth(1);
    this.frying = method === 'fry';
    this.tower.visible = !this.frying;
    this.pan.visible = this.frying;
    this.steam.origin.y = TOP + (this.frying ? 0.4 : 1.15);
  }

  /** Shows what the player owns: sauces, steamer and the prices on the board. */
  showBusiness({ sauces, steamerLevel, dishes }) {
    SAUCES.forEach(({ id }) => { this.interactive.get(`sauce:${id}`).visible = sauces.includes(id); });
    this.steamerMaterial.color.setHex(STEAMER_COLORS[steamerLevel]);
    this.menuBoard.paint(dishes);
  }

  reset() {
    this.tweens.clear();
    this.steam.clear();
    this.steam.rate = 1.5;
    this.steam.plate.rate = 0;
    this.flames.visible = false;
    this.interactive.get('plate').position.set(...SPOT.plate);
    this.interactive.get('plate').scale.setScalar(1);
    this.dough.visible = false;
    this.dough.scale.setScalar(0.001);
    this.doughFill = 0;
    this.doughBits.forEach((bit) => { bit.visible = false; });
    this.acharDip.visible = this.garnish.visible = this.broth.visible = false;
    Object.values(this.extras).forEach((extra) => { extra.visible = false; });
    this.prepare({ method: 'steam' });
    this.#setLid(0);
    this.needle.rotation.z = dialAngle(0);
    this.materials.momo.color.setHex(COLOR.momoRaw);
    this.materials.momo.roughness = 0.5;
    for (const object of [...this.momos, ...this.coins, ...this.sparks.parts, ...Object.values(this.handfuls).flat()]) object.visible = false;
    this.physics.clear();
    this.momos.forEach((momo) => momo.scale.setScalar(MOMO_RADIUS));
  }

  addIngredient(id) {
    const from = this.interactive.get(`ingredient:${id}`).position.clone().setY(TOP + 0.25);
    const to = new THREE.Vector3(...SPOT.mixingBowl).setY(TOP + 0.2);
    const [x, y, z] = SPOT.mixingBowl, bowl = { x, y: y + 0.48, z, radius: 0.46 };
    this.handfuls[id].forEach((piece, i) => {
      const spread = () => (Math.random() - 0.5) * 0.24;
      const start = { x: from.x + spread() * 0.5, y: from.y, z: from.z + spread() * 0.5 };
      const body = this.physics.add({
        position: start, velocity: throwSpeed(start, { x: to.x + spread(), y: to.y, z: to.z + spread() }, 0.62),
        radius: 0.045, bounce: 0.3, life: 1.15 + i * 0.03, delay: i * 0.018, bowl,
      });
      body.mesh = piece;
    });
    this.tweens.add({
      duration: 0.62, apply: () => {},
      done: () => {
        this.dough.visible = true;
        this.doughBits.forEach((bit) => { bit.visible ||= bit.userData.ingredient === id; });
        this.doughFill += 1;
        const start = this.dough.scale.x, end = 0.55 + this.doughFill * 0.15;
        this.tweens.add({ duration: 0.25, easing: ease.pop, apply: (k) => this.dough.scale.setScalar(start + (end - start) * k) });
      },
    });
  }

  shake(id) {
    const group = this.interactive.get(id);
    this.tweens.add({ duration: 0.35, easing: ease.linear, apply: (k) => { group.rotation.z = Math.sin(k * Math.PI * 6) * 0.09 * (1 - k); } });
  }

  foldMomos(from, to, neat = true) {
    const bowl = new THREE.Vector3(...SPOT.mixingBowl).setY(TOP + 0.25);
    for (let i = from; i < to; i++) {
      const momo = this.momos[i];
      momo.visible = true;
      // A hasty fold leaves the momo a little crooked. It tastes the same.
      momo.rotation.set(neat ? 0 : 0.16 * (i % 2 ? 1 : -1), i * 1.3, neat ? 0 : 0.14);
      momo.scale.setScalar(0.001);
      momo.position.copy(bowl);
      const delay = (i - from) * 0.07;
      this.tweens.hop(momo, bowl, trayPoint(i), { height: 0.4, duration: 0.35, delay });
      this.tweens.add({ duration: 0.4, delay, easing: ease.pop, apply: (k) => momo.scale.setScalar(Math.max(0.001, k * MOMO_RADIUS)) });
    }
    const remaining = 1 - to / PORTION;
    if (remaining === 0) this.dough.visible = false;
    else this.dough.scale.setScalar(0.45 + remaining * 0.55);
  }

  loadSteamer() {
    if (!this.frying) this.#animateLid(0, 1, 0.2);
    this.momos.forEach((momo, i) => this.tweens.hop(momo, trayPoint(i), this.#cookPoint(i), { height: 0.75, duration: 0.45, delay: 0.1 + i * 0.03 }));
    if (!this.frying) this.#animateLid(1, 0, 0.25, 0.9);
    this.flames.visible = true;
    this.steam.rate = 9;
  }

  openSteamer() {
    if (!this.frying) this.#animateLid(0, 1, 0.3);
    this.flames.visible = false;
    this.steam.rate = 6;
    this.steam.burst(26);
  }

  plateMomos() {
    this.momos.forEach((momo, i) => this.tweens.hop(momo, this.#cookPoint(i), this.#platePoint(i), { height: 0.6, delay: i * 0.035 }));
    if (!this.frying) this.#animateLid(1, 0, 0.3, 0.75);
    this.steam.rate = 1.5;
    this.steam.plate.rate = 7;
  }

  addAchar(sauce) {
    this.acharDip.material = this.sauces[sauce];
    this.acharDip.visible = this.garnish.visible = true;
    // Jhol and chilli momo are covered in their sauce, all others get it in the little bowl.
    this.broth.material = this.sauces[sauce];
    this.broth.visible = Boolean(this.coated);
    // Hot soup steams more than dry momo.
    if (this.coated) this.steam.plate.rate = 16;
    if (this.soup) {
      this.steam.burst(14, this.steam.plate);
      this.tweens.add({ duration: 0.7, apply: (k) => this.#setBroth(k) });
    }
    if (sauce === 'chilli' && this.coated) this.materials.momo.color.lerp(this.sauces.chilli.color, 0.6);
    this.tweens.add({ duration: 0.3, easing: ease.pop, apply: (k) => {
      this.acharDip.scale.set(k, 1, k);
      this.garnish.scale.setScalar(Math.max(0.001, k));
    } });
  }

  addExtra(id) {
    const extra = this.extras[id];
    extra.visible = true;
    this.tweens.add({ duration: 0.35, easing: ease.pop, apply: (k) => extra.scale.setScalar(Math.max(0.001, k)) });
  }

  /** Hands the plate over the counter. After that the customer carries a copy of it. */
  serve(hands, seconds) {
    const plate = this.interactive.get('plate');
    const start = new THREE.Vector3(...SPOT.plate);
    const offset = new THREE.Vector3();
    // If the player serves very quickly, settle any momo still in the air first.
    this.tweens.clear();
    this.physics.bodies.forEach((body) => { body.mesh.visible = false; });
    this.physics.clear();
    this.#setLid(0);
    Object.values(this.extras).forEach((extra) => extra.scale.setScalar(1));
    if (this.acharDip.visible) {
      this.#setBroth(1);
      this.acharDip.scale.setScalar(1);
      this.garnish.scale.setScalar(1);
    }
    this.tweens.add({ duration: seconds, apply: (k) => {
      const size = 1 + (SERVED_PLATE_SCALE - 1) * k;
      offset.subVectors(hands, start).multiplyScalar(k);
      offset.y += Math.sin(k * Math.PI) * 0.45;
      plate.position.copy(start).add(offset);
      plate.scale.setScalar(size);
      this.momos.forEach((momo, i) => {
        momo.position.copy(this.#platePoint(i)).sub(start).multiplyScalar(size).add(plate.position);
        momo.scale.setScalar(MOMO_RADIUS * size);
      });
    } });
  }

  /** Golden sparks for something done perfectly. */
  sparkle(id) {
    const from = this.anchor(id);
    this.sparks.parts.forEach((spark, i) => {
      const angle = (i / this.sparks.parts.length) * Math.PI * 2, out = 0.9 + Math.random() * 0.9;
      const body = this.physics.add({
        position: { x: from.x, y: from.y - 0.15, z: from.z + 0.2 },
        velocity: { x: Math.cos(angle) * out, y: 1.9 + Math.random() * 1.3, z: Math.sin(angle) * out * 0.5 + 0.3 },
        radius: 0.03, bounce: 0.45, life: 1 + Math.random() * 0.3,
      });
      body.mesh = spark;
    });
  }

  /** Coins jump up, fall and bounce on whatever is below them. */
  showCoins(count, from) {
    this.coins.slice(0, count).forEach((coin, i) => {
      const angle = (i / count) * Math.PI * 2;
      const body = this.physics.add({
        position: { x: from.x + Math.cos(angle) * 0.07, y: from.y, z: from.z + Math.sin(angle) * 0.07 },
        velocity: { x: Math.cos(angle) * (0.5 + Math.random() * 0.4), y: 2 + Math.random() * 0.9, z: Math.sin(angle) * 0.5 + 0.25 },
        radius: 0.05, bounce: 0.55, life: 1.7, delay: i * 0.03,
      });
      body.mesh = coin;
    });
  }

  /** A small copy of the finished plate, for the customer to carry and eat from. */
  createServedPlate() {
    const plate = this.interactive.get('plate').clone(true);
    plate.userData = {};
    plate.position.set(0, 0, 0);
    plate.scale.setScalar(SERVED_PLATE_SCALE);
    const material = this.materials.momo.clone();
    // What is not on this plate is left out, and the rest is joined, so that guests at the tables stay cheap to draw.
    const hidden = [];
    plate.traverse((part) => { if (!part.visible) hidden.push(part); });
    hidden.forEach((part) => part.removeFromParent());
    const served = new Swarm(this.dumplings.mesh.geometry, material, PORTION);
    served.parts.forEach((momo, i) => {
      momo.position.copy(this.#platePoint(i)).sub(new THREE.Vector3(...SPOT.plate));
      momo.rotation.copy(this.momos[i].rotation);
      momo.scale.setScalar(MOMO_RADIUS);
    });
    plate.add(served.mesh);
    /** Shows that many momos. The others have been eaten. */
    const show = (count) => {
      served.parts.forEach((momo, i) => { momo.visible = i < count; });
      served.sync();
    };
    show(PORTION);
    return { plate, count: PORTION, show, dispose: () => { material.dispose(); served.mesh.dispose(); } };
  }

  /** 0 is closed, 1 is lifted up and leaning behind the steamer. */
  #setLid(amount) {
    this.lid.position.set(amount * 0.1, 0.83 + amount * 0.2, amount * -0.62);
    this.lid.rotation.x = amount * -1.15;
  }

  #animateLid(from, to, duration, delay = 0) {
    this.tweens.add({ duration, delay, apply: (k) => this.#setLid(from + (to - from) * k) });
  }

  #showBodies() {
    for (const { mesh: piece, position, spin, age, life } of this.physics.bodies) {
      piece.visible = age >= 0;
      piece.position.copy(position);
      piece.rotation.set(spin, spin * 0.7, 0);
      // Shrinks in the last moment instead of vanishing.
      piece.scale.setScalar(Math.max(0.001, Math.min(1, (life - age) * 6)));
    }
  }

  /** `wind` is what traffic and weather do to the hanging lamps. */
  #swing(delta, wind) {
    this.lamps.forEach(({ lamp, swing }, i) => {
      swing.update(delta, wind * 5 + Math.sin(this.time * 0.9 + i * 2) * 0.35);
      lamp.rotation.z = swing.angle;
    });
  }

  // ---------- Every frame ----------

  /** Shadows are only redrawn while something that casts one is moving. */
  get isMoving() {
    return this.tweens.busy || this.physics.busy || this.hoverMoving || this.doughMoving;
  }

  /** Point above an object, used for labels and the guide arrow. */
  anchor(id, target = new THREE.Vector3()) {
    if (id === 'steamer' && this.frying) return target.copy(this.interactive.get(id).position).setY(TOP + 0.65);
    const height = { steamer: 1.35, plate: 0.2, tray: 0.25 }[id] ?? 0.4;
    return target.copy(this.interactive.get(id).position).setY(this.interactive.get(id).position.y + height);
  }

  update(delta, cooking, wind = 0) {
    this.time += delta;
    this.tweens.update(delta);
    if (this.physics.busy) {
      this.physics.bodies.forEach((body) => { body.mesh.visible = false; });
      this.physics.update(delta);
      this.#showBodies();
    }
    this.#swing(delta, wind);
    this.steam.plate.origin.copy(this.interactive.get('plate').position).y += 0.14;
    this.steam.update(delta);

    this.doughMoving = cooking.stage === 'mixing';
    if (this.doughMoving) {
      if (cooking.mixing) this.dough.rotation.y += delta * 9;
      const squash = cooking.mixing ? Math.sin(this.time * 14) * 0.09 : 0;
      this.dough.scale.set(1 + squash, 1 - squash, 1 + squash);
    }
    if (cooking.stage === 'steaming') {
      this.#colorMomos(cooking.steamProgress);
      if (this.frying) this.momos.forEach((momo, i) => { if (!this.tweens.busy) momo.position.y = PAN_FLOOR + Math.sin(this.time * 9 + i * 2) * 0.008; });
      this.needle.rotation.z = dialAngle(cooking.temperature);
    }
    if (this.flames.visible && delta > 0) {
      this.fire.parts.forEach((flame, i) => { flame.scale.y = 0.85 + Math.sin(this.time * 22 + i * 1.9) * 0.25; });
    }

    for (const swarm of [this.dumplings, this.cash, this.pieces, this.sparks]) swarm.sync();
    if (this.dough.visible) this.bits.sync();
    if (this.flames.visible) this.fire.sync();

    this.hoverMoving = false;
    for (const [id, group] of this.interactive) {
      if (id === 'plate' && cooking.stage === 'served') continue; // Its size is being animated.
      const target = id === this.hovered ? 1.06 : 1;
      if (Math.abs(group.scale.x - target) < 0.001) continue;
      group.scale.setScalar(THREE.MathUtils.damp(group.scale.x, target, 16, delta));
      this.hoverMoving = true;
    }

    this.arrow.visible = this.arrowTarget !== null;
    if (this.arrow.visible) {
      this.anchor(this.arrowTarget, this.arrow.position);
      this.arrow.position.y += 0.12 + Math.sin(this.time * 4.5) * 0.05;
    }
  }

  #colorMomos(progress) {
    const steps = this.frying
      ? [[0, COLOR.momoRaw], [0.5, 0xe0a24e], [0.66, 0xd08a38], [0.9, 0x9a5524], [1, COLOR.momoBurnt]]
      : [[0, COLOR.momoRaw], [0.5, COLOR.momo], [0.66, COLOR.momo], [0.9, COLOR.momoOver], [1, COLOR.momoBurnt]];
    const next = Math.max(1, steps.findIndex(([at]) => progress <= at));
    const [fromAt, fromColor] = steps[next - 1], [toAt, toColor] = steps[next];
    this.materials.momo.color.setHex(fromColor).lerp(new THREE.Color(toColor), (progress - fromAt) / (toAt - fromAt));
    this.materials.momo.roughness = 0.5 - Math.min(progress, 0.5) * 0.4;
  }
}
