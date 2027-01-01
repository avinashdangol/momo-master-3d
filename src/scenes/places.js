import * as THREE from 'three';

/** Where customers stand, walk and sit. The player is on the near side of the counter, customers on the far side. */
const at = (x, z) => new THREE.Vector3(x, 0, z);

const TABLE_SIZE = { width: 1.75, depth: 0.62, height: 0.74 };
/** In the order in which they are bought. */
export const TABLES = [-1.75, 1.75, -4.1].map((x) => ({ x, z: -2.5, ...TABLE_SIZE }));
/** Two stools at every table. */
export const SEATS = TABLES.flatMap(({ x }) => [{ x: x + 0.43, z: -3.06 }, { x: x - 0.45, z: -3.06 }]);
const COUNTER = at(-0.25, -1.45);

/** Where the plate changes hands, above the far edge of the counter. */
export const HANDOVER = new THREE.Vector3(COUNTER.x, 1.13, COUNTER.z + 0.36);

const AISLE = -3.48; // Behind the stools, in front of the road.
const FRONT = -1.95; // Between the counter and the tables.
const toRight = (x) => x > 0;
/** Left of the person who is ordering, there is room for two people to pay. */
const payAt = (seat) => at(seat % 2 ? -1.72 : -1.05, -1.47);

export const PATHS = {
  arrive: [at(7.5, FRONT), at(0.25, FRONT), COUNTER],
  toSeat: SEATS.map(({ x, z }) => [COUNTER, at(toRight(x) ? 0.3 : -0.45, FRONT), at(toRight(x) ? 0.55 : -0.6, AISLE), at(x, AISLE), at(x, z)]),
  // The gap between the first and the third table is just wide enough for one person.
  toPay: SEATS.map(({ x, z }, seat) => (toRight(x)
    ? [at(x, z), at(x, AISLE), at(-0.35, AISLE), at(-0.7, FRONT), payAt(seat)]
    : [at(x, z), at(x, AISLE), at(-2.93, AISLE), at(-2.93, FRONT), payAt(seat)])),
  leave: SEATS.map((_, seat) => [payAt(seat), at(-3.2, FRONT), at(-8.5, FRONT)]),
  giveUp: [COUNTER, at(-0.25, -1.85), at(-3.2, FRONT), at(-8.5, FRONT)],
};

/** The line at rush hour, and where people come from and go to when they join or leave it. */
export const QUEUE = [at(0.42, -1.62), at(1.02, -1.72), at(1.6, -1.72)];
export const QUEUE_ENTRANCE = at(7.5, -1.8);
export { COUNTER };
