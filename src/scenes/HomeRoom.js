import * as THREE from 'three';
import { createOwner } from '../data/owner.js';
import { Person } from './Person.js';
import { Builder } from './vehicles.js';

const BED = { x: -0.95, z: -0.55, height: 0.5 };

/** The own room: a bed, a lamp, and the lights of the valley in the window. */
export class HomeRoom {
  constructor() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c1128);
    this.scene.environmentIntensity = 0.2;
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
    this.sky = new THREE.HemisphereLight(0x9db2ec, 0x4a3226, 0.7);
    this.lamp = new THREE.PointLight(0xffb567, 14, 9, 1.7);
    this.lamp.position.set(0.35, 1.25, -1.25);
    this.moon = new THREE.DirectionalLight(0x9fb8ff, 0.9);
    this.moon.position.set(1.5, 3, -4);
    this.scene.add(this.sky, this.lamp, this.moon, this.moon.target, new THREE.Mesh(room(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 })));
    const glow = (geometry, color, ...at) => { const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color })); mesh.position.set(...at); this.scene.add(mesh); return mesh; };
    glow(new THREE.PlaneGeometry(30, 12), 0x141c40, 1.1, 3, -9);
    glow(new THREE.CircleGeometry(0.42, 40), 0xf6f1d8, 2.6, 3.7, -8.9);
    this.shade = glow(new THREE.CylinderGeometry(0.1, 0.17, 0.2, 20, 1, true), 0xffcf8a, 0.35, 1.02, -1.55);
    const lights = new THREE.InstancedMesh(new THREE.CircleGeometry(0.035, 8), new THREE.MeshBasicMaterial({ color: 0xffcf86 }), 90), matrix = new THREE.Matrix4();
    for (let i = 0; i < 90; i++) lights.setMatrixAt(i, matrix.makeTranslation(-5 + ((i * 7.31) % 12), 0.2 + ((i * 3.77) % 1.5), -8.8));
    this.scene.add(lights);
    this.cover = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xa8322a, roughness: 0.95 }));
    this.cover.scale.set(0.5, 0.36, 0.98);
    this.cover.position.set(BED.x, BED.height + 0.04, BED.z + 0.42);
    this.scene.add(this.cover);
    this.time = 0;
  }

  show(choice) {
    this.person?.dispose();
    this.person = new Person(createOwner(choice));
    this.scene.add(this.person.root);
    this.asleep = false;
    this.slept = 0;
  }

  hide() {
    this.person?.dispose();
    this.person = null;
  }

  sleep() {
    this.asleep = true;
    this.slept = 0;
    const cap = this.person.face.getObjectByName('cap');
    if (cap) cap.visible = false;
  }

  /** True when the night is over. */
  get rested() {
    return this.asleep && this.slept > 5;
  }

  render(renderer, delta, { width, height }, environment) {
    const { person, camera, asleep } = this;
    if (!person) return;
    this.time += delta;
    if (asleep) this.slept += delta;
    const dark = asleep ? THREE.MathUtils.smoothstep(this.slept, 0.3, 1.8) : 0, morning = asleep ? THREE.MathUtils.smoothstep(this.slept, 3.4, 5) : 0;
    this.lamp.intensity = 14 * (1 - dark);
    this.shade.material.color.setHex(0xffcf8a).multiplyScalar(1 - dark * 0.8);
    this.sky.intensity = THREE.MathUtils.lerp(0.7 - dark * 0.3, 2.2, morning);
    this.moon.intensity = THREE.MathUtils.lerp(0.9, 2.4, morning);
    this.moon.color.setHex(0x9fb8ff).lerp(new THREE.Color(0xffd9a0), morning);
    this.cover.visible = asleep;
    if (asleep) {
      // On the back, with the head on the pillow.
      person.root.position.set(BED.x, BED.height + 0.1, BED.z + 0.86);
      person.root.rotation.set(-Math.PI / 2, 0, 0);
      // Blinking takes a moment every few seconds. In this moment the eyes are closed, and they stay so.
      person.pose({ time: 0.08 + Math.sin(this.time) * 0.02, mood: 'happy' });
    } else {
      person.root.position.set(0.55, 0, 0.1);
      person.root.rotation.set(0, 0.35, 0);
      person.pose({ time: this.time, mood: 'happy', restless: this.time % 9 > 6 });
    }
    this.scene.environment = environment;
    camera.aspect = width / height;
    const far = 5.1 * Math.max(1, 1.25 / camera.aspect);
    camera.position.set(0.9, 1.75 + dark * 0.5, far * (1 - dark * 0.1));
    camera.lookAt(-0.1 - dark * 0.3, 0.95 - dark * 0.15, -0.6);
    camera.updateProjectionMatrix();
    renderer.setRenderTarget(null);
    renderer.render(this.scene, camera);
  }
}

