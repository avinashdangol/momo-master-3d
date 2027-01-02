import * as THREE from 'three';
import { mergeStatic } from './mergeStatic.js';

/** Light and sky at certain hours. Between them everything changes gradually. */
const HOURS = [
  { hour: 10, sun: [0xfff0d8, 2.7], sky: [0xdcebff, 0x8a6a50, 1.35], colors: [0x4f86c6, 0x86b4dc, 0xc4dcea, 0xf3ead6], fog: 0xd9dcd8, lamp: 4 },
  { hour: 16, sun: [0xffe2b4, 2.8], sky: [0xfff0dc, 0x85603f, 1.25], colors: [0x5a87bd, 0x9dbad2, 0xead9b8, 0xffe0ad], fog: 0xe6cfae, lamp: 6 },
  { hour: 17.7, sun: [0xffcf94, 2.9], sky: [0xffe3c4, 0x7a4a36, 1.05], colors: [0x3d3a68, 0xa5617a, 0xf0a068, 0xffd9a0], fog: 0xe9a878, lamp: 9 },
  { hour: 18.9, sun: [0xd99a9c, 1.25], sky: [0xb79cc0, 0x5c4048, 0.95], colors: [0x1c2148, 0x4c3a6c, 0x9c5a78, 0xd98a70], fog: 0x7d5f78, lamp: 17 },
  { hour: 20, sun: [0x93a6dc, 0.75], sky: [0x7f8cc4, 0x4a3a40, 0.85], colors: [0x0a0f26, 0x141b3c, 0x232a52, 0x3a3a62], fog: 0x2f3152, lamp: 24 },
];
/** Mist at certain hours: a little left from the morning, and more towards the evening. */
/** On a wide square there is much more air between the stall and the houses. The mist is thinner there. */
const OPEN_SQUARE = 0.3;
const MIST = [[10, 0.5], [12.5, 0.15], [16, 0.2], [18.5, 0.6], [21, 0.7]];
const SPLASHES = 110;
const RAIN = { x: 9, top: 6.5, from: -9.5, to: 3.2, drops: 620, speed: 9 };

const mix = (a, b, share, target) => target.setHex(a).lerp(new THREE.Color(b), share);

/** Time of day, rain and festival decorations. */
export class Atmosphere {
  constructor(view) {
    this.view = view;
    this.root = new THREE.Group();
    this.rain = createRain();
    this.festivals = { dashain: createDashain(), tihar: createTihar() };
    this.splashes = createSplashes();
    this.root.add(this.rain, this.splashes, ...Object.values(this.festivals));
    this.time = 0;
    this.shown = null;
    this.wetness = 0;
    this.matrix = new THREE.Matrix4();
  }

  /** Tells which street gets wet and lights up. */
  setStreet(street, stall, hills = null) {
    this.hills = hills;
    this.street = street;
    this.stall = stall;
    this.view.effects.lake = { pokhara: 0.75, chitwan: 0.5 }[street.userData.city] ?? 0;
    this.shown = null;
  }

  update(delta, { hour, raining, festival }) {
    this.time += delta;
    this.rain.visible = this.splashes.visible = raining;
    this.#wet(delta, raining);
    for (const [name, group] of Object.entries(this.festivals)) group.visible = name === festival;
    if (raining) {
      this.#fall(delta);
      this.#splash(delta);
    }
    if (festival === 'dashain') this.#fly();
    if (festival === 'tihar') this.festivals.tihar.userData.flames.forEach((flame, i) => { flame.scale.y = 1 + Math.sin(this.time * 9 + i * 2) * 0.2; });

    // Light changes slowly, so there is no need to recalculate it for every frame.
    const step = `${Math.round(hour * 12)}:${raining}`;
    if (step === this.shown) return;
    this.shown = step;
    const later = HOURS.findIndex((entry) => entry.hour >= hour);
    const next = later < 0 ? HOURS.length - 1 : Math.max(1, later);
    const from = HOURS[next - 1], to = HOURS[next];
    const share = THREE.MathUtils.clamp((hour - from.hour) / (to.hour - from.hour), 0, 1);
    const number = (a, b) => THREE.MathUtils.lerp(a, b, share);
    const { sun, sky, lamp } = this.view.lights;
    const { scene } = this.view;
    mix(from.sun[0], to.sun[0], share, sun.color);
    sun.intensity = number(from.sun[1], to.sun[1]) * (raining ? 0.4 : 1);
    mix(from.sky[0], to.sky[0], share, sky.color);
    mix(from.sky[1], to.sky[1], share, sky.groundColor);
    sky.intensity = number(from.sky[2], to.sky[2]) * (raining ? 1.1 : 1);
    lamp.intensity = number(from.lamp, to.lamp) + (raining ? 5 : 0);
    const grey = new THREE.Color(0x8b96a3).multiplyScalar(number(hour < 17 ? 1 : 0.8, hour > 18 ? 0.2 : 0.8));
    const color = new THREE.Color();
    const cloudy = (a, b) => mix(a, b, share, color).lerp(grey, raining ? 0.75 : 0);
    scene.background.paint(from.colors.map((value, i) => cloudy(value, to.colors[i]).getStyle()));
    scene.fog.color.copy(cloudy(from.fog, to.fog));
    this.hills?.color.copy(scene.fog.color).multiplyScalar(0.8).lerp(color.set(this.hills.userData.tint ?? 0x6f8fb0), (this.hills.userData.strength ?? 0.35) * Math.min(1, sun.intensity / 2.5));
    scene.environmentIntensity = 0.12 + 0.05 * sun.intensity;

    const after = Math.max(1, MIST.findIndex(([at]) => at >= hour)), [h1, m1] = MIST[after - 1], [h2, m2] = MIST[after];
    this.view.effects.mist = Math.max(raining ? 0.9 : 0, THREE.MathUtils.mapLinear(THREE.MathUtils.clamp(hour, h1, h2), h1, h2, m1, m2)) * (this.hills ? OPEN_SQUARE : this.street.userData.mist ?? 1);
    // Windows and the sign light up as it gets dark.
    const dark = THREE.MathUtils.smoothstep(hour, 16.5, 19) + (raining ? 0.3 : 0);
    this.stall.signMaterial.emissiveIntensity = Math.min(1, dark) * 0.75;
    this.street.userData.glowing.forEach((material) => {
      material.userData.base ??= material.emissiveIntensity;
      material.emissiveIntensity = material.userData.base * (0.7 + 1.1 * Math.min(1, dark));
    });
  }

