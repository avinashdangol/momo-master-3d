import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const GLASS = 0x2a3a44, RUBBER = 0x1b1a1c, METAL = 0xa9adb0, DARK = 0x2b2c30, SKIN = 0xa9714b;
const LIGHT = 0xffe9b0, TAIL = 0xa81c12;
const v = (x, y, z = 0) => new THREE.Vector3(x, y, z);

/** Collects coloured shapes and joins them into one mesh, so every vehicle costs one draw call. All face +x. */
export class Builder {
  parts = [];

  add(geometry, color, x = 0, y = 0, z = 0) {
    const part = geometry.index ? geometry.toNonIndexed() : geometry;
    part.deleteAttribute('uv');
    part.translate(x, y, z);
    const { r, g, b } = new THREE.Color(color);
    const colors = new Float32Array(part.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) colors.set([r, g, b], i);
    part.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.parts.push(part);
    return this;
  }

  box(width, height, depth, color, x, y, z = 0) {
    return this.add(new THREE.BoxGeometry(width, height, depth), color, x, y, z);
  }

  /** A side view with rounded edges, as wide as the vehicle. */
  profile(points, width, color, bevel = 0.05) {
    const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
    const depth = width - bevel * 2;
    const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, bevelOffset: -bevel });
    return this.add(geometry, color, 0, 0, -depth / 2);
  }

  /** The same flat panel on both sides, such as a window. */
  sides(points, z, color) {
    const flat = new THREE.ShapeGeometry(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y))));
    return this.add(flat.clone(), color, 0, 0, z).add(flat.rotateY(Math.PI).scale(-1, 1, 1), color, 0, 0, -z).#flipLast();
  }

  /** Mirroring turned the last panel inside out. */
  #flipLast() {
    const { position, normal } = this.parts.at(-1).attributes;
    for (let i = 0; i < position.count; i += 3) {
      const a = v().fromBufferAttribute(position, i + 1), b = v().fromBufferAttribute(position, i + 2);
      position.setXYZ(i + 1, b.x, b.y, b.z);
      position.setXYZ(i + 2, a.x, a.y, a.z);
    }
    for (let i = 0; i < normal.count; i++) normal.setXYZ(i, 0, 0, -1);
    return this;
  }

  /** A rounded bar between two points. */
  bar(from, to, radius, color, segments = 8) {
    const along = to.clone().sub(from);
    const geometry = new THREE.CapsuleGeometry(radius, along.length(), 3, segments);
    geometry.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(v(0, 1), along.normalize()));
    const middle = from.clone().add(to).multiplyScalar(0.5);
    return this.add(geometry, color, middle.x, middle.y, middle.z);
  }

  ball(radius, color, x, y, z = 0, scale = [1, 1, 1]) {
    return this.add(new THREE.SphereGeometry(radius, 16, 12).scale(...scale), color, x, y, z);
  }

  wheel(radius, width, x, z) {
    const disc = (r, w) => new THREE.CylinderGeometry(r, r, w, 20).rotateX(Math.PI / 2);
    return this.add(disc(radius, width), RUBBER, x, radius, z).add(disc(radius * 0.58, width + 0.02), METAL, x, radius, z);
  }

  /** A person sitting on a two-wheeler. Points are the hip, the hands and the feet, seen from the side. */
  rider({ hip, hands, feet, knee, lean = 0.12, shirt, helmet }) {
    // The owner's own vehicle stands there without anybody on it.
    if (shirt === undefined) return this;
    const neck = v(hip[0] + lean, hip[1] + 0.52);
    this.bar(v(hip[0], hip[1] + 0.06), v(neck.x, neck.y - 0.1), 0.145, shirt, 14);
    this.bar(neck.clone().setY(neck.y - 0.04), v(neck.x + 0.01, neck.y + 0.08), 0.052, SKIN);
    this.ball(0.105, SKIN, neck.x + 0.035, neck.y + 0.17, 0, [1, 1.15, 0.9]);
    if (helmet) {
      this.ball(0.142, helmet, neck.x + 0.01, neck.y + 0.215, 0, [1.05, 1, 0.95]);
      this.ball(0.112, GLASS, neck.x + 0.062, neck.y + 0.195, 0, [0.9, 0.55, 0.95]);
    } else this.ball(0.115, 0x1f1612, neck.x - 0.005, neck.y + 0.215, 0, [1, 0.9, 0.95]);
    for (const side of [-1, 1]) {
      const shoulder = v(neck.x, neck.y - 0.11, side * 0.18), hand = v(hands[0], hands[1], side * 0.24);
      const elbow = shoulder.clone().lerp(hand, 0.5).add(v(-0.04, -0.09, side * 0.05));
      this.bar(shoulder, elbow, 0.05, shirt).bar(elbow, hand, 0.042, shirt).ball(0.047, SKIN, hand.x, hand.y, hand.z);
      const [kx, ky] = knee[side > 0 ? 1 : 0] ?? knee[0], [fx, fy] = feet[side > 0 ? 1 : 0] ?? feet[0];
      this.bar(v(hip[0], hip[1], side * 0.09), v(kx, ky, side * 0.13), 0.075, 0x3a4152);
      this.bar(v(kx, ky, side * 0.13), v(fx, fy + 0.06, side * 0.12), 0.055, 0x3a4152);
      this.bar(v(fx - 0.03, fy, side * 0.12), v(fx + 0.12, fy, side * 0.12), 0.042, 0x3d271d);
    }
    return this;
  }

  build() {
    const geometry = mergeGeometries(this.parts);
    this.parts.forEach((part) => part.dispose());
    return geometry;
  }
}

