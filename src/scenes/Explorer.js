import * as THREE from 'three';
import { FOODS } from '../data/food.js';
import { REST, RIDES } from '../data/rides.js';
import { Rider } from '../world/Rider.js';
import { Walker } from '../world/Walker.js';
import { Person } from './Person.js';
import { restWhileHidden } from './people/rest.js';
import { createHelmet, createRide } from './rides.js';

/** Behind the counter, where the owner works. */
const WORKPLACE = { x: 0, z: 1.75 };
/** Across the square, to Gaddi Baithak and the temples behind it. */
const FIRST_LOOK = Math.PI * 1.17;
/** Beside the stall: where the owner steps out, and where the own bicycle or scooter stands. */
const STEP_OUT = { x: -3.9, z: 2.2 }, PARKING = { x: -5.6, z: 2.6 };
/** From here one can go back to work, get on, or sit down. In metres. */
const NEAR_STALL = 3.4, NEAR_RIDE = 2.1, NEAR_BENCH = 2.4;
/** Nobody gets off while it still rolls fast. */
const SLOW = 2.5;
const LOOK = { distance: 3.9, height: 1.45, lowest: -0.35, highest: 1.1, speed: 0.0052 };
const RIDING = { distance: 5.4, height: 1.3 };
/** After this many seconds without moving the view by hand, it follows the direction of movement. */
const LET_GO = 1.6, TURNING = 1.9;

/** Exploring Basantapur: the owner on foot, on a vehicle or on a bench, and a camera that follows over the shoulder. */
export class Explorer {
  constructor(camera, { obstacles, spots, ground }, owner) {
    this.camera = camera;
    this.walker = new Walker(obstacles);
    this.rider = new Rider(obstacles);
    this.enter({ obstacles, spots, ground });
    this.root = new THREE.Group();
    restWhileHidden(this.root);
    this.helmet = createHelmet();
    this.helmet.visible = false;
    this.dress(owner);
    this.rides = Object.fromEntries(Object.keys(RIDES).map((id) => [id, createRide(id)]));
    this.root.add(...Object.values(this.rides));
    this.root.visible = false;
    this.time = this.stride = this.roll = this.pedal = 0;
    /** 'walk', 'ride' or 'sit'. */
    this.mode = 'walk';
    this.goal = new THREE.Vector3();
    this.target = new THREE.Vector3();
  }

  /** Comes to another town. */
  enter({ obstacles, spots, ground }) {
    Object.assign(this, { obstacles, spots, ground });
    this.walker.obstacles = this.rider.obstacles = obstacles;
  }

  /** Who takes the break. `owner` comes from data/owner.js. */
  dress(owner) {
    this.helmet.removeFromParent();
    this.person?.dispose();
    this.person = new Person(owner);
    this.person.face.add(this.helmet);
    this.cap = this.person.face.getObjectByName('cap');
    this.root.add(this.person.root);
  }

