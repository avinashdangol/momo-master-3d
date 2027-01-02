import * as THREE from 'three';
import { createAnimal } from '../animals.js';
import { rectangle } from '../../world/Obstacles.js';

const SIZES = { rhino: [3, 1.3], elephant: [3.6, 1.7], deer: null, gharial: [3.6, 0.7], yak: [2.4, 1.1] };
/** In metres: when a deer runs, how far it goes, and how fast. */
const SHY = 9, AWAY = 16, SPEED = 6;

/** A line that one follows to its end, and back again. */
class Trail {
  constructor(points) {
    this.points = points;
    this.ends = points.slice(1).map((point, i) => Math.hypot(point[0] - points[i][0], point[1] - points[i][1])).reduce((all, length) => [...all, (all.at(-1) ?? 0) + length], []);
    this.long = this.ends.at(-1);
    this.along = this.long * 0.5;
  }

  at(along) {
    const turn = ((along % (this.long * 2)) + this.long * 2) % (this.long * 2), way = turn > this.long ? this.long * 2 - turn : turn, i = Math.max(0, this.ends.findIndex((end) => end >= way)), from = i ? this.ends[i - 1] : 0, share = (way - from) / (this.ends[i] - from);
    return [0, 1].map((k) => this.points[i][k] + (this.points[i + 1][k] - this.points[i][k]) * share);
  }
}

/** The animals of the jungle. Large ones stand and eat, deer run away from people and come back later. */
export class Wildlife {
  constructor(animals, { ground, obstacles }) {
    this.root = new THREE.Group();
    this.ground = ground;
    this.obstacles = obstacles;
    this.time = 0;
    // Those with the same way walk together.
    const trails = {};
    this.animals = animals.map(({ kind, x, z, turn, size = 1, trail = null, behind = 0 }, i) => {
      const mesh = createAnimal(kind);
      mesh.scale.setScalar(size);
      mesh.position.set(x, ground.height(x, z), z);
      mesh.rotation.y = turn;
      this.root.add(mesh);
      return { kind, mesh, home: { x, z }, beat: i * 1.7, rest: 0, trail: trail && (trails[trail] ??= new Trail(trail)), behind };
    });
    obstacles.add(this.animals.filter(({ kind, trail }) => SIZES[kind] && !trail).map(({ kind, mesh, home }) => ({ points: rectangle(home.x, home.z, ...SIZES[kind].map((side) => side * mesh.scale.x), -mesh.rotation.y), height: 1.5 })));
  }

  /** Whether the player stands right in front of it. */
  #stopped({ mesh: { position, rotation } }, x, z) {
    const dx = x - position.x, dz = z - position.z;
    return Math.hypot(dx, dz) < 2.6 && dx * Math.cos(rotation.y) - dz * Math.sin(rotation.y) > 0;
  }

  /** Up and down a trail with a load, one behind the other. They wait for people who stand in the way. */
  #carry({ mesh, trail, behind, beat }, delta) {
    const [ax, az] = [Math.cos(mesh.rotation.y), -Math.sin(mesh.rotation.y)], [wx, wz] = trail.at(trail.along - behind), [nx, nz] = trail.at(trail.along - behind + 0.6);
    // On the left side of the way, so that those who come back can pass.
    const px = wx + az * 0.65, pz = wz - ax * 0.65, wish = Math.atan2(-(nz - wz), nx - wx), turn = Math.atan2(Math.sin(wish - mesh.rotation.y), Math.cos(wish - mesh.rotation.y));
    mesh.rotation.y += turn * Math.min(1, delta * 3);
    const high = (side) => this.ground.height(px + ax * side, pz + az * side);
    mesh.position.set(px, (high(0.6) + high(-0.6)) / 2 + 0.16 + Math.abs(Math.sin(this.time * 3 + beat)) * 0.03, pz);
    mesh.rotation.z = Math.atan2(high(0.6) - high(-0.6), 1.2);
  }

  /** `x` and `z` are where the player is. */
  update(delta, x, z) {
    this.time += delta;
    for (const trail of new Set(this.animals.map((animal) => animal.trail).filter(Boolean))) {
      if (!this.animals.some((animal) => animal.trail === trail && this.#stopped(animal, x, z))) trail.along += delta * 0.85;
    }
    for (const animal of this.animals) {
      const { mesh, home, kind, beat } = animal, { position } = mesh, far = Math.hypot(position.x - x, position.z - z);
      mesh.visible = far < 170;
      if (animal.trail) { this.#carry(animal, delta); continue; }
      if (!mesh.visible) continue;
      if (kind !== 'deer') {
        // Breathing and looking for grass.
        mesh.rotation.z = kind === 'gharial' ? 0 : Math.sin(this.time * 0.5 + beat) * 0.02;
        mesh.scale.y = mesh.scale.x * (1 + Math.sin(this.time * 1.3 + beat) * 0.008);
        continue;
      }
      if (far < SHY) animal.rest = 6;
      animal.rest = Math.max(0, animal.rest - delta);
      const shy = animal.rest > 0 && far < AWAY, [tx, tz] = shy ? [position.x - x, position.z - z] : [home.x - position.x, home.z - position.z], length = Math.hypot(tx, tz);
      const pace = shy ? SPEED : animal.rest === 0 && length > 0.5 ? 1.2 : 0;
      if (pace) {
        const wish = Math.atan2(-tz, tx), turn = Math.atan2(Math.sin(wish - mesh.rotation.y), Math.cos(wish - mesh.rotation.y));
        mesh.rotation.y += turn * Math.min(1, delta * 7);
        [position.x, position.z] = this.obstacles.free(position.x + (tx / length) * pace * delta, position.z + (tz / length) * pace * delta, 0.4);
      }
      position.y = this.ground.height(position.x, position.z) + (pace > 2 ? Math.abs(Math.sin(this.time * 9 + beat)) * 0.28 : 0);
      mesh.rotation.z = pace > 2 ? Math.sin(this.time * 9 + beat) * 0.09 : pace ? 0 : Math.max(0, Math.sin(this.time * 0.4 + beat)) * -0.12;
    }
  }
}
