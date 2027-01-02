import * as THREE from 'three';
import { CHILL_SPOTS } from '../../data/rides.js';
import { rectangle } from '../../world/Obstacles.js';
import { Builder } from '../vehicles.js';
import { toScene } from '../../world/mapPlaces.js';

const WOOD = 0x8a5230, DARK_WOOD = 0x5d3520, STONE = 0x8f887e, CLAY = 0xb4552f, LEAF = 0x3f7d34, FLOWER = 0xf0a021;
export const BENCH = { width: 1.9, depth: 0.5, height: 0.46 };

/** The places to relax in scene coordinates. `turn` is the direction in which one looks from the bench. */
export const placeSpots = (places, toScene) => places.map(({ id, x, y, view, drink }) => {
  const [sx, sz] = toScene(x, y), [vx, vz] = toScene(...view);
  return { id, drink, x: sx, z: sz, turn: Math.atan2(vx - sx, vz - sz) };
});
export const spots = placeSpots(CHILL_SPOTS, toScene);

/** From the bench to the scene: `side` along the bench, `front` towards the view. */
const beside = ({ x, z, turn }, side, front) => [x + Math.cos(turn) * side + Math.sin(turn) * front, z - Math.sin(turn) * side + Math.cos(turn) * front];

export const solidsOf = (benches) => benches.flatMap((spot) => [
  { points: rectangle(spot.x, spot.z, BENCH.width, BENCH.depth, -spot.turn), height: BENCH.height },
  ...[-1, 1].map((side) => ({ points: rectangle(...beside(spot, side * 1.35, -0.05), 0.42, 0.42, -spot.turn), height: 0.9 })),
]);
export const spotSolids = solidsOf(spots);

/** Where somebody stands who gets up from the bench. */
export const beforeBench = (spot) => beside(spot, 0, 0.85);

function bench() {
  const b = new Builder(), { width, height } = BENCH;
  for (let i = 0; i < 4; i++) b.box(width, 0.045, 0.1, i % 2 ? WOOD : 0x935a36, 0, height - 0.02, -0.19 + i * 0.125);
  for (const y of [0.66, 0.82]) b.box(width, 0.1, 0.04, WOOD, 0, y, -0.27);
  for (const x of [-0.78, 0.78]) b.box(0.09, height - 0.04, 0.42, STONE, x, (height - 0.04) / 2).box(0.06, 0.5, 0.05, DARK_WOOD, x, 0.66, -0.25);
  // A pot with marigolds at each end.
  for (const x of [-1.35, 1.35]) {
    b.add(new THREE.CylinderGeometry(0.2, 0.15, 0.34, 14), CLAY, x, 0.17, -0.05).add(new THREE.CylinderGeometry(0.225, 0.215, 0.06, 14), CLAY, x, 0.33, -0.05);
    b.ball(0.24, LEAF, x, 0.48, -0.05, [1, 0.72, 1]);
    for (let i = 0; i < 9; i++) {
      const angle = i * 2.4, reach = 0.06 + (i / 9) * 0.15;
      b.ball(0.045, i % 3 ? FLOWER : 0xd9481c, x + Math.sin(angle) * reach, 0.66 - reach * 0.55, -0.05 + Math.cos(angle) * reach, [1, 0.7, 1]);
    }
  }
  return b.build();
}

/** Rings of light on the ground that can be seen from far away. */
export function createRings(points, color, ground = null) {
  const rings = new THREE.InstancedMesh(new THREE.RingGeometry(0.62, 0.78, 36).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, depthWrite: false, fog: false }), points.length);
  points.forEach(([x, z], i) => rings.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x, 0.05 + (ground?.height(x, z) ?? 0), z)));
  rings.frustumCulled = false;
  return rings;
}

/** Benches with flowers, each with a golden ring in front. */
export function createSpots(places = spots, ground = null) {
  const root = new THREE.Group(), place = new THREE.Object3D();
  const benches = new THREE.InstancedMesh(bench(), new THREE.MeshLambertMaterial({ vertexColors: true }), places.length);
  places.forEach((spot, i) => {
    place.position.set(spot.x, ground?.height(spot.x, spot.z) ?? 0, spot.z);
    place.rotation.y = spot.turn;
    place.updateMatrix();
    benches.setMatrixAt(i, place.matrix);
  });
  const rings = createRings(places.map(beforeBench), 0xffc93c, ground);
  benches.frustumCulled = false;
  benches.castShadow = benches.receiveShadow = true;
  root.add(benches, rings);
  return { root, rings };
}