  /** Steps out at the side of the stall, with a view over the square. `ride` stands ready there. */
  start(ride) {
    this.walker.place(STEP_OUT.x, STEP_OUT.z, FIRST_LOOK);
    this.mode = 'walk';
    this.park(ride);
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

  /** Puts one of the vehicles next to the stall. */
  park(id, at = { ...PARKING, turn: FIRST_LOOK }) {
    this.ride = id;
    this.rider.place(at.x, at.z, at.turn, RIDES[id]);
  }

  /** Who moves at the moment, with a place, a direction and a speed. */
  get mover() {
    return this.mode === 'ride' ? this.rider : this.walker;
  }

  /** Gets on. Another vehicle than before is brought to where the owner stands. */
  mount(id = this.ride) {
    if (this.mode === 'sit') this.stand();
    if (id !== this.ride || this.mode !== 'walk' || !this.nearRide) this.park(id, this.mover);
    this.yaw = this.rider.turn;
    this.mode = 'ride';
    this.sinceLook = 9;
  }

  dismount() {
    if (this.mode !== 'ride' || Math.abs(this.rider.speed) > SLOW) return false;
    const { x, z, turn } = this.rider;
    // On the left, as one learns it. If a wall is there, the free place next to it.
    const [fx, fz] = this.obstacles.free(x + Math.cos(turn) * 0.75, z - Math.sin(turn) * 0.75, 0.34);
    this.rider.speed = 0;
    this.walker.place(fx, fz, turn);
    this.mode = 'walk';
    return true;
  }

  /** Sits down on the bench of this place. */
  sit(spot) {
    if (this.mode === 'ride' && !this.dismount()) return false;
    this.spot = spot;
    this.mode = 'sit';
    this.sitting = 0;
    this.pitch = spot.food ? 0.3 : 0.16;
    // From the front, a little to one side: the one where no wall is in the way.
    const sides = (spot.food ? [1.95, -1.95, 2.3, -2.3] : [0.55, -0.55, 0.95, -0.95]).map((side) => spot.turn + Math.PI + side);
    this.yaw = sides.reduce((best, yaw) => (this.#room(spot, yaw) > this.#room(spot, best) + 0.3 ? yaw : best));
    this.reach = 1;
    this.sinceLook = 9;
    return true;
  }

  stand() {
    if (this.mode !== 'sit') return;
    const { x, z, turn } = this.spot;
    // In front of a bench, but behind the stool at a counter.
    const step = this.spot.food ? -0.95 : 0.85;
    this.walker.place(...this.obstacles.free(x + Math.sin(turn) * step, z + Math.cos(turn) * step, 0.34), turn);
    this.yaw = turn;
    this.mode = 'walk';
    this.sinceLook = 9;
  }

  /** True once, when the rest has been long enough. */
  get rested() {
    return this.mode === 'sit' && this.sitting > (FOODS[this.spot.food]?.seconds ?? REST.seconds);
  }

  #near({ x, z }, reach) {
    return Math.hypot(this.mover.x - x, this.mover.z - z) < reach;
  }

  get nearStall() {
    return this.mode !== 'sit' && this.#near(WORKPLACE, NEAR_STALL + (this.mode === 'ride' ? 1.6 : 0));
  }

  get nearRide() {
    return this.mode === 'walk' && this.#near(this.rider, NEAR_RIDE);
  }

  /** The bench one could sit down on. */
  get nearSpot() {
    if (this.mode === 'sit' || Math.abs(this.mover.speed) > SLOW) return null;
    return this.spots.find((spot) => this.#near(spot, NEAR_BENCH)) ?? null;
  }

  /** The market stall in front of which one stands. */
  nearShop(shops) {
    if (this.mode === 'sit' || Math.abs(this.mover.speed) > SLOW) return null;
    return shops.find((shop) => this.#near(shop, 1.5)) ?? null;
  }

  /** In front of a market stall, with the eyes on the shopkeeper. null ends it. */
  talk(shop) {
    if (shop && this.mode === 'ride') this.dismount();
    this.talking = shop;
    if (!shop) return;
    const { x, z, turn } = shop;
    // A step to the left, so that the shopkeeper can be seen.
    Object.assign(this.walker, { x: x - Math.cos(turn) * 0.8, z: z + Math.sin(turn) * 0.8, turn: turn + Math.PI + 0.35, speed: 0 });
    this.yaw = turn + Math.PI;
  }

  /** `aside` is true when the buttons are on the right and not below. */
  #meet({ x, z, turn, behind }) {
    const { camera } = this, aside = window.innerHeight <= 480 && window.innerWidth > window.innerHeight, shift = aside ? 1.25 : 0;
    camera.position.set(x + Math.sin(turn) * 0.95, 1.6, z + Math.cos(turn) * 0.95);
    camera.lookAt(behind.x + Math.cos(turn) * shift, aside ? 1.3 : 0.72, behind.z - Math.sin(turn) * shift);
    camera.updateMatrixWorld();
    this.person.root.visible = true;
  }

  /** The player moves the view, in pixels. */
  look(dx, dy) {
    this.yaw -= dx * LOOK.speed;
    this.pitch = THREE.MathUtils.clamp(this.pitch + dy * LOOK.speed * 0.8, LOOK.lowest, LOOK.highest);
    this.sinceLook = 0;
  }

  /** `wish` is what the player wants: right, ahead, turn and run. `people` are those one must not run over. */
  update(delta, wish, people) {
    this.time += delta;
    for (const [id, ride] of Object.entries(this.rides)) ride.visible = id === this.ride && !this.onFoot;
    this.helmet.visible = this.mode === 'ride' && Boolean(RIDES[this.ride].helmet);
    if (this.cap) this.cap.visible = !this.helmet.visible;
    if (this.mode === 'ride') this.#rideOn(delta, wish, people);
    else if (this.mode === 'sit') this.#relax(delta);
    else this.#walk(delta, wish);
    const { rider } = this, mesh = this.rides[this.ride];
    mesh.position.set(rider.x, this.ground.height(rider.x, rider.z), rider.z);
    mesh.rotation.set(0, rider.turn, this.roll, 'YXZ');
    this.#follow(delta);
  }

  #walk(delta, wish) {
    const { walker, person } = this;
    this.yaw -= (wish.turn ?? 0) * TURNING * delta;
    walker.update(delta, { ...wish, view: this.yaw });
    this.stride += (walker.speed * delta * (walker.speed > 3 ? 3.5 : 4.6)) / person.height;
    const moving = THREE.MathUtils.smoothstep(walker.speed, 0.15, 1);
    // Parked on its stand.
    this.roll = -0.07;
    person.root.position.set(walker.x, this.ground.height(walker.x, walker.z), walker.z);
    person.root.rotation.set(0, walker.turn, 0);
    person.pose({ time: this.time, walk: moving * (walker.speed > 3 ? 1.5 : 1), stride: this.stride, mood: 'happy', restless: moving < 0.1 && this.time % 14 > 9 });
  }

  #rideOn(delta, wish, people) {
    const { rider, person } = this, ride = RIDES[this.ride];
    rider.update(delta, { gas: wish.ahead, right: (wish.right ?? 0) + (wish.turn ?? 0) }, people);
    // Into the curve, and a foot on the ground while standing.
    const standing = 1 - THREE.MathUtils.smoothstep(Math.abs(rider.speed), 0.1, 0.9);
    this.roll = THREE.MathUtils.damp(this.roll, rider.steer * Math.min(1, Math.abs(rider.speed) / 5) * 0.3 - standing * 0.05, 7, delta);
    let feet;
    if (ride.pedals) {
      const { at: [forward, up], radius, perMetre } = ride.pedals;
      if (wish.ahead > 0) this.pedal += rider.speed * delta * perMetre;
      feet = [0, Math.PI].map((half) => [forward + Math.sin(this.pedal + half) * radius, up + Math.cos(this.pedal + half) * radius]);
    } else feet = [ride.feet, ride.feet];
    feet[1] = [THREE.MathUtils.lerp(feet[1][0], 0.02, standing), THREE.MathUtils.lerp(feet[1][1], 0.09, standing)];
    if (ride.helmet) this.helmet.userData.shell.color.set(ride.helmet);
    person.root.position.set(rider.x, this.ground.height(rider.x, rider.z), rider.z);
    person.root.rotation.set(0, rider.turn, this.roll, 'YXZ');
    person.pose({ time: this.time, mood: 'happy', look: [-rider.steer * 0.35, 0], ride: { hip: ride.hip, hands: ride.hands, lean: ride.lean, feet } });
  }

  #relax(delta) {
    const { spot, person } = this;
    this.sitting += delta;
    this.roll = -0.07;
    person.root.position.set(spot.x, this.ground.height(spot.x, spot.z), spot.z);
    person.root.rotation.set(0, spot.turn, 0);
    const bite = spot.food && !spot.drink ? THREE.MathUtils.smoothstep(Math.sin(this.sitting * 1.85 - 0.6), 0.2, 0.85) : 0;
    const sip = spot.drink ? THREE.MathUtils.smoothstep(Math.sin(this.sitting * 0.9 - 0.6), 0.35, 0.8) : 0;
    person.pose({ time: this.time, sit: 1, drink: sip, bite, chewing: Boolean(spot.food) && bite < 0.3, mood: 'happy', restless: this.time % 9 > 5 });
    // The view moves slowly around, as if time had no meaning.
    if (this.sinceLook > LET_GO && !spot.food) this.yaw += delta * 0.045;
  }

