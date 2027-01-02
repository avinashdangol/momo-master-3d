import * as THREE from 'three';
import { KEEPSAKES, WEARABLES } from '../data/market.js';
import { Builder } from './vehicles.js';

const WOOD = 0x8a5230, DARK = 0x5d3520, BRASS = 0xd9a441, COPPER = 0xb9673a, RED = 0xb5202f, GREEN = 0x3f7d34, ORANGE = 0xf0a021, CREAM = 0xf3e6c8;
const v = (x, y, z) => new THREE.Vector3(x, y, z);
const turned = (outline) => new THREE.LatheGeometry(outline.map(([r, y]) => new THREE.Vector2(r, y)), 20);

/** Everything stands on the ground at 0, and is about 0.2 m high. */
const MAKE = {
  elephant: (b) => { b.ball(0.07, WOOD, 0, 0.1, 0, [1.25, 1, 0.9]).ball(0.045, WOOD, 0.1, 0.13, 0); for (const x of [-0.05, 0.05]) for (const z of [-0.035, 0.035]) b.add(new THREE.CylinderGeometry(0.019, 0.021, 0.08, 10), WOOD, x, 0.04, z); b.bar(v(0.135, 0.12, 0), v(0.155, 0.04, 0), 0.012, WOOD); for (const z of [-0.045, 0.045]) b.ball(0.035, DARK, 0.085, 0.135, z, [0.8, 1, 0.25]); b.box(0.09, 0.012, 0.13, RED, -0.005, 0.168, 0); },
  window: (b) => { b.box(0.2, 0.22, 0.02, DARK, 0, 0.11, 0); for (let i = -2; i <= 2; i++) b.box(0.012, 0.15, 0.012, WOOD, i * 0.028, 0.115, 0.014).box(0.14, 0.012, 0.012, WOOD, 0, 0.115 + i * 0.03, 0.018); b.box(0.25, 0.025, 0.04, WOOD, 0, 0.225, 0).box(0.25, 0.02, 0.04, WOOD, 0, 0.01, 0); },
  postcards: (b) => { for (const [i, colour] of [0x4f86b5, 0xd98a5f, 0x5f8f5a].entries()) b.add(new THREE.BoxGeometry(0.13, 0.09, 0.004).rotateX(-0.25).rotateY(i * 0.25 - 0.25), colour, (i - 1) * 0.05, 0.05, i * 0.012).add(new THREE.BoxGeometry(0.14, 0.1, 0.003).rotateX(-0.25).rotateY(i * 0.25 - 0.25), CREAM, (i - 1) * 0.05, 0.05, i * 0.012 - 0.004); },
  puppet: (b) => { b.add(new THREE.ConeGeometry(0.06, 0.13, 16), RED, 0, 0.065, 0).ball(0.032, 0xb57c54, 0, 0.155, 0).ball(0.034, 0x1f1612, 0, 0.165, -0.007).bar(v(-0.075, 0.1, 0), v(0.075, 0.1, 0), 0.011, ORANGE); },
  lantern: (b) => { b.add(turned([[0.02, 0], [0.065, 0.03], [0.08, 0.09], [0.065, 0.15], [0.02, 0.18]]), 0xffc861, 0, 0, 0).add(new THREE.CylinderGeometry(0.026, 0.026, 0.015, 12), DARK, 0, 0.185, 0).add(new THREE.CylinderGeometry(0.026, 0.026, 0.015, 12), DARK, 0, 0.007, 0); },
  flute: (b) => { b.bar(v(-0.12, 0.05, 0), v(0.12, 0.05, 0), 0.011, 0xc99a55); for (const x of [-0.07, 0.07]) b.box(0.02, 0.04, 0.05, DARK, x, 0.02, 0); for (let i = 0; i < 6; i++) b.ball(0.004, DARK, -0.03 + i * 0.022, 0.061, 0); },
  jug: (b) => { b.add(turned([[0.045, 0], [0.03, 0.02], [0.065, 0.07], [0.06, 0.11], [0.022, 0.15], [0.02, 0.19], [0.036, 0.205]]), BRASS).bar(v(0.055, 0.08, 0), v(0.115, 0.16, 0), 0.01, BRASS); },
  pot: (b) => { b.add(turned([[0.03, 0], [0.085, 0.045], [0.09, 0.085], [0.045, 0.135], [0.04, 0.15], [0.07, 0.175]]), COPPER); },
  cups: (b) => { for (const [x, z] of [[-0.06, 0], [0.01, 0.03], [0.07, -0.01]]) b.add(turned([[0.02, 0], [0.026, 0.03], [0.032, 0.07]]), BRASS, x, 0, z).add(new THREE.CylinderGeometry(0.029, 0.029, 0.004, 16), DARK, x, 0.06, z); },
  tea_box: (b) => { b.box(0.12, 0.16, 0.08, 0x274a3a, 0, 0.08, 0).box(0.122, 0.05, 0.082, 0xf2dca0, 0, 0.085, 0).box(0.1, 0.02, 0.06, BRASS, 0, 0.165, 0); },
  topi: (b) => { b.add(new THREE.CylinderGeometry(0.068, 0.078, 0.085, 24).scale(0.85, 1, 1.15), CREAM, 0, 0.043, 0); for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; b.ball(0.007, [RED, 0x20242c, GREEN][i % 3], Math.sin(a) * 0.063, 0.03 + (i % 2) * 0.03, Math.cos(a) * 0.085); } },
  pashmina: (b) => { for (let i = 0; i < 3; i++) b.add(new THREE.CapsuleGeometry(0.018, 0.13, 4, 10).rotateZ(Math.PI / 2).scale(1, 1, 3.6), i === 1 ? 0xa33a6e : 0x8a2f5b, 0, 0.02 + i * 0.034, 0); b.box(0.02, 0.112, 0.136, 0xe0ad3c, 0.05, 0.054, 0); },
  scarf: (b) => { for (let i = 0; i < 2; i++) b.add(new THREE.CapsuleGeometry(0.018, 0.12, 4, 10).rotateZ(Math.PI / 2).scale(1, 1, 3.2), CREAM, 0, 0.02 + i * 0.034, 0); for (let i = 0; i < 12; i++) b.box(0.014, 0.004, 0.014, [RED, 0x20242c, GREEN][i % 3], -0.055 + (i % 4) * 0.036, 0.073, -0.03 + Math.floor(i / 4) * 0.03); },
  oranges: (b) => { for (const [x, y, z] of [[-0.05, 0.04, 0.02], [0.03, 0.04, 0.03], [-0.01, 0.04, -0.045], [-0.01, 0.1, 0]]) b.ball(0.042, 0xee8418, x, y, z).ball(0.006, GREEN, x, y + 0.041, z); },
  bananas: (b) => { for (let i = 0; i < 4; i++) b.add(new THREE.TorusGeometry(0.085, 0.017, 10, 16, 1.9).rotateZ(-2.5).rotateY(0.25 * i - 0.4), 0xf2cf3a, 0, 0.1, (i - 1.5) * 0.022); },
  apples: (b) => { for (const [x, y, z] of [[-0.05, 0.04, 0.02], [0.03, 0.04, 0.03], [-0.01, 0.04, -0.045], [-0.01, 0.1, 0]]) b.ball(0.042, 0xc02a24, x, y, z, [1, 0.92, 1]).bar(v(x, y + 0.036, z), v(x + 0.006, y + 0.055, z), 0.003, DARK); },
  milk_tea: (b) => { b.add(new THREE.CylinderGeometry(0.04, 0.03, 0.1, 18), 0xc58a55, 0, 0.055, 0).add(new THREE.CylinderGeometry(0.041, 0.04, 0.012, 18), 0xe0b184, 0, 0.11, 0).add(new THREE.CylinderGeometry(0.065, 0.055, 0.008, 20), 0xf4f0e6, 0, 0.004, 0); },
  lemon_tea: (b) => { b.add(new THREE.CylinderGeometry(0.04, 0.03, 0.1, 18), 0xc9641c, 0, 0.055, 0).add(new THREE.CylinderGeometry(0.03, 0.03, 0.008, 18).rotateX(1.2), 0xf3dc4c, 0.03, 0.115, 0).add(new THREE.CylinderGeometry(0.065, 0.055, 0.008, 20), 0xf4f0e6, 0, 0.004, 0); },
  marigolds: (b) => { b.add(new THREE.CylinderGeometry(0.06, 0.045, 0.09, 14), 0xb4552f, 0, 0.045, 0).ball(0.075, GREEN, 0, 0.12, 0, [1, 0.7, 1]); for (let i = 0; i < 8; i++) b.ball(0.02, i % 2 ? ORANGE : 0xd9481c, Math.sin(i * 2.4) * 0.05, 0.165 - (i % 3) * 0.012, Math.cos(i * 2.4) * 0.05); },
  garland: (b) => { for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; b.ball(0.02, i % 3 ? ORANGE : 0xd9481c, Math.sin(a) * 0.085, 0.11 + Math.cos(a) * 0.09, 0); } },
  roses: (b) => { b.add(turned([[0.03, 0], [0.045, 0.05], [0.03, 0.1]]), 0x2a5490); for (let i = 0; i < 5; i++) { const x = Math.sin(i * 1.3) * 0.05, z = Math.cos(i * 1.3) * 0.04; b.bar(v(0, 0.09, 0), v(x, 0.17, z), 0.004, GREEN).ball(0.022, RED, x, 0.18, z); } },
};

