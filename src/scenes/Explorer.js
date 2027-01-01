import * as THREE from 'three';
import { Walker } from '../world/Walker.js';
import { Person } from './Person.js';

/** The owner of the stall, who takes a break. An invented person, like everybody else here. */
const OWNER = {
  type: { accessory: 'topi' },
  look: { age: 'adult', skin: 0xb57c54, hair: 0x1f1612, hairStyle: 'short', top: 'shirt', build: 'average', height: 1.02, shirt: 0xa83222, trousers: 0x2f3440 },
};
/** Behind the counter, where the owner works. */
const WORKPLACE = { x: 0, z: 1.75 };
/** Across the square, to Gaddi Baithak and the temples behind it. */
const FIRST_LOOK = Math.PI * 1.17;
/** From here one can go back to work. */
const NEAR_STALL = 3.4;
const LOOK = { distance: 3.9, height: 1.45, lowest: -0.35, highest: 1.1, speed: 0.0052 };
/** After this many seconds without moving the view by hand, it follows the walking direction. */
const LET_GO = 1.6;

/** Walking through Basantapur: the owner, and a camera that follows over the shoulder. */
export class Explorer {
  constructor(camera, obstacles) {
    this.camera = camera;
    this.walker = new Walker(obstacles);
    this.obstacles = obstacles;
    this.person = new Person(OWNER);
    this.root = this.person.root;
    this.root.visible = false;
    this.time = this.stride = 0;
    this.goal = new THREE.Vector3();
    this.target = new THREE.Vector3();
  }

  start() {
    // Steps out at the side of the stall, with a view over the square.
    this.walker.place(-3.9, 2.2, FIRST_LOOK);
    this.yaw = FIRST_LOOK;
    this.pitch = 0.14;
    this.reach = LOOK.distance;
    this.sinceLook = 9;
    this.root.visible = true;
    this.update(0.001, {});
  }

  stop() {
    this.root.visible = false;
  }

  get nearStall() {
    return Math.hypot(this.walker.x - WORKPLACE.x, this.walker.z - WORKPLACE.z) < NEAR_STALL;
  }

  /** The player moves the view, in pixels. */
  look(dx, dy) {
    this.yaw -= dx * LOOK.speed;
    this.pitch = THREE.MathUtils.clamp(this.pitch + dy * LOOK.speed * 0.8, LOOK.lowest, LOOK.highest);
    this.sinceLook = 0;
  }

  /** `wish` is what the player wants: right, ahead and run. */
  update(delta, wish) {
    const { walker, person } = this;
    walker.update(delta, { ...wish, view: this.yaw });
    this.time += delta;
    this.stride += (walker.speed * delta * (walker.speed > 3 ? 3.5 : 4.6)) / person.height;
    const moving = THREE.MathUtils.smoothstep(walker.speed, 0.15, 1);
    person.root.position.set(walker.x, 0, walker.z);
    person.root.rotation.y = walker.turn;
    person.pose({ time: this.time, walk: moving * (walker.speed > 3 ? 1.5 : 1), stride: this.stride, mood: 'happy', restless: moving < 0.1 && this.time % 14 > 9 });
    this.#follow(delta, moving);
  }

  #follow(delta, moving) {
    const { walker, camera, target, goal } = this;
    this.sinceLook += delta;
    if (this.sinceLook > LET_GO && moving > 0.5) {
      const difference = Math.atan2(Math.sin(walker.turn - this.yaw), Math.cos(walker.turn - this.yaw));
      // Somebody who walks towards the camera wants to see where they are going, but not with a jerk.
      if (Math.abs(difference) < 2.5) this.yaw += difference * (1 - Math.exp(-1.3 * delta));
    }
    target.set(walker.x, LOOK.height, walker.z);
    const flat = Math.cos(this.pitch), up = Math.sin(this.pitch);
    const place = (distance) => goal.set(target.x - Math.sin(this.yaw) * flat * distance, Math.max(0.25, target.y + up * distance), target.z - Math.cos(this.yaw) * flat * distance);
    // The camera comes closer when there is a wall behind the owner.
    let reach = 0.5;
    while (reach < LOOK.distance) {
      place(reach + 0.2);
      if (this.obstacles.blocked(goal.x, goal.z, goal.y)) break;
      reach += 0.2;
    }
    this.reach = reach < this.reach ? reach : THREE.MathUtils.damp(this.reach, reach, 4, delta);
    camera.position.copy(place(this.reach));
    camera.lookAt(target.x, target.y + 0.12, target.z);
    camera.updateMatrixWorld();
    this.root.visible = this.reach > 0.8;
  }
}
