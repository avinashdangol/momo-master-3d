import * as THREE from 'three';
import { CustomerState as S } from '../customers/CustomerSystem.js';
import { CUSTOMER_LOOKS, CUSTOMER_TYPES } from '../data/customers.js';
import { prepareSimpleBodies } from './people/simpleBody.js';
import { Person } from './Person.js';
import { COUNTER, PATHS, QUEUE, QUEUE_ENTRANCE } from './places.js';

/** A route along corner points, with evenly spaced walking. */
class Route {
  constructor(points) {
    this.points = points;
    this.lengths = points.slice(1).map((point, i) => point.distanceTo(points[i]));
    this.total = this.lengths.reduce((sum, length) => sum + length, 0);
  }

  /** Writes the position and returns the direction of walking. */
  at(share, target) {
    let left = share * this.total, i = 0;
    while (i < this.lengths.length - 1 && left > this.lengths[i]) left -= this.lengths[i++];
    target.lerpVectors(this.points[i], this.points[i + 1], Math.min(1, left / this.lengths[i]));
    return Math.atan2(this.points[i + 1].x - this.points[i].x, this.points[i + 1].z - this.points[i].z);
  }
}
const ROUTES = {
  arrive: new Route(PATHS.arrive),
  toSeat: PATHS.toSeat.map((points) => new Route(points)),
  fromSeat: PATHS.fromSeat.map((points) => new Route(points)),
  giveUp: new Route(PATHS.giveUp),
};
/** Share of the seating and leaving steps used for sitting down and standing up. */
const SIT_SHARE = 0.16;
const BITES = 5;
/** Here the face matters, so these are always drawn with every detail. */
const AT_COUNTER = new Set([S.STEPPING_UP, S.ARRIVING, S.ORDERING, S.WAITING, S.RECEIVING]);
/** Walking speed to and from the line, in metres per second. */
const QUEUE_SPEED = 2.1;

/** Shows every visit from the customer rules as a walking, sitting, eating person. */
export class CustomerView {
  constructor(stall) {
    this.stall = stall;
    this.root = new THREE.Group();
    this.people = new Map();
    this.moving = false;
    /** On phones and slow computers, people who are not at the counter are drawn more simply. */
    this.simple = false;
  }

  /** Prepares what all simple versions share. Takes a moment, so it is spread over many frames. */
  async warmUp(nextFrame) {
    for (const hairStyle of CUSTOMER_LOOKS.hairStyle) {
      const look = { skin: CUSTOMER_LOOKS.skin[0], hair: CUSTOMER_LOOKS.hair[0], shirt: CUSTOMER_LOOKS.shirt[0], hairStyle };
      const person = new Person({ type: CUSTOMER_TYPES[0], look });
      await prepareSimpleBodies(person, nextFrame);
      person.dispose();
    }
  }

  change(visit, state) {
    if (state === S.ARRIVING || state === S.QUEUING) {
      const person = new Person(visit.customer);
      this.root.add(person.root);
      if (state === S.QUEUING) person.root.position.copy(QUEUE_ENTRANCE);
      this.people.set(visit.id, { visit, person, time: Math.random() * 3, stride: 0, turn: -Math.PI / 2 });
    } else if (state === S.SEATING) {
      this.people.get(visit.id).person.givePlate(this.stall.createServedPlate());
    } else if (state === S.GONE) {
      this.people.get(visit.id).person.dispose();
      this.people.delete(visit.id);
    }
  }

  clear() {
    this.people.forEach(({ person }) => person.dispose());
    this.people.clear();
  }

  /** Point beside the head, for the speech bubble. Seated people speak to the left, away from the counter. */
  speechAnchor(visit, target = new THREE.Vector3()) {
    const entry = this.people.get(visit.id);
    if (!entry) return target.set(0, 1.6, -1.5);
    entry.person.head.getWorldPosition(target);
    target.x += visit.seat === null ? 0.24 : -0.24;
    target.y += 0.12;
    return target;
  }

  update(delta, customers) {
    this.moving = false;
    for (const entry of this.people.values()) this.#animate(entry, delta, customers);
  }

  #animate(entry, delta, customers) {
    const { visit, person } = entry;
    const { state, seat, result } = visit;
    const progress = customers.progress(visit);
    entry.time += delta;
    const pose = { time: entry.time, mood: 'okay' };
    const { position } = person.root;
    let facing = 0;

