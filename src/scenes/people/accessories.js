import * as THREE from 'three';
import { SIDES } from './joints.js';
import { chestPush } from './fit.js';
import { bodyShapes } from './bodyShapes.js';

/** Turns an outline of [radius, height] pairs into a round object, such as a hat. */
function turned(outline, segments = 36) {
  const curve = new THREE.CatmullRomCurve3(outline.map(([r, y]) => new THREE.Vector3(r, y, 0)), false, 'centripetal');
  return new THREE.LatheGeometry(curve.getPoints(28).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y)), segments);
}

/** Hats, bags and ties. `add` hangs a shape on a parent. */
export function dress(person, accessory, build, add) {
  const { red, cream, straw, teal } = person.mat;
  const { face, spine } = person;
  const chest = chestPush(build);
  // Clothes accessories hang on the spine, whose origin is at waist height.
  if (accessory === 'sunhat') {
    const hat = new THREE.Group();
    hat.position.set(0, 0.062, -0.014);
    hat.rotation.x = -0.09;
    hat.scale.setScalar(1.16);
    face.add(hat);
    add(hat, turned([[0.09, 0], [0.093, -0.002], [0.13, -0.006], [0.165, -0.016], [0.166, -0.013], [0.13, -0.002], [0.098, 0.004]], 44), straw, 0, 0, 0, true).scale.z = 1.08;
    add(hat, turned([[0.098, 0], [0.094, 0.035], [0.083, 0.07], [0.06, 0.082], [0, 0.079]]), straw, 0, 0, 0, true).scale.z = 1.12;
    add(hat, turned([[0.0985, 0.003], [0.0975, 0.022]]), red).scale.z = 1.12;
  } else if (accessory === 'topi') {
    // Everyday Nepali cap with a simple woven pattern.
    const cap = new THREE.Group();
    cap.name = 'cap';
    cap.position.set(0, 0.058, -0.016);
    cap.rotation.set(-0.12, 0, 0.05);
    cap.scale.set(1.13, 1.13, 1.26);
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
    add(face, turned([[0.0935, 0.05], [0.0945, 0.08], [0.082, 0.118], [0.045, 0.14], [0, 0.144]]), teal, 0, 0.004, -0.018, true).scale.set(1.17, 1.12, 1.3);
    add(face, turned([[0.093, 0.04], [0.099, 0.043], [0.1, 0.055], [0.098, 0.068], [0.092, 0.07]]), teal, 0, 0.002, -0.018).scale.set(1.18, 1.1, 1.3);
  } else if (accessory === 'backpack') {
    add(spine, new THREE.CapsuleGeometry(0.135, 0.17, 8, 20), red, 0, 0.27, -0.17, true).scale.z = 0.6;
    for (const side of SIDES) {
      const strap = new THREE.CatmullRomCurve3([[0.1, 0.5, -0.06], [0.098, 0.515, 0.0], [0.102, 0.46, 0.082], [0.108, 0.36, 0.112], [0.12, 0.24, 0.1], [0.14, 0.17, 0.02]].map(([x, y, z]) => new THREE.Vector3(x * side, y, z)));
      add(spine, new THREE.TubeGeometry(strap, 26, 0.0125, 8), red);
    }
  } else if (accessory === 'tie') {
    const cloth = new THREE.Shape([[-0.012, 0], [0.012, 0], [0.026, -0.25], [0, -0.285], [-0.026, -0.25]].map(([x, y]) => new THREE.Vector2(x, y)));
    add(spine, new THREE.ExtrudeGeometry(cloth, { depth: 0.004, bevelSize: 0.002, bevelThickness: 0.002, bevelSegments: 2 }), red, 0, 0.485, 0.093 + chest).rotation.x = -0.12;
    add(spine, new THREE.SphereGeometry(0.0165, 12, 10), red, 0, 0.492, 0.091).scale.set(1, 0.95, 0.7);
  }
}

/** Round glasses, resting on the nose and ears. */
export function glasses(face, add, material) {
  const { eyeX, eyeY, eyeZ } = bodyShapes();
  const z = eyeZ + 0.0345;
  for (const side of SIDES) {
    add(face, new THREE.TorusGeometry(0.0285, 0.002, 8, 34), material, side * eyeX * 1.02, eyeY - 0.002, z).rotation.y = side * 0.16;
    const arm = new THREE.CatmullRomCurve3([[0.062, 0.006, z - 0.005], [0.08, 0.008, z - 0.03], [0.086, 0.008, 0.0]].map(([x, y, depth]) => new THREE.Vector3(x * side, y, depth)));
    add(face, new THREE.TubeGeometry(arm, 10, 0.0017, 6), material);
  }
  const bridge = new THREE.CatmullRomCurve3([[-0.0095, 0.003, z], [0, 0.0065, z + 0.003], [0.0095, 0.003, z]].map((point) => new THREE.Vector3(...point)));
  add(face, new THREE.TubeGeometry(bridge, 8, 0.0019, 6), material);
}

/** A warm shawl around the shoulders, with one end hanging in front. */
export function shawl(spine, add, material, build) {
  const push = chestPush(build), points = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2, front = (1 + Math.cos(a)) / 2;
    points.push(new THREE.Vector3(Math.sin(a) * 0.14, 0.535 - front * 0.105 - Math.abs(Math.sin(a)) * 0.012, Math.cos(a) * (0.112 + push * 1.4) - 0.008));
  }
  const ring = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, true), 60, 0.036, 12, true);
  // Soft folds along the cloth.
  const p = ring.attributes.position, n = ring.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const fold = Math.sin((i % 13) * 2.1 + Math.floor(i / 13) * 0.16) * 0.004;
    p.setXYZ(i, p.getX(i) + n.getX(i) * fold, p.getY(i) + n.getY(i) * fold, p.getZ(i) + n.getZ(i) * fold);
  }
  ring.computeVertexNormals();
  add(spine, ring, material, 0, 0, 0, true);
  const end = new THREE.CapsuleGeometry(0.046, 0.25, 6, 16).scale(1, 1, 0.4);
  add(spine, end, material, 0.05, 0.27, 0.135 + push * 1.7, true).rotation.set(-0.02, 0, 0.06);
}
