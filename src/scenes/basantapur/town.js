import * as THREE from 'three';
import pokharaUrl from '../../assets/pokhara.city.gz?url';
import chitwanUrl from '../../assets/chitwan.city.gz?url';
import namcheUrl from '../../assets/namche.city.gz?url';
import namcheHeights from '../../assets/namche.heights.gz?url';
import { NAMCHE, padsOf } from '../../data/namche.js';
import { readHeights, Slope } from '../../world/Slope.js';
import { CHITWAN } from '../../data/chitwan.js';
import { POKHARA } from '../../data/pokhara.js';
import { BASANTAPUR_PASSERSBY, CITY_VEHICLES } from '../../data/street.js';
import { CityFlow } from '../../street/CityFlow.js';
import { t } from '../../ui/i18n.js';
import { AREA_KINDS } from '../../world/cityFile.js';
import { Ground } from '../../world/Ground.js';
import { mapAround } from '../../world/mapPlaces.js';
import { Obstacles } from '../../world/Obstacles.js';
import { contains } from '../../world/shapes.js';
import { createHomeSign } from '../HomeRoom.js';
import { StreetLife } from '../StreetLife.js';
import { City } from './City.js';
import { createMeals, eateryPlaces } from './eateries.js';
import { Keepers } from './keepers.js';
import { createRings, createSpots, placeSpots, solidsOf } from './spots.js';
import { townMaterial } from './tiles.js';
import { Wildlife } from './wildlife.js';
import { AROUND_THE_STALL, createHills, createPeaks, limitsOf, loadCity, loadFile } from './townParts.js';

/** The towns outside Kathmandu that one can walk through. */
export const TOWNS = { pokhara: [POKHARA, pokharaUrl], chitwan: [CHITWAN, chitwanUrl], namche: [NAMCHE, namcheUrl, namcheHeights] };

/** A whole town from its map. It has the same parts as the district of Basantapur, see district.js. */
export async function createTown(name, { size, pause, reach }) {
  const [plan, url, heightsUrl] = TOWNS[name], { toScene, toMap } = mapAround(plan.stall);
  const [data, material, heights] = await Promise.all([loadCity(url, toScene), townMaterial(size, pause), heightsUrl && loadFile(heightsUrl).then(readHeights, () => null)]);
  if (!data || (heightsUrl && !heights)) throw new Error(`The map of ${name} could not be loaded`);
  await pause?.();
  const place = ({ x, y }) => { const [sx, sz] = toScene(x, y); return { x: sx, z: sz }; };
  const ground = heights ? new Slope(heights, toMap, padsOf(plan)) : new Ground(plan.hills.map((hill) => ({ ...hill, ...place(hill) })));
  const spots = placeSpots(plan.spots, toScene), eateries = eateryPlaces(plan.eateries, toScene);
  const obstacles = new Obstacles([...solidsOf(spots), ...AROUND_THE_STALL], limitsOf(data).map(([x, y]) => toScene(x, y)));
  const outlines = (kind) => data.areas.filter((area) => AREA_KINDS[area.kind] === kind).map(({ points }) => points);
  for (const lake of outlines('lake')) obstacles.addWater(lake, outlines('island'));
  // On an island stands only what we build there ourselves.
  data.houses = data.houses.filter(({ points }) => !outlines('island').some((island) => contains(island, ...points[0])));
  // Where we build a stupa ourselves, the plain house of the map goes.
  data.houses = data.houses.filter(({ map }) => !plan.monuments.some(({ kind, x, y }) => kind === 'stupa' && contains(map, x, y)));
  for (const gompa of plan.gompas ?? []) for (const house of data.houses) if (contains(house.map, ...gompa)) house.kind = 1;
  const city = new City(data, { material, obstacles, toMap, toScene, reach, skip: null, monuments: plan.monuments, eateries, ground, old: null, base: plan.base, slope: plan.slope, villages: plan.villages, jungle: plan.jungle, alpine: plan.alpine });
  await pause?.();
  const root = new THREE.Group(), town = new THREE.Group(), hills = createHills(plan.hillHeight ?? 20, plan.hillColor, plan.hillDepth), benches = createSpots(spots, ground);
  town.userData.material = material;
  const [nx, nz] = [toScene(0, -1)[0] - toScene(0, 0)[0], toScene(0, -1)[1] - toScene(0, 0)[1]];
  hills.add(createPeaks(plan.peaks, Math.atan2(nx, nz)));
  const boats = plan.boats.map((boat) => ({ ...boat, kind: 'boat', ...place(boat), to: toScene(...boat.to) }));
  const wildlife = plan.animals && new Wildlife(plan.animals.map((animal) => ({ ...animal, ...place(animal), trail: animal.trail?.map(([x, y]) => toScene(x, y)), turn: ((animal.turn + plan.stall.turn) * Math.PI) / 180 })), { ground, obstacles });
  if (wildlife) root.add(wildlife.root);
  const keepers = new Keepers(eateries.map(({ shop }) => shop), ground), meals = createMeals(), sign = createHomeSign();
  root.add(town, hills, benches.root, city.root, createRings(eateries.map(({ x, z }) => [x, z]), 0xff8f4a, ground), createRings(boats.map(({ x, z }) => [x, z]), 0x4aa8ff, ground), keepers.root, ...Object.values(meals), sign);
  const life = new StreetLife({ vehicles: [], passersby: BASANTAPUR_PASSERSBY, riding: [], walking: [], guests: CITY_VEHICLES });
  life.traffic = new CityFlow(city, CITY_VEHICLES, { most: plan.onFoot ? 0 : 7, aside: (width) => width * 0.24 });
  life.walking = new CityFlow(city, life.walkers, { most: 9, aside: (width) => (width > 7 ? width / 2 + 0.45 : width * 0.3) });
  life.follow = (x, z, turn) => { for (const flow of [life.traffic, life.walking]) flow.follow(x, z, turn); };
  return {
    name, toScene, toMap, root, town, hills, city, ground, obstacles, meals, keepers, sign, life, boats, onFoot: Boolean(plan.onFoot), wildlife, shops: [], square: [], rings: benches.rings,
    home: { kind: 'home', x: 0, z: 0, turn: 0 },
    landmarks: plan.landmarks.map((each) => ({ kind: 'sight', id: each.id, ...place(each) })),
    sights: plan.quarters.map(({ id, x, y, reach: wide }) => ({ name: t(`quarter.${id}`), at: toScene(x, y), reach: wide })),
    spots: [...spots, ...eateries],
  };
}
