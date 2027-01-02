import * as THREE from 'three';
import { CHARACTERS, dressUp } from '../../data/characters.js';
import { wear } from '../../data/dresses.js';
import { GOODS, KEEPERS } from '../../data/market.js';
import { createGood } from '../keepsakes.js';
import { Person } from '../Person.js';
import { frameAt, point } from './Shaper.js';

/** Within this distance a shopkeeper moves, and looks at the player. Closer than NEAR they have every detail. */
const AWAKE = 22, NEAR = 5;

/** In front of a stall, where one asks for the price, and behind it, where the shopkeeper stands. */
export function shopPlaces(market) {
  return market.map(({ x, z, turn, kind }, i) => {
    const frame = frameAt(x, z, turn), table = [-0.55, 0, 0.55].map((side) => point(frame, side, 0.8, 0.36)), [fx, , fz] = point(frame, 0, 0, 1.25), [bx, , bz] = point(frame, 0, 0, -0.98);
    return { id: i, kind, x: fx, z: fz, behind: { x: bx, z: bz }, table, turn: Math.atan2(fx - bx, fz - bz), keeper: KEEPERS[i] };
  });
}

/** The people behind the market stalls. */
export class Keepers {
  constructor(shops, ground = null) {
    this.ground = ground;
    this.root = new THREE.Group();
    this.time = 0;
    this.material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.05 });
    this.people = shops.map((shop) => ({ shop, person: null, turned: 0 }));
  }

  /** Each of them comes when the player is near for the first time, so that the start stays quick. */
  #create(entry) {
    const { who, dress } = entry.shop.keeper, { behind, turn } = entry.shop;
    const person = (entry.person = new Person({ type: { accessory: null }, look: wear(dressUp(CHARACTERS.find(({ name }) => name === who)), dress) }));
    person.root.position.set(behind.x, this.ground?.height(behind.x, behind.z) ?? 0, behind.z);
    person.root.rotation.y = turn;
    person.setSimple(true);
    this.root.add(person.root);
    GOODS[entry.shop.kind]?.forEach(({ id }, i) => {
      const good = new THREE.Mesh(createGood(id), this.material);
      good.position.set(...entry.shop.table[i]);
      good.rotation.y = turn;
      good.scale.setScalar(1.35);
      good.castShadow = true;
      this.root.add(good);
    });
  }

  /** `talking` is the shop where the player is asking, and `speaks` whether its keeper is saying something. */
  update(delta, { x, z }, talking, speaks) {
    this.time += delta;
    let made = false;
    for (const entry of this.people) {
      const { shop } = entry, dx = x - shop.behind.x, dz = z - shop.behind.z, far = Math.hypot(dx, dz);
      // Only one in each frame.
      if (!entry.person && !made && far < AWAKE * 2) { this.#create(entry); made = true; entry.fresh = true; }
      if (!entry.person || (far > AWAKE && !entry.fresh)) continue;
      entry.fresh = false;
      const here = shop === talking, seen = far < 6;
      const wanted = Math.atan2(Math.sin(Math.atan2(dx, dz) - shop.turn), Math.cos(Math.atan2(dx, dz) - shop.turn));
      entry.person.setSimple(far > NEAR);
      entry.person.pose({
        time: this.time + shop.id * 1.7, mood: here || seen ? 'happy' : 'okay', talk: here && speaks ? 1 : 0,
        wave: seen && !here && far > 3 ? Math.max(0, Math.sin(this.time * 0.8 + shop.id)) : 0, look: seen ? [THREE.MathUtils.clamp(wanted, -0.9, 0.9), 0] : null,
      });
    }
  }
}
