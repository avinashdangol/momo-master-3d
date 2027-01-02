import * as THREE from 'three';
import data from '../../assets/basantapur.json';
import cityUrl from '../../assets/kathmandu.city.gz?url';
import { TOWERS } from '../../data/basantapur.js';
import { BASANTAPUR_PASSERSBY, BASANTAPUR_ROUTES, BASANTAPUR_VEHICLES, CITY_VEHICLES } from '../../data/street.js';
import { HILL, LANDMARKS, MONUMENTS, QUARTERS } from '../../data/kathmandu.js';
import { Ground } from '../../world/Ground.js';
import { Obstacles, rectangle } from '../../world/Obstacles.js';
import { centre, facingOut, grow, wrap } from '../../world/shapes.js';
import { createHomeSign } from '../HomeRoom.js';
import { CityFlow } from '../../street/CityFlow.js';
import { StreetLife } from '../StreetLife.js';
import { Keepers, shopPlaces } from './keepers.js';
import { createRings, createSpots, spotSolids, spots } from './spots.js';
import { createBasantapur, isLow, readMap } from './Basantapur.js';
import { toMap, toScene } from '../../world/mapPlaces.js';
import { City } from './City.js';
import { AROUND_THE_STALL, createHills, limitsOf, loadCity } from './townParts.js';
import { createMeals, eateryPlaces } from './eateries.js';
import { t } from '../../ui/i18n.js';

/** What the detailed map of the square covers, in map metres. Around it the map of the city takes over. */
const SQUARE = { west: -150, east: 165, north: -112, south: 126 };
/** The area that can be explored if the map of the city could not be loaded. */
const LIMITS = [[-132, -100], [118, -100], [118, 112], [-132, 112]];

export function createObstacles(map, limits = LIMITS) {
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
  return new Obstacles([...solids, ...market, ...spotSolids, ...AROUND_THE_STALL], limits.map(([x, y]) => toScene(x, y)));
}

export const routes = Object.fromEntries(Object.entries(BASANTAPUR_ROUTES).map(([kind, lanes]) =>
  [kind, lanes.map((lane) => ({ ...lane, points: lane.points.map(([x, y]) => toScene(x, y)) }))]));

/** Everything that makes up the second way to play: the town, its people, and where one can walk. */
export async function createDistrict({ size, pause, reach }) {
  const loading = loadCity(cityUrl, toScene);
  const map = readMap(data), town = await createBasantapur(map, { size, pause });
  const root = new THREE.Group();
  const benches = createSpots();
  const shops = shopPlaces(map.market);
  root.add(town, createHills(), benches.root, createRings(shops.map(({ x, z }) => [x, z]), 0x4fc3b0));
  await pause?.();
  const life = new StreetLife({ vehicles: BASANTAPUR_VEHICLES, passersby: BASANTAPUR_PASSERSBY, ...routes, guests: CITY_VEHICLES });
  const sights = map.buildings.filter(({ landmark }) => landmark?.name).map(({ landmark, points }) => ({ name: landmark.name, at: centre(points), reach: wrap(points).long / 2 + 9 }));
  const [x, z] = toScene(TOWERS[0].x, TOWERS[0].y), cityData = await loading;
  const obstacles = createObstacles(map, cityData ? limitsOf(cityData) : LIMITS);
  const [hx, hz] = toScene(HILL.x, HILL.y), ground = new Ground(cityData ? [{ ...HILL, x: hx, z: hz }] : []);
  await pause?.();
  const eateries = cityData ? eateryPlaces() : [];
  const city = cityData && new City(cityData, { material: town.userData.material, obstacles, toMap, toScene, reach, skip: SQUARE, monuments: MONUMENTS, eateries, ground });
  if (city) {
    root.add(city.root, createRings(eateries.map(({ x, z }) => [x, z]), 0xff8f4a));
    for (const quarter of QUARTERS) sights.push({ name: t(`quarter.${quarter.id}`), at: toScene(quarter.x, quarter.y), reach: quarter.reach });
  }
  sights.unshift({ name: TOWERS[0].name, at: [x, z], reach: 24 });
  const keepers = new Keepers([...shops, ...eateries.map(({ shop }) => shop)]), meals = createMeals();
  root.add(keepers.root, ...Object.values(meals));
  if (city) {
    const inSquare = { traffic: life.traffic, walking: life.walking };
    const inCity = { traffic: new CityFlow(city, CITY_VEHICLES, { most: 7, aside: (width) => width * 0.24 }), walking: new CityFlow(city, life.walkers, { most: 9, aside: (width) => (width > 7 ? width / 2 + 0.45 : width * 0.3) }) };
    /** The same people and vehicles are on the square or in the city, wherever the player is. */
    life.follow = (sx, sz, turn) => {
      const [mx, my] = toMap(sx, sz), outside = mx < SQUARE.west + 10 || mx > SQUARE.east - 10 || my < SQUARE.north + 10 || my > SQUARE.south - 10, flow = outside ? inCity : inSquare;
      for (const each of Object.values(inCity)) each.follow(sx, sz, turn);
      if (life.traffic === flow.traffic) return;
      for (const name of ['traffic', 'walking']) { flow[name].limit = life[name].limit; life[name] = flow[name]; }
      for (const each of Object.values(inCity)) each.clear();
    };
  }
  const landmarks = city ? LANDMARKS.map(({ id, x: mx, y: my }) => { const [lx, lz] = toScene(mx, my); return { kind: 'sight', id, x: lx, z: lz }; }) : [];
  const sign = createHomeSign();
  root.add(sign);
  return { name: 'kathmandu', toScene, toMap, boats: [], landmarks, sign, home: { kind: 'home', x: 0, z: 0, turn: 0 }, square: data.buildings, root, town, sights, spots: [...spots, ...eateries], meals, shops, keepers, rings: benches.rings, life, obstacles, city, ground, hills: root.children[1] };
}