    const walk = (route, share) => {
      const before = position.clone();
      facing = route.at(share, position);
      // Feet follow the distance covered, so they do not slide.
      entry.stride += before.distanceTo(position) > 1 ? 0 : before.distanceTo(position) * 4.6;
      pose.stride = entry.stride;
      pose.walk = share > 0 && share < 1 ? 1 : 0;
    };

    /** Straight to a place. Returns true on arrival. */
    const walkTo = (target) => {
      const distance = position.distanceTo(target), step = Math.min(distance, QUEUE_SPEED * delta);
      if (distance < 0.01) return true;
      facing = Math.atan2(target.x - position.x, target.z - position.z);
      position.lerp(target, step / distance);
      entry.stride += step * 4.6;
      pose.stride = entry.stride;
      pose.walk = 1;
      return false;
    };

    switch (state) {
      case S.QUEUING:
        // Everybody in line looks at the counter.
        if (walkTo(QUEUE[visit.place])) facing = -Math.PI / 2 + 0.55;
        entry.inLine = !pose.walk;
        break;
      case S.STEPPING_UP:
        walkTo(COUNTER);
        pose.mood = 'happy';
        break;
      case S.ARRIVING:
        walk(ROUTES.arrive, progress);
        if (progress > 0.97) facing = 0;
        pose.mood = 'happy';
        break;
      case S.ORDERING:
        position.copy(COUNTER);
        pose.wave = Math.sin(Math.min(1, progress * 1.15) * Math.PI);
        pose.mood = 'happy';
        break;
      case S.WAITING: {
        const { patienceLeft } = customers;
        pose.mood = patienceLeft > 0.45 ? 'happy' : patienceLeft > 0.15 ? 'okay' : 'unhappy';
        pose.restless = patienceLeft < 0.45;
        break;
      }
      case S.RECEIVING:
        pose.carry = Math.min(1, progress * 1.5);
        pose.mood = 'happy';
        break;
      case S.SEATING: {
        const share = Math.min(1, progress / (1 - SIT_SHARE));
        walk(ROUTES.toSeat[seat], share);
        pose.sit = THREE.MathUtils.smoothstep(progress, 1 - SIT_SHARE, 1);
        pose.carry = 1;
        pose.mood = 'happy';
        if (share === 1) facing = 0;
        break;
      }
      case S.EATING: {
        ROUTES.toSeat[seat].at(1, position);
        pose.sit = 1;
        const bite = progress * BITES;
        pose.bite = Math.sin(Math.min(1, (bite % 1) * 1.7) * Math.PI) ** 2;
        pose.chewing = true;
        this.#eat(person, progress);
        break;
      }
      case S.PAYING:
        ROUTES.toSeat[seat].at(1, position);
        pose.sit = 1;
        pose.mood = result.mood;
        this.#eat(person, 1);
        break;
      case S.LEAVING:
        pose.mood = result?.mood ?? 'unhappy';
        if (visit.place !== null && !result && entry.visitedCounter === undefined) walkTo(QUEUE_ENTRANCE);
        else if (seat === null) walk(ROUTES.giveUp, progress);
        else {
          if (person.served) person.served.plate.visible = false;
          pose.sit = 1 - THREE.MathUtils.smoothstep(progress, 0, SIT_SHARE / 2);
          walk(ROUTES.fromSeat[seat], Math.max(0, (progress - SIT_SHARE / 2) / (1 - SIT_SHARE / 2)));
          if (pose.sit > 0) facing = 0;
        }
        break;
    }

    // Turn smoothly, the short way round.
    const difference = Math.atan2(Math.sin(facing - entry.turn), Math.cos(facing - entry.turn));
    entry.turn += difference * Math.min(1, delta * 11);
    person.root.rotation.y = entry.turn;
    person.setSimple(this.simple && !AT_COUNTER.has(state));
    person.pose(pose);
    if (state === S.ORDERING) entry.visitedCounter = true;
    this.moving ||= state !== S.WAITING && state !== S.PAYING && !(state === S.QUEUING && entry.inLine);
  }

  /** The momos disappear one by one, in time with the bites. */
  #eat({ served }, progress) {
    if (!served) return;
    const left = served.count - Math.floor(progress * served.count + 0.001);
    if (left === served.left) return;
    served.left = left;
    served.show(left);
  }
}
