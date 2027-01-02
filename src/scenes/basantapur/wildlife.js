import * as THREE from 'three';
import { createAnimal } from '../animals.js';
import { rectangle } from '../../world/Obstacles.js';

const SIZES = { rhino: [3, 1.3], elephant: [3.6, 1.7], deer: null, gharial: [3.6, 0.7] };
/** In metres: when a deer runs, how far it goes, and how fast. */
const SHY = 9, AWAY = 16, SPEED = 6;

/** The animals of the jungle. Large ones stand and eat, deer run away from people and come back later. */
export class Wildlife {
  constructor(animals, { ground, obstacles }) {
    this.root = new THREE.Group();
    this.ground = ground;
    this.obstacles = obstacles;
    this.time = 0;
    this.animals = animals.map(({ kind, x, z, turn, size = 1 }, i) => {
      const mesh = createAnimal(kind);
      mesh.scale.setScalar(size);
      mesh.position.set(x, ground.height(x, z), z);
      mesh.rotation.y = turn;
      this.root.add(mesh);
      return { kind, mesh, home: { x, z }, beat: i * 1.7, rest: 0 };
    });
    obstacles.add(this.animals.filter(({ kind }) => SIZES[kind]).map(({ kind, mesh, home }) => ({ points: rectangle(home.x, home.z, ...SIZES[kind].map((side) => side * mesh.scale.x), -mesh.rotation.y), height: 1.5 })));
  }

  /** `x` and `z` are where the player is. */
  update(delta, x, z) {
    this.time += delta;
    for (const animal of this.animals) {
      const { mesh, home, kind, beat } = animal, { position } = mesh, far = Math.hypot(position.x - x, position.z - z);
      mesh.visible = far < 170;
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