function room() {
  const b = new Builder(), WALL = 0xd9a679, WOOD = 0x7a4528, DARK = 0x55301c;
  for (let i = 0; i < 12; i++) b.box(0.48, 0.06, 5, i % 2 ? 0x8a5433 : 0x7f4c2d, -2.64 + i * 0.48, -0.03, 0.3);
  // The back wall with a window in it.
  b.box(2.9, 2.9, 0.12, WALL, -1.45, 1.45, -1.9).box(1.3, 2.9, 0.12, WALL, 2.25, 1.45, -1.9).box(1.6, 0.95, 0.12, WALL, 0.8, 0.475, -1.9).box(1.6, 0.55, 0.12, WALL, 0.8, 2.625, -1.9);
  b.box(0.12, 2.9, 5, 0xcf9a6d, -2.9, 1.45, 0.3).box(0.12, 2.9, 5, 0xcf9a6d, 2.9, 1.45, 0.3);
  for (const y of [0.93, 2.37]) b.box(1.9, 0.12, 0.24, WOOD, 0.8, y, -1.86);
  for (const x of [-0.05, 0.8, 1.65]) b.box(0.1, 1.5, 0.16, WOOD, x, 1.65, -1.86);
  // The bed.
  const { x, z, height } = BED;
  b.box(1.12, 0.16, 2.1, WOOD, x, 0.3, z).box(1.16, 0.95, 0.1, DARK, x, 0.55, z - 1.05).box(1.16, 0.5, 0.09, DARK, x, 0.3, z + 1.05);
  for (const side of [-0.5, 0.5]) for (const end of [-1, 1]) b.box(0.09, 0.3, 0.09, DARK, x + side, 0.15, z + end);
  b.box(1.04, 0.16, 2, 0xf2ead8, x, height - 0.06, z).ball(0.3, 0xffffff, x, height + 0.06, z - 0.78, [1.15, 0.34, 0.62]);
  // A small table for the lamp, a carpet, a picture of the mountains and a chest.
  b.box(0.5, 0.05, 0.42, WOOD, 0.35, 0.74, -1.55).box(0.07, 0.72, 0.07, DARK, 0.35, 0.36, -1.55).box(0.05, 0.2, 0.05, 0xc99a3c, 0.35, 0.85, -1.55);
  b.add(new THREE.CylinderGeometry(0.95, 0.95, 0.02, 48), 0x9c2f26, 0.75, 0.012, 0.35).add(new THREE.CylinderGeometry(0.72, 0.72, 0.024, 48), 0xe3b45a, 0.75, 0.014, 0.35).add(new THREE.CylinderGeometry(0.62, 0.62, 0.028, 48), 0x274a6b, 0.75, 0.016, 0.35);
  b.box(0.9, 0.62, 0.04, DARK, -1.5, 1.85, -1.82).box(0.8, 0.52, 0.045, 0x8ab6d6, -1.5, 1.85, -1.815);
  for (const [px, size] of [[-1.68, 0.24], [-1.42, 0.3], [-1.24, 0.2]]) b.add(new THREE.ConeGeometry(size * 0.62, size, 4, 1).scale(1, 1, 0.05), 0xf4f7fa, px, 1.6 + size / 2, -1.785);
  b.box(1.1, 0.55, 0.5, 0x6b3a22, 2.1, 0.3, -1.5).box(1.14, 0.06, 0.54, DARK, 2.1, 0.6, -1.5).box(0.12, 0.12, 0.03, 0xd9ab4a, 2.1, 0.46, -1.24);
  return b.build();
}

/** A little golden house that floats above the own door, so that it can be found from afar. */
export function createHomeSign() {
  const b = new Builder(), root = new THREE.Group();
  b.box(0.5, 0.36, 0.4, 0xffd98a, 0, 0.18).add(new THREE.ConeGeometry(0.46, 0.34, 4).rotateY(Math.PI / 4), 0xd9382b, 0, 0.53).box(0.13, 0.22, 0.03, 0x6b3a22, 0, 0.11, 0.2);
  const sign = new THREE.Mesh(b.build(), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.8, 36).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff4fa8, transparent: true, opacity: 0.9, depthWrite: false, fog: false }));
  ring.position.y = 0.05;
  sign.name = 'sign';
  // The own front door, on the wall behind the ring.
  const d = new Builder();
  d.box(1.5, 2.4, 0.1, 0x55301c, 0, 1.2, -0.7).box(1.16, 2.1, 0.1, 0x1f6f78, 0, 1.05, -0.66).box(0.05, 2.1, 0.03, 0x134a52, 0, 1.05, -0.6).ball(0.035, 0xe0b040, 0.1, 1.05, -0.58).ball(0.035, 0xe0b040, -0.1, 1.05, -0.58);
  for (const x of [-0.29, 0.29]) for (const y of [0.6, 1.5]) d.box(0.36, 0.66, 0.02, 0x2b8a94, x, y, -0.6);
  d.box(1.7, 0.12, 0.3, 0x6b3a22, 0, 2.45, -0.62).box(1.3, 0.1, 0.4, 0x8f887e, 0, 0.05, -0.55);
  for (let i = 0; i < 11; i++) d.ball(0.06, i % 2 ? 0xf0a021 : 0xd9581c, -0.62 + i * 0.124, 2.28 - Math.sin((i / 10) * Math.PI) * 0.14, -0.56);
  root.add(sign, ring, new THREE.Mesh(d.build(), new THREE.MeshLambertMaterial({ vertexColors: true })));
  root.visible = false;
  return root;
}