/** One of the things in geometry, from its name. */
export function createGood(id) {
  const b = new Builder();
  MAKE[id](b);
  return b.build();
}

/** At the right end of the stall, turned towards the cook. */
export const SHELF = { x: 4.35, z: -0.75, turn: -0.3, width: 1.55, depth: 0.3 };

/** A wooden shelf at the stall with everything the player brought home from the market. */
export class Shelf {
  constructor() {
    this.root = new THREE.Group();
    this.material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.1 });
    this.key = '';
    this.root.position.set(SHELF.x, 0, SHELF.z);
    this.root.rotation.y = SHELF.turn;
  }

  /** `always` also shows it when it is still empty. Returns true when something changed. */
  show(owned, always) {
    const list = KEEPSAKES.filter((id) => !WEARABLES.includes(id) && owned.has(id)), key = `${always || list.length > 0} ${list}`;
    if (key === this.key) return false;
    this.key = key;
    this.root.children.forEach((mesh) => mesh.geometry.dispose());
    this.root.clear();
    if (!always && !list.length) return true;
    const boards = new Builder(), width = 1.5;
    for (const y of [0.35, 0.72, 1.09]) boards.box(width, 0.03, 0.26, WOOD, 0, y, 0);
    for (const x of [-width / 2, width / 2]) boards.box(0.045, 1.4, 0.27, DARK, x, 0.7, 0);
    boards.box(width, 0.05, 0.27, DARK, 0, 1.4, 0);
    const add = (geometry, x = 0, y = 0) => { const mesh = new THREE.Mesh(geometry, this.material); mesh.position.set(x, y, 0); mesh.castShadow = mesh.receiveShadow = true; this.root.add(mesh); };
    add(boards.build());
    list.forEach((id, i) => add(createGood(id), -0.56 + (i % 5) * 0.28, [1.105, 0.735, 0.365][Math.floor(i / 5)]));
    return true;
  }
}
