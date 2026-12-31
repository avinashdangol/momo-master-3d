import * as THREE from 'three';
import { COLOR } from './palette.js';
import { mergeStatic } from './mergeStatic.js';
import { Person } from './Person.js';
import { createDiningTable } from './StreetScene.js';

const lit = (options) => new THREE.MeshLambertMaterial(options);
const MARIGOLD = [0xf0941f, 0xf7bb2e];

/** Balls along a hanging curve, such as flowers or lights. */
function hanging(from, to, sag, count, geometry, material) {
  const middle = from.clone().lerp(to, 0.5);
  middle.y -= sag * 2;
  const curve = new THREE.QuadraticBezierCurve3(from, middle, to);
  const group = new THREE.Group();
  for (let i = 0; i < count; i++) {
    const mesh = new THREE.Mesh(geometry, Array.isArray(material) ? material[i % material.length] : material);
    mesh.position.copy(curve.getPoint(i / (count - 1)));
    group.add(mesh);
  }
  return group;
}
const v = (x, y, z) => new THREE.Vector3(x, y, z);

/** Things the player buys: extra tables, decorations, tea and helpers. */
export class StallExtras {
  constructor() {
    this.root = new THREE.Group();
    this.tables = [1, 2].map((index) => mergeStatic(createDiningTable(index)));
    this.decor = [createFlowers(), createColouredLights()];
    this.tea = createTea();
    this.root.add(...this.tables, ...this.decor, this.tea);
    this.helpers = {
      cook: { type: { accessory: 'topi' }, look: { skin: 0xc48a62, hair: 0x1f1612, shirt: 0xf0e8d8, hairStyle: 'short' }, at: [-3.02, -0.62], turn: 0.75 },
      waiter: { type: { accessory: 'beanie' }, look: { skin: 0xa9714b, hair: 0x1f1612, shirt: 0xb9301f, hairStyle: 'bun' }, at: [2.98, -0.95], turn: -0.6 },
    };
    this.staff = {};
    this.time = 0;
  }

  show({ tables, stall, tea, cook, waiter }) {
    this.tables.forEach((table, i) => { table.visible = tables > i; });
    this.decor.forEach((part, i) => { part.visible = stall > i; });
    this.tea.visible = tea > 0;
    for (const [id, hired] of Object.entries({ cook, waiter })) {
      if (hired && !this.staff[id]) {
        const { type, look, at: [x, z], turn } = this.helpers[id];
        const person = (this.staff[id] = new Person({ type, look }));
        person.root.position.set(x, 0, z);
        person.root.rotation.y = turn;
        this.root.add(person.root);
      } else if (!hired && this.staff[id]) {
        this.staff[id].dispose();
        delete this.staff[id];
      }
    }
  }

  /** `busy` is the id of the helper who is working now. */
  update(delta, busy) {
    if (delta <= 0) return;
    this.time += delta;
    Object.entries(this.staff).forEach(([id, person], i) => {
      const work = busy === id ? 1 : 0;
      person.work = THREE.MathUtils.damp(person.work ?? 0, work, 9, delta);
      person.pose({ time: this.time + i * 2, carry: person.work * (0.75 + Math.sin(this.time * 11) * 0.2), mood: 'happy' });
    });
  }

  get isMoving() {
    return Object.values(this.staff).some(({ work }) => work > 0.02);
  }
}

/** Marigold garlands along the awning and pots at its feet. */
function createFlowers() {
  const group = new THREE.Group();
  const petals = MARIGOLD.map((color) => lit({ color, emissive: color, emissiveIntensity: 0.18 }));
  const flower = new THREE.IcosahedronGeometry(0.05, 1);
  for (let i = 0; i < 6; i++) group.add(hanging(v(-3 + i, 2.6, 1.06), v(-2 + i, 2.6, 1.06), 0.11, 15, flower, petals));
  const pot = new THREE.CylinderGeometry(0.17, 0.12, 0.26, 16), clay = lit({ color: COLOR.terracotta }), leaf = lit({ color: COLOR.green });
  for (const x of [-2.5, 2.2]) {
    const base = new THREE.Mesh(pot, clay);
    base.position.set(x, 0.13, 1.02);
    group.add(base);
    for (let i = 0; i < 9; i++) {
      const angle = i * 2.4, radius = 0.045 * Math.sqrt(i * 2);
      const green = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), leaf);
      green.position.set(x + Math.cos(angle) * radius, 0.3, 1.02 + Math.sin(angle) * radius);
      const bloom = new THREE.Mesh(flower, petals[i % 2]);
      bloom.position.set(green.position.x, 0.38 + (i % 3) * 0.03, green.position.z);
      group.add(green, bloom);
    }
  }
  return mergeStatic(group);
}

function createColouredLights() {
  const group = new THREE.Group();
  const colors = [0xff6b5e, 0xffd35c, 0x6fd8a0, 0x6fb7ff, 0xe58cff].map((color) => new THREE.MeshBasicMaterial({ color }));
  const bulb = new THREE.SphereGeometry(0.035, 8, 6);
  for (let i = 0; i < 4; i++) group.add(hanging(v(-3 + i * 1.5, 3.02, 0.98), v(-1.5 + i * 1.5, 3.02, 0.98), 0.09, 12, bulb, colors));
  for (const x of [-2.72, 2.72]) group.add(hanging(v(x, 2.6, 0.82), v(x, 1.05, 0.82), 0, 11, bulb, colors));
  return mergeStatic(group);
}

/** A kettle and glasses on the side table. */
function createTea() {
  const group = new THREE.Group();
  const metal = lit({ color: 0xc9b070 }), tea = lit({ color: 0xb06a30 }), dark = lit({ color: COLOR.woodDark });
  const add = (geometry, material, x, y, z) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    group.add(mesh);
    return mesh;
  };
  add(new THREE.SphereGeometry(0.17, 20, 14), metal, 0, 0.15, 0).scale.y = 0.85;
  add(new THREE.SphereGeometry(0.03, 8, 6), dark, 0, 0.32, 0);
  add(new THREE.CylinderGeometry(0.02, 0.035, 0.22, 10), metal, 0.2, 0.2, 0).rotation.z = -0.9;
  add(new THREE.TorusGeometry(0.13, 0.014, 6, 20, Math.PI), dark, 0, 0.26, 0);
  for (const [x, z] of [[0.36, 0.16], [0.44, -0.02], [-0.32, 0.2], [-0.4, 0]]) add(new THREE.CylinderGeometry(0.04, 0.032, 0.11, 14), tea, x, 0.055, z);
  group.position.set(-4.7, 0.82, -0.9);
  group.rotation.y = 0.25;
  return mergeStatic(group);
}
