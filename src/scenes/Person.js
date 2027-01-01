import * as THREE from 'three';
import { COLOR } from './palette.js';
import { bodyShapes } from './people/bodyShapes.js';
import { wearSimpleBody } from './people/simpleBody.js';
import { HIP, JOINTS, SIDES, SPREAD } from './people/joints.js';

const SEAT_HIP = 0.56;
/** Slightly larger than life, so faces stay readable from across the counter. */
const HEAD_SCALE = 1.1;

const lit = (color, options) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...options });
/** The slight glow stands in for light bouncing off the counter, which would be costly to calculate. */
const shaded = (color, options) => lit(color, { vertexColors: true, emissive: color, emissiveIntensity: 0.2, ...options });

/** Turns an outline of [radius, height] pairs into a round object, such as a hat. */
function turned(outline, segments = 36) {
  const curve = new THREE.CatmullRomCurve3(outline.map(([r, y]) => new THREE.Vector3(r, y, 0)), false, 'centripetal');
  return new THREE.LatheGeometry(curve.getPoints(28).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y)), segments);
}

let small = null;
const smallShapes = () => (small ??= {
  eye: new THREE.SphereGeometry(0.0128, 18, 14),
  iris: new THREE.CircleGeometry(0.0062, 20),
  pupil: new THREE.CircleGeometry(0.0029, 14),
  upperLid: new THREE.SphereGeometry(0.0141, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2),
  lowerLid: new THREE.SphereGeometry(0.0138, 18, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
});

/** One person: smooth skin and clothes over a skeleton. Poses are set from outside, every frame. */
export class Person {
  constructor({ type, look }) {
    this.root = new THREE.Group();
    const skin = new THREE.Color(look.skin);
    this.mat = {
      skin: shaded(skin, { roughness: 0.58 }),
      lid: lit(skin.clone().multiplyScalar(0.86), { roughness: 0.6 }),
      hair: shaded(look.hair, { roughness: 0.62 }),
      brow: lit(look.hair, { roughness: 0.7 }),
      shirt: shaded(look.shirt, { roughness: 0.92 }),
      trousers: shaded(0x3a4152, { roughness: 0.96 }),
      shoes: shaded(0x3d271d, { roughness: 0.42 }),
      white: lit(0xe9e2d8, { roughness: 0.22 }),
      iris: lit(0x3d2415, { roughness: 0.25 }),
      dark: lit(0x120a08, { roughness: 0.15 }),
      red: lit(COLOR.red), cream: lit(COLOR.cream), straw: lit(0xd9bd84), teal: lit(0x2c6e73),
    };
    this.kind = `${type.accessory}:${look.hairStyle}`;
    this.#build(bodyShapes(), smallShapes(), type.accessory, look.hairStyle);
    /** Everything that is drawn with full detail. */
    this.parts = [];
    this.root.traverse((object) => { if (object.isMesh) this.parts.push(object); });
    // The skeleton still stands as it was sculpted, which the simple version needs.
    this.isSimple = false;
  }

  #add(parent, geometry, material, x = 0, y = 0, z = 0, castShadow = false) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = castShadow;
    parent.add(mesh);
    return mesh;
  }

  #build(shape, tiny, accessory, hairStyle) {
    const { mat } = this;
    const add = this.#add.bind(this);

    // The skeleton, in the position in which the body was sculpted.
    const bones = {};
    for (const [name, parent, position] of JOINTS) {
      const bone = (bones[name] = new THREE.Bone());
      const parentAt = parent ? JOINTS.find(([other]) => other === parent)[2] : new THREE.Vector3();
      bone.position.copy(position).sub(parentAt);
      if (parent) bones[parent].add(bone);
      else this.root.add(bone);
    }
    // The arms were sculpted spread out. Turning each shoulder by that angle means that
    // from here on an arm hangs straight down when its rotation is zero.
    SIDES.forEach((side, i) => {
      bones[`shoulder${i}`].rotation.z = side * SPREAD;
      for (const name of [`elbow${i}`, `hand${i}`]) bones[name].position.set(0, -bones[name].position.length(), 0);
    });
    this.root.updateMatrixWorld(true);
    const skeleton = new THREE.Skeleton(Object.values(bones));
    this.skeleton = skeleton;
    this.sculpted = new Map(Object.values(bones).map((bone) => [bone, { rotation: bone.rotation.clone(), position: bone.position.clone() }]));
    this.bones = bones;
    for (const part of ['shirt', 'trousers', 'shoes', 'skin', 'collar']) {
      const mesh = new THREE.SkinnedMesh(shape[part], mat[part === 'collar' ? 'shirt' : part]);
      mesh.bind(skeleton, new THREE.Matrix4());
      mesh.castShadow = part !== 'collar';
      mesh.receiveShadow = true;
      mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.85, 0), 1.2);
      this.root.add(mesh);
    }
    this.body = bones.body;
    this.spine = bones.spine;
    this.head = bones.head;
    this.legs = SIDES.map((_, i) => ({ hip: bones[`hip${i}`], knee: bones[`knee${i}`], ankle: bones[`ankle${i}`] }));
    this.arms = SIDES.map((_, i) => ({ shoulder: bones[`shoulder${i}`], elbow: bones[`elbow${i}`], hand: bones[`hand${i}`] }));

    const face = (this.face = new THREE.Group());
    face.scale.setScalar(HEAD_SCALE);
    this.head.add(face);
    this.faceMesh = add(face, shape.head, mat.skin, 0, 0, 0, true);
    this.faceMesh.receiveShadow = true;
    this.lids = SIDES.map((side) => {
      const eye = new THREE.Group();
      eye.position.set(side * 0.0325, 0.004, shape.eyeZ - 0.0082);
      face.add(eye);
      add(eye, tiny.eye, mat.white);
      add(eye, tiny.iris, mat.iris, 0, 0, 0.0124);
      add(eye, tiny.pupil, mat.dark, 0, 0, 0.0127);
      add(eye, tiny.lowerLid, mat.lid).rotation.x = 0.5;
      return add(eye, tiny.upperLid, mat.lid);
    });
    this.brows = SIDES.map((side) => {
      const brow = add(face, shape.brow, mat.brow, side * 0.034, 0.0285, shape.browZ);
      brow.scale.x = side;
      brow.rotation.y = side * 0.3;
      return brow;
    });
    this.openMouth = add(face, new THREE.SphereGeometry(0.011, 14, 10), mat.dark, 0, -0.069, 0.0815);
    this.openMouth.scale.set(1.1, 0.9, 0.7);
    add(face, shape[`hair${hairStyle[0].toUpperCase()}${hairStyle.slice(1)}`], mat.hair, 0, 0, 0, true);
    this.#dress(accessory);
  }

  #dress(accessory) {
    const { red, cream, straw, teal } = this.mat;
    const { face } = this;
    const add = this.#add.bind(this);
    // Clothes accessories hang on the spine, whose origin is at waist height.
    if (accessory === 'sunhat') {
      const hat = new THREE.Group();
      hat.position.set(0, 0.062, -0.014);
      hat.rotation.x = -0.09;
      face.add(hat);
      add(hat, turned([[0.09, 0], [0.093, -0.002], [0.13, -0.006], [0.165, -0.016], [0.166, -0.013], [0.13, -0.002], [0.098, 0.004]], 44), straw, 0, 0, 0, true).scale.z = 1.08;
      add(hat, turned([[0.098, 0], [0.094, 0.035], [0.083, 0.07], [0.06, 0.082], [0, 0.079]]), straw, 0, 0, 0, true).scale.z = 1.12;
      add(hat, turned([[0.0985, 0.003], [0.0975, 0.022]]), red).scale.z = 1.12;
    } else if (accessory === 'topi') {
      // Everyday Nepali cap with a simple woven pattern.
      const cap = new THREE.Group();
      cap.position.set(0, 0.058, -0.016);
      cap.rotation.set(-0.12, 0, 0.05);
      cap.scale.z = 1.14;
      face.add(cap);
      add(cap, turned([[0.0925, 0], [0.092, 0.035], [0.086, 0.07], [0.074, 0.083], [0.04, 0.081], [0, 0.077]]), cream, 0, 0, 0, true);
      const patches = [0, 1].map((odd) => {
        const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.0135, 0.0135, 0.0022), odd ? red : teal, 11);
        const place = new THREE.Object3D();
        for (let i = 0; i < 11; i++) {
          const angle = ((i * 2 + odd) / 22) * Math.PI * 2;
          place.position.set(Math.sin(angle) * 0.0922, 0.026, Math.cos(angle) * 0.0922);
          place.rotation.set(0, angle, Math.PI / 4);
          place.updateMatrix();
          mesh.setMatrixAt(i, place.matrix);
        }
        return mesh;
      });
      cap.add(...patches);
    } else if (accessory === 'beanie') {
      add(face, turned([[0.0935, 0.05], [0.0945, 0.08], [0.082, 0.118], [0.045, 0.14], [0, 0.144]]), teal, 0, 0, -0.018, true).scale.z = 1.15;
      add(face, turned([[0.093, 0.04], [0.099, 0.043], [0.1, 0.055], [0.098, 0.068], [0.092, 0.07]]), teal, 0, 0, -0.018).scale.z = 1.14;
    } else if (accessory === 'backpack') {
      add(this.spine, new THREE.CapsuleGeometry(0.135, 0.17, 8, 20), red, 0, 0.27, -0.17, true).scale.z = 0.6;
      for (const side of SIDES) {
        const strap = new THREE.CatmullRomCurve3([[0.1, 0.5, -0.06], [0.098, 0.515, 0.0], [0.102, 0.46, 0.082], [0.108, 0.36, 0.112], [0.12, 0.24, 0.1], [0.14, 0.17, 0.02]].map(([x, y, z]) => new THREE.Vector3(x * side, y, z)));
        add(this.spine, new THREE.TubeGeometry(strap, 26, 0.0125, 8), red);
      }
    } else if (accessory === 'tie') {
      const cloth = new THREE.Shape([[-0.012, 0], [0.012, 0], [0.026, -0.25], [0, -0.285], [-0.026, -0.25]].map(([x, y]) => new THREE.Vector2(x, y)));
      add(this.spine, new THREE.ExtrudeGeometry(cloth, { depth: 0.004, bevelSize: 0.002, bevelThickness: 0.002, bevelSegments: 2 }), red, 0, 0.485, 0.09).rotation.x = -0.12;
      add(this.spine, new THREE.SphereGeometry(0.0165, 12, 10), red, 0, 0.492, 0.088).scale.set(1, 0.95, 0.7);
    }
  }

  /** Switches between the detailed person and a single simple mesh. Both follow the same skeleton. */
  setSimple(simple) {
    if (simple === this.isSimple) return;
    this.isSimple = simple;
    if (simple && !this.plain) {
      // Made in the sculpted position, so any pose is put aside for a moment.
      const poses = Object.values(this.bones).map((bone) => [bone, bone.rotation.clone(), bone.position.clone()]);
      const place = [this.root.position.clone(), this.root.rotation.clone()];
      for (const [bone] of poses) {
        bone.rotation.copy(this.sculpted.get(bone).rotation);
        bone.position.copy(this.sculpted.get(bone).position);
      }
      this.root.position.set(0, 0, 0);
      this.root.rotation.set(0, 0, 0);
      this.root.updateMatrixWorld(true);
      this.plain = wearSimpleBody(this, this.kind);
      this.plain.mesh.bind(this.skeleton, new THREE.Matrix4());
      for (const [bone, rotation, position] of poses) {
        bone.rotation.copy(rotation);
        bone.position.copy(position);
      }
      this.root.position.copy(place[0]);
      this.root.rotation.copy(place[1]);
      this.root.add(this.plain.mesh);
    }
    if (this.plain) this.plain.mesh.visible = simple;
    this.parts.forEach((part) => { part.visible = !simple; });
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
    this.lids.forEach((lid) => { lid.rotation.x = blink ? 1.15 : mood === 'unhappy' ? 0.12 : -0.12; });
    this.brows.forEach((brow, i) => {
      const side = i ? 1 : -1;
      brow.rotation.z = mood === 'unhappy' ? side * 0.32 : -side * 0.04;
      brow.position.y = mood === 'happy' ? 0.031 : mood === 'unhappy' ? 0.0255 : 0.0285;
    });
    this.openMouth.visible = bite > 0.55 && !this.isSimple;
    const [smile, frown] = { happy: [1, 0], okay: [0.15, 0], unhappy: [0, 1] }[mood];
    this.faceMesh.morphTargetInfluences[0] = smile;
    this.faceMesh.morphTargetInfluences[1] = frown;
    this.face.scale.y = HEAD_SCALE * (chewing ? 1 + Math.sin(time * 13) * 0.006 : 1);
  }

  dispose() {
    this.root.removeFromParent();
    this.served?.dispose();
    this.plain?.mesh.removeFromParent();
    this.plain?.giveBack();
    this.skeleton.dispose();
    Object.values(this.mat).forEach((material) => material.dispose());
    const reused = new Set([...Object.values(bodyShapes()), ...Object.values(smallShapes())]);
    const plate = this.served?.plate;
    const clean = (object) => {
      if (object === plate) return; // The plate shares its shapes with the stall.
      if (object.geometry && !reused.has(object.geometry)) object.geometry.dispose();
      if (object.isInstancedMesh) object.dispose();
      object.children.forEach(clean);
    };
    clean(this.root);
  }
}