  /** The ground gets wet in seconds and dries slowly. Wet stone is darker and shines. */
  #wet(delta, raining) {
    const before = this.wetness;
    this.wetness = THREE.MathUtils.clamp(before + delta * (raining ? 0.25 : -0.05), 0, 1);
    this.view.effects.wet = this.wetness;
    if (this.wetness === before && this.wetStreet === this.street) return;
    this.wetStreet = this.street;
    this.street.userData.wet.forEach((material) => {
      material.roughness = 1 - 0.55 * this.wetness;
      material.color.setScalar(1 - 0.22 * this.wetness);
    });
  }

  /** Rings where drops hit the ground. */
  #splash(delta) {
    const { drops } = this.splashes.userData;
    drops.forEach((drop, i) => {
      drop.age += delta * 3.2;
      if (drop.age >= 1) {
        do {
          drop.x = (Math.random() * 2 - 1) * RAIN.x;
          drop.z = RAIN.from + Math.random() * (RAIN.to - RAIN.from);
        } while (Math.abs(drop.x) < 3 && drop.z > -0.95 && drop.z < 1.05);
        drop.age %= 1;
      }
      const size = 0.015 + drop.age * 0.065;
      this.matrix.makeScale(size, 1, size).setPosition(drop.x, 0.045, drop.z);
      this.splashes.setMatrixAt(i, this.matrix);
      const light = (0.25 + 0.5 * Math.min(1, this.view.lights.sun.intensity)) * (1 - drop.age);
      this.splashes.instanceColor.setXYZ(i, light, light, light);
    });
    this.splashes.instanceMatrix.needsUpdate = this.splashes.instanceColor.needsUpdate = true;
  }

  #fall(delta) {
    const { position } = this.rain.geometry.attributes;
    for (let i = 0; i < position.count; i += 2) {
      let y = position.getY(i) - RAIN.speed * delta;
      const x = position.getX(i), z = position.getZ(i);
      // Nobody gets wet under the awning.
      const covered = Math.abs(x) < 3 && z > -0.95 && z < 1.05;
      if (y < (covered ? 2.8 : 0)) y += RAIN.top - (covered ? 2.8 : 0);
      position.setY(i, y);
      position.setY(i + 1, y + 0.24);
    }
    position.needsUpdate = true;
  }

  #fly() {
    this.festivals.dashain.userData.kites.forEach((kite, i) => {
      const t = this.time * 0.5 + i * 2.1;
      kite.position.set(kite.userData.x + Math.sin(t) * 0.8, kite.userData.y + Math.sin(t * 1.7) * 0.22, kite.userData.z);
      kite.rotation.z = Math.sin(t * 1.3) * 0.35;
    });
  }
}

function createRain() {
  const points = new Float32Array(RAIN.drops * 6);
  for (let i = 0; i < RAIN.drops; i++) {
    const x = (Math.random() * 2 - 1) * RAIN.x, y = Math.random() * RAIN.top, z = RAIN.from + Math.random() * (RAIN.to - RAIN.from);
    points.set([x, y, z, x + 0.02, y + 0.24, z], i * 6);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(points, 3));
  const rain = new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({ color: 0xd5e2ee, transparent: true, opacity: 0.55, depthWrite: false }));
  rain.frustumCulled = false;
  return rain;
}

