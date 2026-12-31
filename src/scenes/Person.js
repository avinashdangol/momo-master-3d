import * as THREE from 'three';
import { COLOR } from './palette.js';

const HIP = 0.9, SEAT_HIP = 0.56;
const THIGH = 0.43, SHIN = 0.41, UPPER_ARM = 0.28, FOREARM = 0.25;

const lit = (color, options) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...options });
const smooth = THREE.MathUtils.smoothstep;
const bump = (x, y, cx, cy, size) => Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (size * size));

/** Turns an outline of [radius, height] pairs into a rounded body part, flattened front to back. */
function turned(outline, depth = 1, segments = 22) {
  const curve = new THREE.CatmullRomCurve3(outline.map(([r, y]) => new THREE.Vector3(r, y, 0)));
  const geometry = new THREE.LatheGeometry(curve.getPoints(24).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y)), segments);
  return geometry.scale(1, 1, depth);
}

/** Human head shape: jaw, chin, cheekbones, eye sockets, brow and nose, pushed out of a sphere. */
function headGeometry() {
  const geometry = new THREE.SphereGeometry(1, 48, 36);
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const front = Math.max(0, z);
    const jaw = smooth(-y, 0.05, 1);
    let width = 0.79 - jaw * 0.24 + Math.exp(-((y + 0.12) ** 2) / 0.05) * 0.035;
    let depth = z > 0 ? 0.92 - jaw * 0.1 : 0.98 - jaw * 0.42;
    let push = 0;
    push -= (bump(x, y, -0.34, 0.08, 0.17) + bump(x, y, 0.34, 0.08, 0.17)) * 0.1;
    push += Math.exp(-((y - 0.25) ** 2) / 0.008) * smooth(0.6 - Math.abs(x), 0, 0.4) * 0.045;
    const noseLine = smooth(y, -0.27, -0.2) * (1 - smooth(y, -0.12, 0.2));
    push += Math.exp(-(x * x) / 0.012) * noseLine * 0.22;
    push += (bump(x, y, -0.09, -0.21, 0.07) + bump(x, y, 0.09, -0.21, 0.07)) * 0.07;
    push += bump(x, y, 0, -0.47, 0.17) * 0.06 + bump(x, y, 0, -0.84, 0.2) * 0.1;
    p.setXYZ(i, x * width, y * 1.08, z * depth + push * smooth(front, 0.2, 0.6));
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** Hair that follows the head, with fine strands. `drop` is how far it hangs at the back. */
function hairGeometry(drop) {
  const geometry = new THREE.SphereGeometry(1, 72, 30);
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const angle = Math.atan2(x, z);
    // Hairline: high above the face, lower beside the ears and at the neck.
    const side = Math.abs(angle) / Math.PI;
    const line = THREE.MathUtils.lerp(0.5, -0.38, smooth(side, 0.2, 0.52));
    const strands = Math.sin(angle * 34 + y * 4) * 0.012 + Math.sin(angle * 13) * 0.012;
    let radius = 1.1 + strands;
    let height = y;
    if (y < line) {
      // Below the hairline the hair tucks inside the head and disappears.
      radius = 0.72;
      if (drop > 0 && side > 0.42) {
        const back = smooth(side, 0.42, 0.6);
        radius = THREE.MathUtils.lerp(0.72, 1.06 + strands, back);
        height = y - drop * smooth(line - y, 0, 0.6) * back;
      }
    }
    const horizontal = Math.max(Math.hypot(x, z), y < line && drop > 0 ? 0.55 : 0);
    p.setXYZ(i, Math.sin(angle) * horizontal * radius * 0.84, height * 1.13 + 0.03, Math.cos(angle) * horizontal * radius * 0.97 - 0.03);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function lipsGeometry(curve) {
  const points = [-1, -0.5, 0, 0.5, 1].map((x) => new THREE.Vector3(x * 0.27, curve * x * x * 0.1, -x * x * 0.09));
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 16, 0.032, 7);
}

let shared = null;
/** Shapes are the same for everyone, so they are made once. */
function shapes() {
  shared ??= {
    head: headGeometry(),
    hairShort: hairGeometry(0),
    hairLong: hairGeometry(1.15),
    torso: turned([[0, -0.04], [0.15, -0.03], [0.172, 0.04], [0.15, 0.17], [0.172, 0.33], [0.185, 0.43], [0.15, 0.51], [0.07, 0.56], [0, 0.565]], 0.66, 28),
    hips: turned([[0, -0.13], [0.11, -0.12], [0.168, -0.03], [0.168, 0.05], [0.15, 0.08], [0, 0.09]], 0.74),
    neck: turned([[0.062, 0], [0.052, 0.06], [0.056, 0.14]], 1, 16),
    thigh: turned([[0, 0.05], [0.075, 0.03], [0.088, -0.05], [0.07, -0.3], [0.06, -THIGH], [0, -THIGH - 0.04]]),
    shin: turned([[0, 0.03], [0.058, 0.01], [0.064, -0.1], [0.052, -0.28], [0.052, -SHIN], [0, -SHIN - 0.01]]),
    sleeve: turned([[0, 0.05], [0.052, 0.04], [0.062, -0.03], [0.053, -0.18], [0.05, -UPPER_ARM], [0, -UPPER_ARM - 0.02]], 1, 16),
    forearm: turned([[0, 0.02], [0.041, 0], [0.043, -0.07], [0.029, -FOREARM], [0, -FOREARM - 0.01]], 1, 16),
    cuff: turned([[0.05, 0.03], [0.055, 0], [0.051, -0.07], [0.043, -0.08]], 1, 16),
    palm: new THREE.SphereGeometry(0.036, 14, 10).scale(0.75, 1.25, 1),
    finger: new THREE.CapsuleGeometry(0.0088, 0.045, 3, 6),
    shoe: new THREE.CapsuleGeometry(0.052, 0.14, 5, 12).rotateX(Math.PI / 2).scale(0.92, 0.85, 1),
    eye: new THREE.SphereGeometry(0.125, 16, 12),
    iris: new THREE.CircleGeometry(0.062, 16),
    lid: new THREE.SphereGeometry(0.137, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    brow: new THREE.CapsuleGeometry(0.026, 0.19, 3, 8).rotateZ(Math.PI / 2),
    ear: new THREE.SphereGeometry(0.17, 12, 10).scale(0.35, 1, 0.65),
    smile: lipsGeometry(1), flat: lipsGeometry(0.1), frown: lipsGeometry(-0.9),
  };
  return shared;
}

/** One jointed person with natural proportions. Poses are set from outside, every frame. */
export class Person {
  constructor({ type, look }) {
    this.root = new THREE.Group();
    this.mat = {
      skin: lit(look.skin, { roughness: 0.62 }),
      lips: lit(new THREE.Color(look.skin).lerp(new THREE.Color(0x9c3b34), 0.42), { roughness: 0.5 }),
      hair: lit(look.hair, { roughness: 0.5 }),
      shirt: lit(look.shirt, { roughness: 0.92 }),
      trousers: lit(0x2f3644, { roughness: 0.95 }),
      shoes: lit(0x33211a, { roughness: 0.5 }),
      white: lit(0xf4efe6, { roughness: 0.3 }),
      iris: lit(0x2a170e, { roughness: 0.2 }),
      red: lit(COLOR.red), cream: lit(COLOR.cream), straw: lit(0xd9bd84), teal: lit(0x2c6e73),
    };
    this.#build(shapes(), type.accessory, look.hairStyle);
  }

  #add(parent, geometry, material, x = 0, y = 0, z = 0) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  }

  #joint(parent, x, y, z) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    parent.add(group);
    return group;
  }

  #build(shape, accessory, hairStyle) {
    const { skin, lips, hair, shirt, trousers, shoes, white, iris, red, cream, straw, teal } = this.mat;
    const add = this.#add.bind(this), joint = this.#joint.bind(this);

    this.body = joint(this.root, 0, HIP, 0);
    add(this.body, shape.hips, trousers);
    this.spine = joint(this.body, 0, 0.03, 0);
    add(this.spine, shape.torso, shirt);
    // Shirt front, buttons and collar.
    add(this.spine, new THREE.BoxGeometry(0.026, 0.4, 0.008), shirt, 0, 0.27, 0.121).rotation.x = 0.03;
    for (let i = 0; i < 4; i++) add(this.spine, new THREE.SphereGeometry(0.006, 6, 5), cream, 0, 0.13 + i * 0.095, 0.128);
    const collar = add(this.spine, new THREE.TorusGeometry(0.063, 0.016, 8, 22), shirt, 0, 0.548, 0.004);
    collar.rotation.x = Math.PI / 2 + 0.2;
    add(this.spine, shape.neck, skin, 0, 0.53, 0);

    this.legs = [-1, 1].map((side) => {
      const hip = joint(this.body, side * 0.088, -0.03, 0);
      add(hip, shape.thigh, trousers);
      const knee = joint(hip, 0, -THIGH, 0);
      add(knee, shape.shin, trousers);
      const ankle = joint(knee, 0, -SHIN, 0);
      add(ankle, shape.shoe, shoes, 0, -0.005, 0.045);
      return { hip, knee, ankle };
    });

    this.arms = [-1, 1].map((side) => {
      const shoulder = joint(this.spine, side * 0.193, 0.455, 0);
      add(shoulder, shape.sleeve, shirt);
      const elbow = joint(shoulder, 0, -UPPER_ARM, 0);
      add(elbow, shape.cuff, shirt);
      add(elbow, shape.forearm, skin);
      const hand = joint(elbow, 0, -FOREARM - 0.03, 0);
      add(hand, shape.palm, skin);
      for (let i = 0; i < 4; i++) add(hand, shape.finger, skin, 0, -0.06 + Math.abs(i - 1.4) * 0.006, 0.026 - i * 0.0175);
      add(hand, shape.finger, skin, -side * 0.012, -0.018, 0.042).rotation.x = -0.6;
      return { shoulder, elbow, hand };
    });

    // The head is modelled at size 1 and scaled down. Slightly larger than life, so faces stay readable.
    this.head = joint(this.spine, 0, 0.77, 0.012);
    const face = (this.face = joint(this.head, 0, 0, 0));
    face.scale.setScalar(0.137);
    add(face, shape.head, skin);
    for (const side of [-1, 1]) add(face, shape.ear, skin, side * 0.79, -0.02, -0.06);
    this.lids = [-1, 1].map((side) => {
      const eye = joint(face, side * 0.31, 0.08, 0.72);
      add(eye, shape.eye, white).scale.set(1.12, 0.8, 0.8);
      add(eye, shape.iris, iris, 0, 0, 0.104);
      const lid = add(eye, shape.lid, skin);
      lid.scale.set(1.12, 0.85, 0.85);
      return lid;
    });
    this.brows = [-1, 1].map((side) => {
      const brow = add(face, shape.brow, hair, side * 0.31, 0.29, 0.83);
      brow.rotation.y = side * 0.32;
      return brow;
    });
    this.mouths = {
      happy: add(face, shape.smile, lips, 0, -0.47, 0.86),
      okay: add(face, shape.flat, lips, 0, -0.45, 0.86),
      unhappy: add(face, shape.frown, lips, 0, -0.42, 0.86),
    };
    this.openMouth = add(face, new THREE.SphereGeometry(0.11, 14, 10), iris, 0, -0.46, 0.81);

    const hat = ['sunhat', 'topi', 'beanie'].includes(accessory);
    add(face, hairStyle === 'long' ? shape.hairLong : shape.hairShort, hair);
    if (hairStyle === 'bun') add(face, new THREE.SphereGeometry(0.4, 18, 12), hair, 0, hat ? -0.3 : 0.55, -1.05);

    if (accessory === 'sunhat') {
      const brim = add(face, new THREE.CylinderGeometry(1.75, 1.85, 0.06, 36), straw, 0, 0.55, -0.05);
      brim.rotation.x = -0.08;
      add(face, turned([[1.02, 0.5], [0.99, 0.85], [0.85, 1.2], [0, 1.26]], 1, 30), straw, 0, 0, -0.03);
      add(face, new THREE.CylinderGeometry(1.03, 1.05, 0.16, 30), red, 0, 0.66, -0.03);
    } else if (accessory === 'topi') {
      // Everyday Nepali cap with a simple woven pattern.
      const cap = joint(face, 0, 0.42, -0.04);
      cap.rotation.set(-0.1, 0, 0.05);
      add(cap, turned([[0.98, 0], [0.96, 0.4], [0.86, 0.78], [0.7, 0.86], [0, 0.8]], 1.06, 30), cream);
      for (let i = 0; i < 18; i++) {
        const angle = (i / 18) * Math.PI * 2;
        const patch = add(cap, new THREE.BoxGeometry(0.17, 0.17, 0.03), i % 2 ? red : teal, Math.sin(angle) * 0.965, 0.32, Math.cos(angle) * 1.02);
        patch.rotation.set(0, angle, Math.PI / 4);
      }
    } else if (accessory === 'beanie') {
      add(face, turned([[1.0, 0.3], [1.0, 0.6], [0.82, 1.05], [0.45, 1.27], [0, 1.32]], 1.08, 30), teal, 0, 0, -0.04);
      add(face, new THREE.CylinderGeometry(1.03, 1.03, 0.24, 30), teal, 0, 0.42, -0.04).scale.z = 1.07;
    } else if (accessory === 'backpack') {
      add(this.spine, new THREE.CapsuleGeometry(0.14, 0.16, 5, 14), red, 0, 0.3, -0.17).scale.z = 0.62;
      for (const side of [-1, 1]) add(this.spine, new THREE.CapsuleGeometry(0.016, 0.25, 3, 8), red, side * 0.105, 0.35, 0.105).rotation.x = -0.1;
    } else if (accessory === 'tie') {
      add(this.spine, new THREE.BoxGeometry(0.036, 0.27, 0.012), red, 0, 0.36, 0.132);
      add(this.spine, new THREE.BoxGeometry(0.038, 0.032, 0.022), red, 0, 0.515, 0.115);
    }
  }

  /** Holds the plate in front of the body. It is moved to the table when the person sits. */
  givePlate(served) {
    this.served = served;
    this.root.add(served.plate);
  }

  /**
   * walk: 0 to 1 strength of steps, sit: 0 to 1, carry: 0 to 1, bite: 0 to 1, wave: 0 to 1
   */
  pose({ time, walk = 0, stride = 0, sit = 0, carry = 0, bite = 0, wave = 0, mood = 'okay', chewing = false, restless = false }) {
    const breathe = Math.sin(time * 1.9) * 0.008;
    this.body.position.y = THREE.MathUtils.lerp(HIP + Math.abs(Math.cos(stride)) * 0.018 * walk, SEAT_HIP, sit);
    this.spine.rotation.set(sit * 0.12 + bite * 0.06 + breathe, Math.sin(stride) * 0.07 * walk, 0);
    this.spine.scale.setScalar(1);

    this.legs.forEach(({ hip, knee, ankle }, i) => {
      const phase = stride + i * Math.PI;
      const swing = Math.sin(phase) * 0.48 * walk;
      const bend = Math.max(0, Math.cos(phase)) * 0.85 * walk;
      hip.rotation.x = THREE.MathUtils.lerp(-swing, -Math.PI / 2 + 0.08, sit);
      knee.rotation.x = THREE.MathUtils.lerp(bend, Math.PI / 2 - 0.05, sit);
      ankle.rotation.x = THREE.MathUtils.lerp(swing * 0.4 - bend * 0.35, 0, sit);
    });

    this.arms.forEach(({ shoulder, elbow }, i) => {
      const side = i ? 1 : -1;
      const swing = Math.sin(stride + i * Math.PI) * 0.4 * walk;
      let upper = swing, lower = -0.16 - Math.max(0, -swing) * 0.7, out = side * 0.07;
      upper = THREE.MathUtils.lerp(upper, -0.42, carry);
      lower = THREE.MathUtils.lerp(lower, -1.3, carry);
      out = THREE.MathUtils.lerp(out, -side * 0.12, carry);
      const rest = sit * (1 - carry);
      upper = THREE.MathUtils.lerp(upper, -0.6, rest);
      lower = THREE.MathUtils.lerp(lower, -0.95, rest);
      if (i) {
        upper = THREE.MathUtils.lerp(upper, -0.95, bite);
        lower = THREE.MathUtils.lerp(lower, -2.05, bite);
        out = THREE.MathUtils.lerp(out, -0.3, bite);
        upper = THREE.MathUtils.lerp(upper, -0.5, wave);
        lower = THREE.MathUtils.lerp(lower, -2.1 + Math.sin(time * 9) * 0.12, wave);
        out = THREE.MathUtils.lerp(out, 0.45, wave);
      }
      shoulder.rotation.set(upper, 0, out);
      elbow.rotation.set(lower, 0, 0);
    });

    if (this.served) {
      const { plate } = this.served;
      plate.position.set(0, THREE.MathUtils.lerp(1.1, 0.75, sit), THREE.MathUtils.lerp(0.36, 0.5, sit));
    }

    this.head.rotation.set(sit * (1 - bite) * 0.16 + (restless ? 0.06 : 0), restless ? Math.sin(time * 2.2) * 0.4 : Math.sin(time * 0.7) * 0.06, 0);
    const blink = time % 3.7 < 0.13;
    this.lids.forEach((lid) => { lid.rotation.x = blink ? 1.25 : -0.12; });
    this.brows.forEach((brow, i) => {
      const side = i ? 1 : -1;
      brow.rotation.z = mood === 'unhappy' ? side * 0.3 : -side * 0.1;
      brow.position.y = mood === 'happy' ? 0.31 : 0.28;
    });
    const open = bite > 0.55;
    this.openMouth.visible = open;
    for (const [name, mouth] of Object.entries(this.mouths)) mouth.visible = !open && name === mood;
    this.face.scale.y = 0.137 * (chewing && !open ? 1 + Math.sin(time * 13) * 0.008 : 1);
  }

  dispose() {
    this.root.removeFromParent();
    this.served?.dispose();
    Object.values(this.mat).forEach((material) => material.dispose());
    const reused = new Set(Object.values(shapes()));
    this.root.traverse((object) => {
      if (!object.geometry || reused.has(object.geometry)) return;
      // The plate shares its shapes with the stall, so it must not be deleted here.
      let parent = object;
      while (parent && parent !== this.served?.plate) parent = parent.parent;
      if (!parent) object.geometry.dispose();
    });
  }
}
