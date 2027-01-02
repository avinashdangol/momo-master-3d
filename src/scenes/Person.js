import * as THREE from 'three';
import { restWhileHidden } from './people/rest.js';
import { COLOR } from './palette.js';
import { dress, glasses, shawl } from './people/accessories.js';
import { bodyShapes } from './people/bodyShapes.js';
import { wearCostume } from './people/costume.js';
import { fit, isShared } from './people/fit.js';
import { ANKLE_Y, FINGERS, HIP, HIP_Y, JOINTS, KNEE_Y, SIDES, SPINE_Y, SPREAD } from './people/joints.js';
import { GRIPS, MOODS } from './people/moods.js';
import { PROPS, createGlass, createProp } from './people/props.js';
import { pointHand, reachFor } from './people/reach.js';
import { wearSimpleBody } from './people/simpleBody.js';

const SEAT_HIP = 0.56;
/** Larger than life, as in an animated film, so feelings stay readable from across the counter. */
const HEAD_SCALE = 1.31;
const { lerp, damp, clamp, smoothstep } = THREE.MathUtils;
const EARRING = new THREE.SphereGeometry(0.0062, 12, 10);
const v = (x, y, z) => new THREE.Vector3(x, y, z);

const lit = (color, options) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...options });
/** The slight glow stands in for light bouncing off the counter, which would be costly to calculate. */
const shaded = (color, options) => {
  const material = lit(color, { vertexColors: true, emissive: color, emissiveIntensity: 0.2, ...options });
  material.onBeforeCompile = keepShade;
  return material;
};
/** Painted shadows, such as the inside of a mouth, should not glow. */
function keepShade(shader) {
  shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vColor.rgb;');
}

const THIGH = HIP_Y - KNEE_Y, SHIN = KNEE_Y - ANKLE_Y;
/** Where hands go, measured from the waist. */
const ELBOW_OUT = v(0.75, -0.65, -0.1), ELBOW_DOWN = v(0.4, -1, 0.05);
const target = new THREE.Vector3(), direction = new THREE.Vector3(), pole = new THREE.Vector3();