function tyre(b, radius, x, tube = 0.045) {
  b.add(new THREE.TorusGeometry(radius - tube, tube, 8, 28), RUBBER, x, radius, 0);
}

const MODELS = {
  scooter(b, { paint, shirt, helmet }) {
    for (const x of [-0.62, 0.62]) {
      tyre(b, 0.24, x, 0.055);
      b.add(new THREE.CylinderGeometry(0.12, 0.12, 0.09, 16).rotateX(Math.PI / 2), METAL, x, 0.24, 0);
    }
    b.profile([[-0.86, 0.5], [-0.8, 0.72], [-0.1, 0.7], [-0.02, 0.5], [-0.05, 0.26], [-0.42, 0.28], [-0.6, 0.48]], 0.34, paint, 0.06);
    b.profile([[-0.1, 0.24], [-0.1, 0.32], [0.3, 0.32], [0.44, 0.7], [0.4, 0.98], [0.52, 0.98], [0.62, 0.6], [0.42, 0.24]], 0.36, paint, 0.05);
    b.profile([[-0.8, 0.7], [-0.76, 0.79], [-0.05, 0.77], [-0.04, 0.7]], 0.3, DARK, 0.03);
    b.bar(v(0.62, 0.26), v(0.45, 1), 0.035, METAL);
    b.bar(v(0.4, 1.02, -0.28), v(0.4, 1.02, 0.28), 0.022, DARK);
    b.ball(0.085, paint, 0.49, 1.0).ball(0.06, LIGHT, 0.55, 0.99).box(0.04, 0.07, 0.16, TAIL, -0.86, 0.62);
    b.ball(0.2, paint, 0.62, 0.34, 0, [1, 0.72, 0.45]);
    for (const side of [-1, 1]) b.bar(v(0.42, 1.02, side * 0.2), v(0.36, 1.18, side * 0.26), 0.01, DARK).ball(0.05, GLASS, 0.36, 1.2, side * 0.26, [0.4, 1, 1]);
    b.rider({ hip: [-0.32, 0.86], hands: [0.38, 1.05], knee: [[0.12, 0.84]], feet: [[0.14, 0.38]], shirt, helmet });
  },

  /** Smooth, with a flat floor and a strip of light instead of a round lamp. */
  electric(b, { paint }) {
    const trim = 0x1f8f7a;
    for (const x of [-0.6, 0.62]) {
      tyre(b, 0.22, x, 0.05);
      b.add(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 18).rotateX(Math.PI / 2), DARK, x, 0.22, 0);
      b.add(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 12).rotateX(Math.PI / 2), trim, x, 0.22, 0);
    }
    b.profile([[-0.84, 0.56], [-0.78, 0.7], [-0.08, 0.68], [-0.06, 0.3], [-0.3, 0.26], [-0.5, 0.46]], 0.3, paint, 0.06);
    b.profile([[-0.1, 0.22], [-0.1, 0.29], [0.32, 0.29], [0.44, 0.24]], 0.36, DARK, 0.02);
    b.profile([[0.28, 0.27], [0.42, 0.62], [0.38, 0.98], [0.47, 1], [0.58, 0.62], [0.46, 0.25]], 0.34, paint, 0.05);
    b.profile([[-0.8, 0.68], [-0.74, 0.77], [-0.06, 0.75], [-0.04, 0.68]], 0.27, 0x6b3a22, 0.03);
    b.bar(v(0.62, 0.24), v(0.45, 0.98), 0.032, DARK);
    b.bar(v(0.38, 1.03, -0.28), v(0.38, 1.03, 0.28), 0.021, DARK);
    b.box(0.03, 0.03, 0.26, LIGHT, 0.555, 0.8).box(0.03, 0.035, 0.24, TAIL, -0.855, 0.63);
    b.box(0.34, 0.03, 0.36, trim, -0.44, 0.5).box(0.06, 0.09, 0.13, GLASS, 0.4, 1.07);
    b.ball(0.18, paint, 0.62, 0.34, 0, [1, 0.5, 0.42]);
    for (const side of [-1, 1]) b.bar(v(0.4, 1.03, side * 0.19), v(0.36, 1.17, side * 0.25), 0.009, DARK).ball(0.046, GLASS, 0.36, 1.19, side * 0.25, [0.4, 1, 1]);
  },

  bicycle(b, { paint, shirt }) {
    for (const x of [-0.52, 0.52]) {
      tyre(b, 0.33, x, 0.022);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI;
        b.bar(v(x - Math.cos(a) * 0.29, 0.33 - Math.sin(a) * 0.29), v(x + Math.cos(a) * 0.29, 0.33 + Math.sin(a) * 0.29), 0.0035, METAL, 4);
      }
    }
    const crank = v(-0.08, 0.3), seat = v(-0.2, 0.86), front = v(0.4, 0.86);
    for (const [from, to] of [[crank, seat], [crank, front], [v(-0.18, 0.78), front], [v(-0.52, 0.33), crank], [v(-0.52, 0.33), v(-0.18, 0.76)], [v(0.52, 0.33), v(0.38, 0.98)]]) b.bar(from, to, 0.018, paint);
    b.bar(v(0.36, 1.0, -0.25), v(0.36, 1.0, 0.25), 0.014, METAL).ball(0.1, DARK, -0.22, 0.9, 0, [1.3, 0.4, 0.8]);
    b.box(0.34, 0.02, 0.16, METAL, -0.55, 0.72);
    b.rider({ hip: [-0.2, 0.97], hands: [0.34, 1.03], knee: [[0.17, 0.8], [0.12, 0.62]], feet: [[0.0, 0.46], [-0.1, 0.16]], lean: 0.24, shirt });
  },

  car(b, { paint }) {
    b.profile([[-1.62, 0.3], [-1.66, 0.7], [-1.58, 0.86], [0.75, 0.88], [1.5, 0.76], [1.64, 0.6], [1.62, 0.3]], 1.42, paint, 0.09);
    b.profile([[-1.56, 0.82], [-1.34, 1.38], [-1.2, 1.46], [0.12, 1.46], [0.3, 1.38], [0.84, 0.84]], 1.26, paint, 0.09);
    b.sides([[-1.36, 0.92], [-1.2, 1.32], [-0.52, 1.35], [-0.52, 0.92]], 0.634, GLASS);
    b.sides([[-0.44, 0.92], [-0.44, 1.35], [0.12, 1.34], [0.56, 0.92]], 0.634, GLASS);
    b.sides([[-0.49, 0.38], [-0.49, 0.86], [-0.47, 0.86], [-0.47, 0.38]], 0.713, DARK);
    b.sides([[-0.62, 0.74], [-0.62, 0.77], [-0.76, 0.77], [-0.76, 0.74]].reverse(), 0.714, DARK);
    // Windscreen and rear window.
    b.bar(v(0.36, 1.33, 0), v(0.76, 0.93, 0), 0.02, GLASS);
    b.add(new THREE.BoxGeometry(0.6, 0.02, 1.02).rotateZ(-0.79), GLASS, 0.575, 1.13, 0);
    b.box(0.08, 0.1, 1.38, DARK, 1.62, 0.36).box(0.08, 0.1, 1.38, DARK, -1.64, 0.36);
    for (const z of [-0.52, 0.52]) b.ball(0.095, LIGHT, 1.55, 0.64, z, [0.7, 0.8, 1.1]).box(0.05, 0.16, 0.14, TAIL, -1.65, 0.7, z);
    for (const x of [-1.02, 1.04]) for (const z of [-0.64, 0.64]) b.wheel(0.29, 0.2, x, z);
    for (const z of [-0.73, 0.73]) b.ball(0.07, paint, 0.62, 0.94, z, [0.7, 0.8, 1]);
  },

  /** A three-wheeled shared taxi, passengers on two benches in the back. */
  tempo(b, { paint, trim }) {
    b.profile([[-1.42, 0.36], [-1.42, 0.84], [0.5, 0.84], [0.72, 0.9], [1.3, 0.8], [1.4, 0.56], [1.28, 0.34]], 1.3, trim, 0.07);
    b.profile([[-1.44, 1.62], [-1.38, 1.74], [0.78, 1.74], [0.95, 1.62]], 1.34, paint, 0.05);
    b.box(1.86, 0.1, 1.31, paint, -0.46, 0.8);
    for (const x of [-1.36, -0.45, 0.42]) for (const z of [-0.6, 0.6]) b.bar(v(x, 0.82, z), v(x, 1.66, z), 0.03, paint);
    b.add(new THREE.BoxGeometry(0.03, 0.8, 1.1).rotateZ(0.32), GLASS, 0.96, 1.24, 0);
    b.box(0.05, 0.72, 1.2, DARK, 0.4, 1.24).box(1.7, 0.08, 0.3, DARK, -0.46, 0.92, 0.36).box(1.7, 0.08, 0.3, DARK, -0.46, 0.92, -0.36);
    const people = [[-1.05, 0x7a4f6e, 0.4], [-0.62, 0xcfc8b8, -0.38], [-0.12, 0xb98a3a, 0.4], [0.62, 0x44618c, 0]];
    for (const [x, shirt, z] of people) {
      b.bar(v(x, 1.0, z), v(x, 1.24, z), 0.15, shirt, 12);
      b.ball(0.1, SKIN, x + 0.02, 1.47, z, [0.95, 1.15, 0.9]).ball(0.107, 0x1f1612, x - 0.02, 1.51, z, [1, 0.95, 1]);
    }
    b.ball(0.1, LIGHT, 1.36, 0.66, 0, [0.6, 1, 1]).box(0.04, 0.12, 0.12, TAIL, -1.46, 0.6, 0.45).box(0.04, 0.12, 0.12, TAIL, -1.46, 0.6, -0.45);
    b.wheel(0.26, 0.14, 1.02, 0).wheel(0.26, 0.16, -0.95, 0.58).wheel(0.26, 0.16, -0.95, -0.58);
  },

  microbus(b, { paint, trim }) {
    b.profile([[-2.1, 0.34], [-2.14, 1.8], [-2.02, 1.98], [1.32, 1.98], [1.52, 1.86], [1.98, 1.1], [2.12, 0.9], [2.12, 0.34]], 1.62, paint, 0.1);
    b.box(4.06, 0.13, 1.64, trim, 0, 0.82);
    for (const [from, to] of [[-1.94, -1.22], [-1.12, -0.4], [-0.3, 0.42]]) b.sides([[from, 1.12], [from, 1.72], [to, 1.72], [to, 1.12]].reverse(), 0.814, GLASS);
    b.sides([[0.54, 1.12], [0.54, 1.72], [1.34, 1.72], [1.7, 1.12]], 0.814, GLASS);
    b.sides([[0.47, 0.42], [0.47, 1.8], [0.495, 1.8], [0.495, 0.42]], 0.816, DARK);
    b.add(new THREE.BoxGeometry(0.84, 0.02, 1.34).rotateZ(-1.02), GLASS, 1.76, 1.47, 0);
    b.box(1.9, 0.05, 1.2, METAL, -0.6, 2.06);
    b.box(0.7, 0.22, 0.6, 0x8a5230, -0.9, 2.19, 0.1).box(0.55, 0.18, 0.7, 0x4d7f80, -0.15, 2.17, -0.1);
    b.box(0.08, 0.14, 1.6, DARK, 2.1, 0.42).box(0.08, 0.14, 1.6, DARK, -2.12, 0.42);
    for (const z of [-0.6, 0.6]) b.ball(0.1, LIGHT, 2.09, 0.74, z, [0.5, 1, 1.2]).box(0.05, 0.24, 0.12, TAIL, -2.13, 0.95, z);
    for (const x of [-1.32, 1.4]) for (const z of [-0.72, 0.72]) b.wheel(0.33, 0.22, x, z);
  },
};

export function createVehicleGeometry(variant) {
  const builder = new Builder();
  MODELS[variant.type](builder, variant);
  return builder.build();
}