  /** Where the camera is when it looks from this far away. */
  #behind({ x, z }, yaw, far) {
    const flat = Math.cos(this.pitch) * far, slope = this.ground.steep ? this.#slope(x, z, yaw) : 0;
    this.target.set(x, { walk: LOOK.height, ride: RIDING.height, sit: 1.05 }[this.mode] + this.ground.height(x, z), z);
    const cx = x - Math.sin(yaw) * flat, cz = z - Math.cos(yaw) * flat;
    return this.goal.set(cx, Math.max(0.25 + this.ground.height(cx, cz), this.target.y + Math.sin(this.pitch - slope) * far), cz);
  }

  /** On a mountain the camera looks along the slope: up when it rises ahead, and down when it falls. */
  #slope(x, z, yaw) {
    const ahead = (metres) => this.ground.height(x + Math.sin(yaw) * metres, z + Math.cos(yaw) * metres);
    return THREE.MathUtils.clamp(Math.atan2(ahead(9) - ahead(-3), 12) * 0.6, -0.25, 0.4);
  }

  /** How far away the camera can stand before a wall is in the way. */
  #room(place, yaw) {
    const most = this.mode === 'ride' ? RIDING.distance : place.food ? 2.5 : LOOK.distance;
    let reach = 0.5;
    while (reach < most) {
      const { x, y, z } = this.#behind(place, yaw, reach + 0.2);
      if (this.obstacles.blocked(x, z, y)) break;
      reach += 0.2;
    }
    return reach;
  }

  #follow(delta) {
    if (this.talking) return this.#meet(this.talking);
    const { mover, camera, target, mode } = this, riding = mode === 'ride', place = mode === 'sit' ? this.spot : mover;
    this.sinceLook += delta;
    if (mode !== 'sit' && this.sinceLook > (riding ? 1 : LET_GO) && Math.abs(mover.speed) > 0.5) {
      const difference = Math.atan2(Math.sin(mover.turn - this.yaw), Math.cos(mover.turn - this.yaw));
      // Somebody who walks towards the camera wants to see where they are going, but not with a jerk.
      if (riding || Math.abs(difference) < 2.5) this.yaw += difference * (1 - Math.exp((riding ? -3.2 : -1.3) * delta));
    }
    // The camera comes closer when there is a wall behind the owner.
    const reach = this.#room(place, this.yaw);
    this.reach = reach < this.reach ? reach : THREE.MathUtils.damp(this.reach, reach, 4, delta);
    camera.position.copy(this.#behind(place, this.yaw, this.reach));
    camera.lookAt(target.x, target.y + 0.12, target.z);
    camera.updateMatrixWorld();
    this.person.root.visible = this.reach > 0.8;
  }
}