/** One person: smooth skin and clothes over a skeleton. Poses are set from outside, every frame. */
export class Person {
  constructor({ type, look }) {
    this.root = new THREE.Group();
    restWhileHidden(this.root);
    const skin = new THREE.Color(look.skin), top = new THREE.Color(look.shirt);
    this.mat = {
      // The same skin three times: body, face and eyelids are drawn by different programs. One material
      // for all would make the graphics library look up its program again for every part, in every frame.
      skin: shaded(skin, { roughness: 0.52 }), face: shaded(skin, { roughness: 0.52 }), lid: shaded(skin, { roughness: 0.52 }),
      hair: shaded(look.hair, { roughness: 0.5 }),
      brow: lit(new THREE.Color(look.hair).multiplyScalar(0.85), { roughness: 0.7, vertexColors: true }),
      shirt: shaded(top, { roughness: 0.92 }),
      trim: shaded(look.trim ?? top.clone().lerp(new THREE.Color(0xfff3dc), 0.22), { roughness: 0.9 }),
      trousers: shaded(look.trousers ?? 0x3a4152, { roughness: 0.96 }),
      shoes: shaded(0x3d271d, { roughness: 0.42 }),
      eye: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.16 }),
      teeth: lit(0xfffaf0, { vertexColors: true, roughness: 0.3, side: THREE.DoubleSide }),
      frame: lit(0x2a1d18, { roughness: 0.35 }),
      shawl: lit(look.trim ?? 0xd9b98a, { roughness: 0.95 }),
      gold: lit(0xe0ad3c, { roughness: 0.25, metalness: 0.6 }),
      red: lit(COLOR.red), cream: lit(COLOR.cream), straw: lit(0xd9bd84), teal: lit(0x2c6e73),
    };
    const { hairStyle, top: garment = 'shirt', build = 'average' } = look;
    this.look = look;
    // A traditional dress is complete by itself.
    const accessory = look.costume ? null : type.accessory;
    this.kind = [accessory, hairStyle, garment, build, look.moustache, look.glasses, look.shawl, look.costume?.id, look.costume && look.lashes].join(':');
    this.#build(bodyShapes(), garment, build);
    dress(this, accessory, build, this.#add.bind(this));
    if (look.costume) wearCostume(this, look.costume, garment, build, this.#add.bind(this));
    /** Everything that is drawn with full detail. */
    this.parts = [];
    this.root.traverse((object) => { if (object.isMesh) this.parts.push(object); });
    // The skeleton still stands as it was sculpted, which the simple version needs.
    this.isSimple = false;
    this.root.scale.setScalar(this.height);
    this.feeling = { ...MOODS.okay };
    this.props = {};
    this.clock = 0;
    this.grip = [0, 0].map(() => GRIPS.relaxed.map((joints) => [...joints]));
  }

  /** The height of an average grown-up is 1. */
  get height() { return this.look.height ?? 1; }

  #add(parent, geometry, material, x = 0, y = 0, z = 0, castShadow = false) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = castShadow;
    parent.add(mesh);
    const name = bodyShapes().names.get(geometry);
    if (name) mesh.userData.simple = bodyShapes()[`simple_${name}`];
    return mesh;
  }

  #build(shape, garment, build) {
    const { mat, look } = this;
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
      FINGERS.forEach(([base, middle], f) => {
        bones[`finger${f}a${i}`].position.set(base.x * side, base.y, base.z);
        bones[`finger${f}b${i}`].position.set((middle.x - base.x) * side, middle.y - base.y, middle.z - base.z);
      });
    });
    this.root.updateMatrixWorld(true);
    const skeleton = new THREE.Skeleton(Object.values(bones));
    this.skeleton = skeleton;
    this.sculpted = new Map(Object.values(bones).map((bone) => [bone, { rotation: bone.rotation.clone(), position: bone.position.clone() }]));
    this.bones = bones;
    const clothes = [[`top_${garment}`, 'shirt'], ['shoes', 'shoes'], ['skin', 'skin']], { legs = 'trousers', crossed } = look.costume ?? {};
    // Under a long skirt there is nothing to see, and under a short wrap there are bare legs.
    if (legs !== 'none') clothes.push(['trousers', legs === 'bare' ? 'skin' : 'trousers']);
    if (shape[`trim_${garment}`] && !crossed) clothes.push([`trim_${garment}`, garment === 'hoodie' ? 'shirt' : 'trim']);
    if (garment === 'tee') clothes.push(['arms', 'skin']);
    for (const [part, material] of clothes) {
      const shapeOf = (name) => (['skin', 'shoes'].includes(part) ? shape[name] : fit(name, build));
      const mesh = new THREE.SkinnedMesh(shapeOf(part), mat[material]);
      mesh.userData.simple = shapeOf(`simple_${part}`);
      mesh.bind(skeleton, new THREE.Matrix4());
      mesh.castShadow = !part.startsWith('trim');
      mesh.receiveShadow = true;
      mesh.boundingSphere = new THREE.Sphere(v(0, 0.85, 0), 1.2);
      this.root.add(mesh);
    }
    this.body = bones.body;
    this.spine = bones.spine;
    this.head = bones.head;
    this.legs = SIDES.map((_, i) => ({ hip: bones[`hip${i}`], knee: bones[`knee${i}`], ankle: bones[`ankle${i}`] }));
    this.arms = SIDES.map((_, i) => ({
      shoulder: bones[`shoulder${i}`], elbow: bones[`elbow${i}`], hand: bones[`hand${i}`],
      fingers: FINGERS.map((_, f) => [bones[`finger${f}a${i}`], bones[`finger${f}b${i}`]]),
    }));

    const face = (this.face = new THREE.Group());
    this.faceWidth = { slim: 0.96, stout: 1.07, curvy: 0.97 }[build] ?? 1;
    face.scale.set(HEAD_SCALE * this.faceWidth, HEAD_SCALE, HEAD_SCALE);
    face.position.y = 0.01;
    this.head.add(face);
    this.faceMesh = add(face, shape.head, mat.face, 0, 0, 0, true);
    this.faceMesh.receiveShadow = true;
    this.teeth = add(face, shape.teeth, mat.teeth);
    this.eyes = SIDES.map((side) => {
      const place = new THREE.Group();
      place.position.set(side * shape.eyeX, shape.eyeY, shape.eyeZ);
      face.add(place);
      const ball = add(place, shape.eye, mat.eye), upper = add(place, shape.upperLid, mat.lid);
      const lower = add(place, shape.lowerLid, mat.lid);
      upper.rotation.x = MOODS.okay.upper;
      lower.rotation.x = MOODS.okay.lower;
      if (look.lashes) add(upper, shape.lashes, mat.brow).scale.x = side;
      return { ball, upper, lower };
    });
    this.brows = SIDES.map((side) => {
      const brow = add(face, shape.brow, mat.brow, side * 0.038, 0.045, shape.browZ);
      brow.scale.set(side, look.lashes ? 0.72 : 1, 1);
      brow.rotation.y = side * 0.3;
      return brow;
    });
    if (look.moustache) add(face, shape.moustache, mat.hair);
    if (look.glasses) glasses(face, add, mat.frame);
    if (look.shawl) shawl(this.spine, add, mat.shawl, build);
    if (look.earrings) SIDES.forEach((side) => add(face, EARRING, mat.gold, side * 0.089, -0.036, 0.004));
    add(face, shape[`hair_${look.hairStyle}`], mat.hair, 0, 0, 0, true);
  }

  /** Switches between the detailed person and a single simple mesh. Both follow the same skeleton. */
  setSimple(simple, material) {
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
      this.root.scale.setScalar(1);
      this.root.position.set(0, 0, 0);
      this.root.rotation.set(0, 0, 0);
      this.root.updateMatrixWorld(true);
      this.plain = wearSimpleBody(this, material);
      this.plain.mesh.bind(this.skeleton, new THREE.Matrix4());
      for (const [bone, rotation, position] of poses) {
        bone.rotation.copy(rotation);
        bone.position.copy(position);
      }
      this.root.position.copy(place[0]);
      this.root.rotation.copy(place[1]);
      this.root.scale.setScalar(this.height);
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

  /** Puts something in a hand, or takes it away. Each thing is made when it is first needed. */
  #hold(name, shown) {
    if (!shown && !this.props[name]) return null;
    const prop = (this.props[name] ??= createProp(name, this.arms));
    prop.visible = shown;
    return prop;
  }

  /** A glass of water on the table, while it is not in the hand. */
  showGlass(shown) {
    if (!shown && !this.waterGlass) return;
    this.waterGlass ??= createGlass(this.root);
    this.waterGlass.visible = shown;
    this.waterGlass.position.set(0.27, 0.79, 0.44).divideScalar(this.height);
  }

  /**
   * Everything is a strength from 0 to 1, unless it says otherwise.
   * walk, sit, carry (a plate), bite, wave, talk, phone, drink, hot (too hot to eat), pay.
   * look: [left or right, up or down] in radians. mood: a name from moods.js.
   */
  pose({ time, walk = 0, stride = 0, sit = 0, carry = 0, bite = 0, wave = 0, talk = 0, phone = 0, drink = 0, hot = 0, pay = 0, look = null, mood = 'okay', chewing = false, restless = false, ride = null }) {
    const delta = clamp(time - this.clock, 0, 0.1);
    this.clock = time;
    const stand = (1 - walk) * (1 - sit);
    const breathe = Math.sin(time * 1.9) * 0.008, sway = Math.sin(time * 0.55) * stand;
    const elder = this.look.age === 'elder' ? 1 : 0;

    // Weight moves from leg to leg, and the hips and shoulders turn against each other.
    this.body.position.set(sway * 0.014 + Math.sin(stride) * 0.014 * walk, lerp(HIP + (Math.abs(Math.cos(stride)) * 0.022 - 0.012) * walk, SEAT_HIP / this.height, sit), 0);
    this.body.rotation.set(0, Math.sin(stride) * -0.1 * walk, Math.sin(stride) * 0.035 * walk - sway * 0.012);
    this.spine.rotation.set(sit * 0.1 + bite * 0.1 + breathe + elder * 0.1 + walk * 0.035 + phone * 0.05, Math.sin(stride) * 0.19 * walk, sway * 0.02 - Math.sin(stride) * 0.03 * walk);

    this.legs.forEach(({ hip, knee, ankle }, i) => {
      const side = i ? 1 : -1, phase = stride + i * Math.PI;
      const swing = Math.sin(phase) * 0.5 * walk;
      const bend = (Math.max(0, Math.cos(phase)) ** 1.3 * 0.95 + 0.06) * walk + Math.max(0, sway * side) * 0.14;
      hip.rotation.set(lerp(-swing - Math.max(0, sway * side) * 0.07, -Math.PI / 2 + 0.06, sit), 0, side * (stand * 0.035 + sit * 0.09) - sway * 0.014);
      knee.rotation.x = lerp(bend, Math.PI / 2 - 0.05 + (i ? 0.12 : -0.08), sit);
      ankle.rotation.x = lerp(swing * 0.45 - bend * 0.35 + Math.max(0, Math.sin(phase)) * 0.22 * walk, i ? -0.12 : 0.08, sit);
    });

    if (ride) this.#sitOn(ride);
    this.#moveArms({ time, walk, stride, sit, carry, bite, wave, talk, phone, drink, hot, pay, delta, ride });

    if (this.served) {
      this.served.plate.position.set(0, lerp(1.1, 0.75, sit) / this.height, lerp(0.36, 0.5, sit) / this.height);
    }
    this.#moveHead({ time, sit, bite, talk, phone, drink, hot, look, mood, chewing, restless, delta, elder });
    // The eyes stay on the road, however far the back leans forward.
    if (ride) this.head.rotation.x -= ride.lean * 0.85;
  }

  /** On a bicycle or a scooter. `hip` and `feet` are [forward, up] in metres from where the vehicle stands. */
  #sitOn({ hip: [forward, up], feet, lean }) {
    const size = this.height;
    this.body.position.set(0, up / size, forward / size);
    this.body.rotation.set(0, 0, 0);
    this.spine.rotation.set(lean, 0, 0);
    this.legs.forEach(({ hip, knee, ankle }, i) => {
      const ahead = (feet[i][0] - forward) / size, down = (up - feet[i][1]) / size - (HIP - HIP_Y);
      const far = clamp(Math.hypot(ahead, down), 0.2, (THIGH + SHIN) * 0.999);
      const bend = Math.PI - Math.acos(clamp((THIGH ** 2 + SHIN ** 2 - far ** 2) / (2 * THIGH * SHIN), -1, 1));
      const thigh = Math.atan2(ahead, down) + Math.acos(clamp((THIGH ** 2 + far ** 2 - SHIN ** 2) / (2 * THIGH * far), -1, 1));
      hip.rotation.set(-thigh, 0, (i ? 1 : -1) * 0.1);
      knee.rotation.x = bend;
      ankle.rotation.x = thigh - bend;
    });
  }

  #moveArms({ time, walk, stride, sit, carry, bite, wave, talk, phone, drink, hot, pay, delta, ride }) {
    this.arms.forEach((arm, i) => {
      const side = i ? 1 : -1, { shoulder, elbow, hand, fingers } = arm;
      const swing = Math.sin(stride + i * Math.PI) * 0.46 * walk;
      shoulder.rotation.set(swing + 0.03, 0, side * (0.1 + Math.abs(swing) * 0.06));
      elbow.rotation.set(-0.2 - Math.max(0, -swing) * 0.9 - walk * 0.12, 0, 0);
      hand.rotation.set(0, 0, 0);
      let grip = 'relaxed';
      const go = (x, y, z, amount, elbows = ELBOW_OUT) => {
        pole.set(elbows.x * side, elbows.y, elbows.z);
        reachFor(arm, target.set(x * side, y, z), pole, amount);
      };
      const point = (along, thumb, amount) => pointHand(arm, direction.set(along[0] * side, along[1], along[2]), pole.set(thumb[0] * side, thumb[1], thumb[2]), amount);
      if (ride) {
        // From the vehicle to the waist, which leans forward.
        const size = this.height, y = (ride.hands[1] - ride.hip[1]) / size - (SPINE_Y - HIP), z = (ride.hands[2] - ride.hip[0]) / size;
        const cos = Math.cos(ride.lean), sin = Math.sin(ride.lean);
        go(ride.hands[0] / size, y * cos + z * sin, z * cos - y * sin, 1, ELBOW_OUT);
        point([-0.12, -0.35, 1], [-1, 0.1, 0], 1);
        grip = 'hold';
      }
      const rest = sit * (1 - carry);
      // Resting on the table, one hand on each side of the plate.
      go(0.2, 0.2, 0.33, rest);
      point([-0.45, -0.12, 0.9], [-1, 0.1, -0.4], rest);
      if (rest > 0.5) grip = 'flat';
      if (carry > 0) {
        go(0.185, lerp(0.16, 0.17, sit), lerp(0.28, 0.36, sit), carry);
        point([-0.3, -0.05, 1], [-0.5, 0.9, 0.1], carry);
        if (carry > 0.4) grip = 'hold';
      }
      if (talk > 0 && !carry) {
        // Hands help to tell the story, one more than the other.
        const beat = Math.sin(time * 4.2 + i * 1.9), strength = talk * (i ? 1 : 0.55);
        go(0.21 + beat * 0.035, 0.29 + beat * 0.05, 0.25, strength);
        point([-0.3, 0.55 + beat * 0.35, 0.75], [0.15, 0.9, -0.3], strength);
        if (strength > 0.4) grip = beat > 0 ? 'open' : 'relaxed';
      }
      if (i) {
        if (bite > 0) {
          go(0.115, 0.525, 0.235, bite, ELBOW_DOWN);
          point([-0.72, 0.62, -0.42], [-0.45, 0.35, 0.8], bite);
          grip = 'pinch';
        }
        if (drink > 0) {
          go(0.1, 0.59, 0.232, drink, ELBOW_DOWN);
          point([-1, 0.12, -0.05], [0, 0.88, -0.47], drink);
          grip = 'hold';
        }
        if (phone > 0) {
          go(0.07, 0.36, 0.27, phone, ELBOW_DOWN);
          point([-0.15, 0.94, 0.35], [1, 0.1, 0], phone);
          if (phone > 0.3) grip = 'flat';
        }
        if (pay > 0) {
          go(0.1, 0.26, 0.42, pay);
          point([-0.1, 0.1, 1], [-0.3, 1, 0], pay);
          grip = 'pinch';
        }
        if (wave > 0) {
          const beat = Math.sin(time * 9) * 0.35;
          go(0.34, 0.56, 0.14, wave, ELBOW_DOWN);
          point([beat, 1, 0.1], [-1, beat, 0], wave);
          if (wave > 0.3) grip = 'open';
        }
      } else if (hot > 0) {
        // Fans the mouth after a momo straight from the steamer.
        const beat = Math.sin(time * 19) * 0.4;
        go(0.17, 0.53, 0.27, hot, ELBOW_DOWN);
        point([-0.85, 0.42, 0.1 + beat], [0.35, 0.9, 0], hot);
        grip = 'open';
      } else if (phone > 0) {
        go(0.075, 0.37 + Math.abs(Math.sin(time * 1.7)) * 0.012, 0.25, phone, ELBOW_DOWN);
        point([-0.55, 0.6, 0.45], [-0.3, 0.5, -0.8], phone);
        if (phone > 0.3) grip = 'pinch';
      }

      fingers.forEach((joints, f) => joints.forEach((joint, j) => {
        const now = (this.grip[i][f][j] = damp(this.grip[i][f][j], GRIPS[grip][f][j] + Math.sin(time * 1.1 + f + i * 2) * 0.03, 14, delta));
        joint.rotation.set(0, 0, -side * now);
      }));
    });
    this.#hold('momo', bite > 0.15);
    this.#hold('glass', drink > 0.05);
    this.#hold('phone', phone > 0.25);
    this.#hold('note', pay > 0.25);
  }

  #moveHead({ time, sit, bite, talk, phone, drink, hot, look, mood, chewing, restless, delta, elder }) {
    const [yaw, pitch] = look ?? (restless ? [Math.sin(time * 1.6) * 0.5, 0.02] : [Math.sin(time * 0.7) * 0.1, 0]);
    this.turned ??= [0, 0];
    this.turned = [damp(this.turned[0], yaw, 6, delta), damp(this.turned[1], pitch, 6, delta)];
    const eating = sit * (chewing ? 1 - bite : 0);
    this.head.rotation.set(
      this.turned[1] + eating * 0.14 + phone * 0.34 - drink * 0.28 - hot * 0.12 - elder * 0.06 + Math.sin(time * 5.3) * 0.035 * talk,
      this.turned[0], Math.sin(time * 0.9) * 0.025 + Math.sin(time * 2.9) * 0.05 * talk,
    );

    const feeling = this.feeling, wanted = MOODS[mood];
    for (const key of Object.keys(wanted)) feeling[key] = damp(feeling[key], wanted[key], 7, delta);
    const cycle = time % 3.9, blink = cycle < 0.16 || (cycle > 1.6 && cycle < 1.74) ? 1 : 0;
    const squeeze = Math.max(hot * 0.3, bite > 0.8 ? 0.35 : 0);
    this.eyes.forEach(({ ball, upper, lower }, i) => {
      const side = i ? 1 : -1;
      upper.rotation.set(blink ? 0.34 : lerp(feeling.upper + phone * 0.3, 0.2, squeeze), 0, -side * feeling.slant);
      lower.rotation.set(blink ? 0.3 : lerp(feeling.lower, 0.22, squeeze), 0, 0);
      // Eyes lead, and the head follows.
      ball.rotation.set(clamp((pitch - this.turned[1]) * 0.8 + phone * 0.3 + eating * 0.22, -0.3, 0.35), clamp((yaw - this.turned[0]) * 0.9, -0.45, 0.45), 0);
    });
    this.brows.forEach((brow, i) => {
      const side = i ? 1 : -1;
      brow.rotation.z = side * (feeling.tilt - hot * 0.35);
      brow.position.y = 0.045 + feeling.lift + hot * 0.005 + Math.max(0, Math.sin(time * 2.9)) * 0.003 * talk;
    });
    const words = talk * clamp(Math.abs(Math.sin(time * 8.3)) * 0.75 + Math.sin(time * 13.7) * 0.25, 0.05, 0.9);
    const chew = chewing && bite < 0.3 ? 0.06 + Math.sin(time * 9) * 0.06 : 0;
    const open = Math.max(words, chew, smoothstep(bite, 0.55, 0.95) * 0.9, hot * (0.55 + Math.sin(time * 15) * 0.15), drink * 0.2, smoothstep(feeling.smile, 0.5, 0.95) * 0.34);
    const mix = this.faceMesh.morphTargetInfluences;
    mix[0] = feeling.smile * (1 - hot);
    mix[1] = Math.max(feeling.frown, hot * 0.4);
    mix[2] = open;
    mix[3] = drink * 0.8;
    this.teeth.position.y = open * 0.0035;
    this.face.scale.set(HEAD_SCALE * this.faceWidth * (chewing ? 1 + Math.sin(time * 9) * 0.008 : 1), HEAD_SCALE, HEAD_SCALE);
  }

  dispose() {
    this.root.removeFromParent();
    this.served?.dispose();
    this.plain?.mesh.removeFromParent();
    this.plain?.giveBack();
    this.skeleton.dispose();
    Object.values(this.mat).forEach((material) => material.dispose());
    const reused = new Set([...bodyShapes().names.keys(), ...Object.values(PROPS), EARRING]);
    const plate = this.served?.plate;
    const clean = (object) => {
      if (object === plate) return; // The plate shares its shapes with the stall.
      if (object.geometry && !reused.has(object.geometry) && !isShared(object.geometry)) object.geometry.dispose();
      if (object.isInstancedMesh) object.dispose();
      object.children.forEach(clean);
    };
    clean(this.root);
  }
}
