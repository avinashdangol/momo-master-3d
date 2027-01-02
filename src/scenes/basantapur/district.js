import * as THREE from 'three';
import data from '../../assets/basantapur.json';
import { TOWERS } from '../../data/basantapur.js';
import { BASANTAPUR_PASSERSBY, BASANTAPUR_ROUTES, BASANTAPUR_VEHICLES } from '../../data/street.js';
import { Obstacles, rectangle } from '../../world/Obstacles.js';
import { centre, facingOut, grow, wrap } from '../../world/shapes.js';
import { SHELF } from '../keepsakes.js';
import { SEATS, TABLES } from '../places.js';
import { StreetLife } from '../StreetLife.js';
import { Keepers, shopPlaces } from './keepers.js';
import { createRings, createSpots, spotSolids, spots } from './spots.js';
import { createBasantapur, isLow, readMap, toScene } from './Basantapur.js';

/** The area that can be explored, in map metres. Beyond it the map has no more houses. */
const LIMITS = [[-132, -100], [118, -100], [118, 112], [-132, 112]];

/** Things around the stall that nobody can walk through, in scene metres. */
const AROUND_THE_STALL = [
  rectangle(0, 0, 5.7, 1.7), rectangle(3.3, 0.3, 0.7, 0.7), rectangle(-3.15, 0.95, 1, 0.35), rectangle(-4.7, -0.9, 1.3, 1, 0.25),
  ...TABLES.map(({ x, z, width, depth }) => rectangle(x, z, width, depth)),
  ...SEATS.map(({ x, z }) => rectangle(x, z, 0.36, 0.36)),
  rectangle(SHELF.x, SHELF.z, SHELF.width, SHELF.depth, -SHELF.turn),
  rectangle(-5.7, -3.3, 0.6, 0.6), rectangle(3.9, -3.2, 0.6, 0.6),
].map((points) => ({ points, height: 1 }));

export function createObstacles(map) {
  const solids = map.buildings.map((building) => {
    const { landmark, points, height } = building;
    if (['temple', 'bell'].includes(landmark?.kind)) {
      // The platform, which can be wider or narrower than the outline on the map.
      const [x, z] = centre(points), width = landmark.steps?.[0][0] ?? 7.6;
      return { points: rectangle(x, z, width, width, wrap(points).turn), height: 9 };
    }
    return { points: landmark?.kind === 'grand' ? facingOut(points) : points, height: isLow(building) ? height : 7 };
  });
  for (const building of map.buildings) {
    // The porch of Gaddi Baithak stands in front of its wall.
    if (building.landmark?.kind === 'grand') solids.push({ points: grow(facingOut(building.points), 0.3), height: 9 });
  }
  const market = map.market.map(({ x, z, turn }) => ({ points: rectangle(x, z, 2.6, 1.3, turn), height: 1 }));
  return new Obstacles([...solids, ...market, ...spotSolids, ...AROUND_THE_STALL], LIMITS.map(([x, y]) => toScene(x, y)));
}

export const routes = Object.fromEntries(Object.entries(BASANTAPUR_ROUTES).map(([kind, lanes]) =>
  [kind, lanes.map((lane) => ({ ...lane, points: lane.points.map(([x, y]) => toScene(x, y)) }))]));

/** Everything that makes up the second way to play: the town, its people, and where one can walk. */
export async function createDistrict({ size, pause }) {
  const map = readMap(data), town = await createBasantapur(map, { size, pause });
  const root = new THREE.Group();
  const benches = createSpots();
  const shops = shopPlaces(map.market), keepers = new Keepers(shops);
  root.add(town, createHills(), benches.root, keepers.root, createRings(shops.map(({ x, z }) => [x, z]), 0x4fc3b0));
  await pause?.();
  const life = new StreetLife({ vehicles: BASANTAPUR_VEHICLES, passersby: BASANTAPUR_PASSERSBY, ...routes });
  const sights = map.buildings.filter(({ landmark }) => landmark?.name).map(({ landmark, points }) => ({ name: landmark.name, at: centre(points), reach: wrap(points).long / 2 + 9 }));
  const [x, z] = toScene(TOWERS[0].x, TOWERS[0].y);
  sights.unshift({ name: TOWERS[0].name, at: [x, z], reach: 24 });
  return { root, town, sights, spots, shops, keepers, rings: benches.rings, life, obstacles: createObstacles(map), hills: root.children[1].material };
}

/** The hills around the Kathmandu valley, far behind the roofs. Their colour follows the haze. */
function createHills() {
  const points = [], index = [], steps = 90;
  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2, x = Math.sin(angle) * 330, z = Math.cos(angle) * 330;
    const height = 34 + Math.sin(angle * 3 + 1) * 12 + Math.sin(angle * 7) * 7 + Math.sin(angle * 17) * 3;
    points.push(x, -2, z, x, height, z);
    if (i < steps) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.setIndex(index);
  return new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: 0x8fa3b4, fog: false, side: THREE.DoubleSide }));
}
