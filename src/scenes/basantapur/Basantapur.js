import * as THREE from 'three';
import { LANDMARKS, MARKET, STALL_PLACE, TOWERS } from '../../data/basantapur.js';
import { centre, contains, Grid, toLine, toPoints, wrap } from '../../world/shapes.js';
import { buildHouse, planHouse } from './houses.js';
import { buildBell, buildGrandHall, buildPalace, buildPlinth, buildSpire, buildTower } from './palace.js';
import { buildMarketStall } from './market.js';
import { Shaper, tint } from './Shaper.js';
import { buildPlatform, buildRoof, buildStorey, buildTemple } from './temples.js';
import { createTiles, createTownMaterial, METRES } from './tiles.js';

const TURN = THREE.MathUtils.degToRad(STALL_PLACE.turn);

/** From the map to the scene, where the stall is always in the middle and looks to the north (-z). */
export function toScene(x, y) {
  const dx = x - STALL_PLACE.x, dz = y - STALL_PLACE.y, cos = Math.cos(TURN), sin = Math.sin(TURN);
  return [dx * cos + dz * sin, -dx * sin + dz * cos];
}
/** A direction on the map, in degrees, as a direction in the scene, in radians. */
const toTurn = (degrees) => THREE.MathUtils.degToRad(degrees) - TURN;

/** Map data with every place already in scene coordinates. */
export function readMap(map) {
  const convert = (numbers) => toPoints(numbers).map(([x, y]) => toScene(x, y));
  const buildings = map.buildings.map((building) => ({
    ...building, points: convert(building.points), yards: building.yards?.map(convert), landmark: LANDMARKS[building.id] ?? null,
  }));
  // Some landmarks are also on the map in smaller pieces. Those pieces would stand inside them.
  const large = buildings.filter(({ landmark }) => landmark);
  const town = buildings.filter((building) => building.landmark || !large.some(({ points }) => contains(points, ...centre(building.points))));
  return {
    buildings: town,
    turrets: map.turrets.map((turret) => ({ ...turret, at: toScene(turret.x, turret.y), turn: turret.turn - TURN })),
    lanes: map.lanes.map((lane) => ({ ...lane, points: convert(lane.points) })),
    market: MARKET.map((stall) => { const [x, z] = toScene(stall.x, stall.y); return { ...stall, x, z, turn: toTurn(stall.turn) }; }),
  };
}

/** Builds the whole neighbourhood. `pause` lets the page react between the steps. */
export async function createBasantapur(map, { size = 512, pause } = {}) {
  const tiles = await createTiles(size, pause);
  const material = createTownMaterial(tiles), shaper = new Shaper();
  const grid = new Grid(), plans = new Map(), lanes = new Grid(14);
  for (const building of map.buildings) {
    plans.set(building, planHouse(building, building.landmark ?? {}));
    const { landmark } = building;
    if (!['temple', 'bell', 'shrine'].includes(landmark?.kind)) grid.add(building.points, building);
  }
  for (const { points } of map.lanes) for (let i = 1; i < points.length; i++) lanes.add([points[i - 1], points[i]], [points[i - 1], points[i]], 14);
  const places = {
    /** Nothing stands here that is as high as `height`. */
    open: (x, z, height) => !grid.near(x, z).some((other) => contains(other.points, x, z)
      && !other.yards?.some((yard) => contains(yard, x, z)) && (height === 0 || (other.landmark?.height ?? (isLow(other) ? other.height : plans.get(other).top)) > height - 0.6)),
    lane: (x, z) => lanes.near(x, z).reduce((least, [a, b]) => Math.min(least, toLine(x, z, ...a, ...b)), 99),
  };

  let done = 0;
  for (const building of map.buildings) {
    const { landmark, points } = building, [x, z] = centre(points);
    shaper.at(x, z);
    const { turn } = wrap(points), place = { x, z, turn: nearest(turn) };
    switch (landmark?.kind) {
      case 'temple': buildTemple(shaper, place, landmark); break;
      case 'palace': buildPalace(shaper, building, landmark, places); break;
      case 'grand': buildGrandHall(shaper, building, landmark, places); break;
      case 'bell': buildBell(shaper, place); break;
      // A sacred relief stands here. Only its platform and roof are shown.
      case 'shrine':
        buildPlatform(shaper, place, { steps: [[5.2, 0.5], [4.4, 0.9]] });
        buildStorey(shaper, place, 2.6, 0.9, 3.6, true);
        buildRoof(shaper, place, { size: 2.6, width: 4.6, low: 3.3, high: 4.9, next: 0, tile: 'roof' });
        break;
      case 'spire': buildSpire(shaper, place); break;
      default:
        if (isLow(building)) buildPlinth(shaper, points, building.height);
        else buildHouse(shaper, building, plans.get(building), places);
    }
    if (++done % 24 === 0) await pause?.();
  }
  for (const turret of map.turrets) {
    const [x, z] = turret.at, place = { x, z, turn: turret.turn };
    shaper.at(x, z);
    buildStorey(shaper, place, turret.size * 0.7, 2, turret.height - 1.4, false);
    buildRoof(shaper, place, { size: turret.size * 0.7, width: turret.size * 1.35, low: turret.height - 1.6, high: turret.height, next: 0, tile: 'roof' });
  }
  for (const tower of TOWERS) {
    const [x, z] = toScene(tower.x, tower.y);
    buildTower(shaper.at(x, z), { ...tower, x, z });
  }
  map.market.forEach((stall, i) => buildMarketStall(shaper.at(stall.x, stall.z), stall, i));
  buildLanes(shaper, map.lanes);

  const group = shaper.build(material);
  group.userData = { material, tiles, triangles: shaper.triangles };
  return group;
}

/** The map says that this is only a platform or a low wall. */
export const isLow = ({ height, levels, landmark }) => !landmark && !levels && height <= 3;

/** Temples keep the direction of their outline. Their south side is the one that is nearest to south on the map. */
const nearest = (turn) => turn - Math.round((turn + TURN) / (Math.PI / 2)) * (Math.PI / 2);

const LANE = METRES.lane;
const WIDE = { pedestrian: 5, residential: 4, living_street: 4, tertiary: 5, unclassified: 4 };
/** Brick paving along every lane of the map, just above the stone of the squares. */
function buildLanes(shaper, lanes) {
  lanes.forEach(({ kind, points }, index) => {
    const half = (WIDE[kind] ?? 2.4) / 2, y = 0.022 + (index % 5) * 0.003;
    let along = 0;
    for (let i = 1; i < points.length; i++) {
      const [ax, az] = points[i - 1], [bx, bz] = points[i], length = Math.hypot(bx - ax, bz - az);
      if (length < 0.1) continue;
      const nx = (-(bz - az) / length) * half, nz = ((bx - ax) / length) * half, over = Math.min(half * 0.5, length / 2);
      const ex = ((bx - ax) / length) * over, ez = ((bz - az) / length) * over;
      const places = [[along / LANE, half / -LANE], [(along + length) / LANE, half / -LANE], [(along + length) / LANE, half / LANE], [along / LANE, half / LANE]];
      shaper.at((ax + bx) / 2, (az + bz) / 2).quad([[ax + nx - ex, y, az + nz - ez], [bx + nx + ex, y, bz + nz + ez], [bx - nx + ex, y, bz - nz + ez], [ax - nx - ex, y, az - nz - ez]], 'lane', tint(1), places);
      along += length;
    }
  });
}