function createSplashes() {
  const material = new THREE.MeshBasicMaterial({ color: 0x9fb2c4, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const rings = new THREE.InstancedMesh(new THREE.RingGeometry(0.72, 1, 14).rotateX(-Math.PI / 2), material, SPLASHES);
  rings.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(SPLASHES * 3), 3);
  rings.frustumCulled = false;
  rings.userData.drops = Array.from({ length: SPLASHES }, () => ({ x: 0, z: 0, age: 1 + Math.random() }));
  return rings;
}

/** Dashain: kites over the street, and colourful paper pennants between the houses. */
function createDashain() {
  const group = new THREE.Group();
  const colors = [0xd8412f, 0xf0b52e, 0x3f8a54, 0x3a78b8, 0xe9e2d0];
  const materials = colors.map((color) => new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
  const flat = (points) => new THREE.ShapeGeometry(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y))));
  const pennants = new THREE.Group();
  const paper = flat([[-0.13, 0], [0.13, 0], [0, -0.3]]);
  for (const [x1, y1, z1, x2, y2, z2] of [[-9, 3.5, -3.8, -2.9, 3.3, -1.6], [2.9, 3.3, -1.6, 9, 3.5, -3.8], [-10, 3.1, -8, 0, 2.5, -8], [0, 2.5, -8, 10, 3.1, -8]]) {
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x1, y1, z1), new THREE.Vector3((x1 + x2) / 2, Math.min(y1, y2) - 0.5, (z1 + z2) / 2), new THREE.Vector3(x2, y2, z2));
    for (let i = 0; i < 22; i++) {
      const mesh = new THREE.Mesh(paper, materials[i % 5]);
      mesh.position.copy(curve.getPoint(i / 21));
      pennants.add(mesh);
    }
  }
  const diamond = flat([[0, 0.42], [0.36, 0], [0, -0.42], [-0.36, 0]]), tail = flat([[-0.02, -0.4], [0.02, -0.4], [0.09, -0.95], [0.02, -0.95]]);
  group.userData.kites = [[-6.3, 4.1, -8.6], [-3.9, 4.5, -9], [4.6, 4.4, -8.8], [6.9, 3.9, -8.4]].map(([x, y, z], i) => {
    const kite = new THREE.Group();
    kite.add(new THREE.Mesh(diamond, materials[i]), new THREE.Mesh(tail, materials[(i + 1) % 5]));
    Object.assign(kite.userData, { x, y, z });
    group.add(kite);
    return kite;
  });
  group.add(mergeStatic(pennants));
  return group;
}

/** Tihar: rows of small oil lamps, marigold garlands and warm lights on the houses. */
function createTihar() {
  const group = new THREE.Group(), still = new THREE.Group();
  const clay = new THREE.MeshLambertMaterial({ color: 0xa4552f });
  const flame = new THREE.MeshBasicMaterial({ color: 0xffc04a }), halo = new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: 0.22, depthWrite: false });
  const petals = [0xf0941f, 0xf7bb2e].map((color) => new THREE.MeshLambertMaterial({ color, emissive: color, emissiveIntensity: 0.3 }));
  const bowl = new THREE.CylinderGeometry(0.075, 0.045, 0.045, 12), light = new THREE.SphereGeometry(0.026, 8, 8).scale(1, 1.9, 1), glow = new THREE.SphereGeometry(0.11, 10, 8);
  const places = [];
  for (let x = -6.6; x <= 6.7; x += 0.55) places.push([x, 0.09, -4.52]);
  for (const x of [-2.55, -2.2, -1.85, 2.2, 2.55]) places.push([x, 0.02, 1.15]);
  const flames = places.map(([x, y, z]) => {
    const base = new THREE.Mesh(bowl, clay), shine = new THREE.Mesh(glow, halo), fire = new THREE.Mesh(light, flame);
    base.position.set(x, y + 0.022, z);
    fire.position.set(x, y + 0.085, z);
    shine.position.copy(fire.position);
    still.add(base, shine);
    return fire;
  });
  // The flames move in four groups instead of one by one.
  group.userData.flames = [0, 1, 2, 3].map((turn) => {
    const part = new THREE.Group();
    flames.filter((_, i) => i % 4 === turn).forEach((fire) => part.add(fire));
    group.add(part);
    return mergeStatic(part);
  });
  const ball = new THREE.IcosahedronGeometry(0.07, 0);
  for (const [x1, x2, y, z] of [[-9, -5.5, 2.7, -8.5], [-5.5, -2, 2.7, -8.5], [2, 5.5, 2.7, -8.5], [5.5, 9, 2.7, -8.5]]) {
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x1, y, z), new THREE.Vector3((x1 + x2) / 2, y - 0.8, z), new THREE.Vector3(x2, y, z));
    for (let i = 0; i < 26; i++) {
      const mesh = new THREE.Mesh(ball, petals[i % 2]);
      mesh.position.copy(curve.getPoint(i / 25));
      still.add(mesh);
    }
  }
  const bulb = new THREE.SphereGeometry(0.04, 6, 5), warm = [0xffd070, 0xff9a50, 0xfff0b0].map((color) => new THREE.MeshBasicMaterial({ color }));
  for (let x = -9; x <= 9; x += 0.9) for (let i = 0; i < 9; i++) {
    const mesh = new THREE.Mesh(bulb, warm[(i + Math.round(x)) % 3 < 0 ? 0 : (i + Math.round(x)) % 3]);
    mesh.position.set(x, 4.9 - i * 0.24, -9.35);
    still.add(mesh);
  }
  group.add(mergeStatic(still));
  return group;
}
