import * as THREE from 'three';

/** Where customers stand, walk and sit. The player is on the near side of the counter, customers on the far side. */
const at = (x, z) => new THREE.Vector3(x, 0, z);

export const TABLE = { x: -1.75, z: -2.5, width: 1.75, depth: 0.62, height: 0.74 };
export const SEATS = [{ x: -1.32, z: -3.06 }, { x: -2.2, z: -3.06 }];
const COUNTER = at(-0.25, -1.45);

/** Where the plate changes hands, above the far edge of the counter. */
export const HANDOVER = new THREE.Vector3(COUNTER.x, 1.13, COUNTER.z + 0.36);

const AISLE = -3.48; // Behind the stools, in front of the houses.
export const PATHS = {
  arrive: [at(7.5, -2.1), at(0.25, -2.1), COUNTER],
  toSeat: SEATS.map(({ x, z }) => [COUNTER, at(-0.45, -2.2), at(-0.6, AISLE), at(x, AISLE), at(x, z)]),
  fromSeat: SEATS.map(({ x, z }) => [at(x, z), at(x, AISLE), at(-3, AISLE), at(-3.4, -2.1), at(-8.5, -2.1)]),
  giveUp: [COUNTER, at(-0.25, -1.85), at(-3.2, -1.95), at(-8.5, -2.1)],
};
