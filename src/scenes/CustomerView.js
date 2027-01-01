import * as THREE from 'three';
import { CUSTOMERS } from '../data/config.js';
import { CustomerState as S } from '../customers/CustomerSystem.js';
import { eating, paying, queueing, waiting } from './people/behaviour.js';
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
  toPay: PATHS.toPay.map((points) => new Route(points)),
  leave: PATHS.leave.map((points) => new Route(points)),
  giveUp: new Route(PATHS.giveUp),
};
/** Share of the seating and leaving steps used for sitting down and standing up. */
const SIT_SHARE = 0.16;
/** Here the face matters, so these are always drawn with every detail. */
const AT_COUNTER = new Set([S.STEPPING_UP, S.ARRIVING, S.ORDERING, S.WAITING, S.RECEIVING, S.PAYING]);
/** Somebody who just said something keeps moving their mouth for this long. */
const SPEAKING = 2.4;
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

  change(visit, state) {
    if (state === S.ARRIVING || state === S.QUEUING) {
      const person = new Person(visit.customer);
      this.root.add(person.root);
      if (state === S.QUEUING) person.root.position.copy(QUEUE_ENTRANCE);
      this.people.set(visit.id, { visit, person, time: Math.random() * 3, speaksUntil: 0, stride: 0, turn: -Math.PI / 2 });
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
      entry.stride += before.distanceTo(position) > 1 ? 0 : (before.distanceTo(position) * 4.6) / person.height;
      pose.stride = entry.stride;
      pose.walk = share > 0 && share < 1 ? 1 : 0;
    };

    /** Straight to a place. Returns true on arrival. */
    const walkTo = (target) => {
      const distance = position.distanceTo(target), step = Math.min(distance, QUEUE_SPEED * delta);
      if (distance < 0.01) return true;
      facing = Math.atan2(target.x - position.x, target.z - position.z);
      position.lerp(target, step / distance);
      entry.stride += (step * 4.6) / person.height;
      pose.stride = entry.stride;
      pose.walk = 1;
      return false;
    };

    switch (state) {
      case S.QUEUING:
        // Everybody in line looks at the counter.
        if (walkTo(QUEUE[visit.place])) facing = -Math.PI / 2 + 0.55;
        entry.inLine = !pose.walk;
        if (entry.inLine) Object.assign(pose, queueing(visit.id, entry.time, this.#inLineWith(visit)));
        else pose.mood = 'okay';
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
        pose.wave = Math.sin(Math.min(1, progress * 1.6) * Math.PI);
        pose.talk = progress > 0.5 ? 1 : 0;
        pose.mood = 'happy';
        break;
      case S.WAITING:
        position.copy(COUNTER);
        Object.assign(pose, waiting(visit.id, entry.time, customers.patienceLeft, entry.time < entry.speaksUntil));
        break;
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
        Object.assign(pose, eating(progress, CUSTOMERS.seconds.eating, this.#tableMate(visit)));
        person.showGlass(!pose.drink);
        this.#eat(person, progress);
        break;
      }
      case S.SETTLING:
        // Gets up, and walks back to the counter to pay.
        person.showGlass(false);
        if (person.served) person.served.plate.visible = false;
        pose.mood = result.mood;
        pose.sit = 1 - THREE.MathUtils.smoothstep(progress, 0, SIT_SHARE);
        walk(ROUTES.toPay[seat], Math.max(0, (progress - SIT_SHARE * 0.7) / (1 - SIT_SHARE * 0.7)));
        if (pose.sit > 0.4 || progress === 1) facing = 0;
        break;
      case S.PAYING:
        ROUTES.toPay[seat].at(1, position);
        Object.assign(pose, paying(progress, result.mood));
        break;
      case S.LEAVING:
        pose.mood = result?.mood ?? 'unhappy';
        if (visit.place !== null && !result && entry.visitedCounter === undefined) walkTo(QUEUE_ENTRANCE);
        else if (seat === null) walk(ROUTES.giveUp, progress);
        else {
          walk(ROUTES.leave[seat], progress);
          pose.wave = pose.mood === 'unhappy' ? 0 : Math.sin(Math.min(1, progress * 3.2) * Math.PI);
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
    this.moving ||= state !== S.WAITING && !(state === S.QUEUING && entry.inLine);
  }

  /** Called when somebody says something in a speech bubble. */
  speaks(visit) {
    const entry = this.people.get(visit.id);
    if (entry) entry.speaksUntil = entry.time + SPEAKING;
  }

  /** Direction of the next person in line, seen from somebody who looks at the counter. */
  #inLineWith({ place }) {
    if (place === null) return null;
    for (const { visit, inLine } of this.people.values()) {
      if (inLine && visit.state === S.QUEUING && Math.abs(visit.place - place) === 1) return visit.place > place ? 1 : -0.55;
    }
    return null;
  }

  /** Direction of somebody who eats at the same table, or null. Everybody at a table faces the stall. */
  #tableMate({ id, seat }) {
    for (const { visit } of this.people.values()) {
      if (visit.id !== id && visit.state === S.EATING && visit.seat !== seat && visit.seat >> 1 === seat >> 1) return seat % 2 ? 0.95 : -0.95;
    }
    return null;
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
