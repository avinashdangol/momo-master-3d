import * as THREE from 'three';

const offset = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(), c = new THREE.Vector3();
const from = new THREE.Matrix4(), to = new THREE.Matrix4(), wanted = new THREE.Quaternion();

/**
 * Lets a hand touch a point: works out how far the elbow bends and where the shoulder turns.
 * `target` is measured from the waist, like the shoulder itself. `pole` is where the elbow points.
 */
export function reachFor({ shoulder, elbow, hand }, target, pole, amount) {
  if (amount <= 0) return;
  const upper = -elbow.position.y, lower = -hand.position.y;
  offset.copy(target).sub(shoulder.position);
  const length = THREE.MathUtils.clamp(offset.length(), 0.12, (upper + lower) * 0.998);
  const bend = Math.PI - Math.acos(THREE.MathUtils.clamp((upper ** 2 + lower ** 2 - length ** 2) / (2 * upper * lower), -1, 1));
  // The arm as it is when only the elbow bends...
  u.set(0, -upper - lower * Math.cos(bend), lower * Math.sin(bend)).normalize();
  w.set(0, -1, 0).addScaledVector(u, u.y).normalize();
  from.makeBasis(u, w, c.crossVectors(u, w));
  // ...is turned to point at the target.
  u.copy(offset).normalize();
  w.copy(pole).addScaledVector(u, -pole.dot(u)).normalize();
  to.makeBasis(u, w, c.crossVectors(u, w));
  wanted.setFromRotationMatrix(to.multiply(from.transpose()));
  shoulder.quaternion.slerp(wanted, amount);
  elbow.rotation.x = THREE.MathUtils.lerp(elbow.rotation.x, -bend, amount);
}

const turn = new THREE.Quaternion();
/** Turns the hand: fingers point along `along`, and the thumb as far as possible along `thumb`. Same axes as above. */
export function pointHand({ shoulder, elbow, hand }, along, thumb, amount) {
  if (amount <= 0) return;
  u.copy(along).normalize().negate();
  w.copy(thumb).addScaledVector(u, -thumb.dot(u)).normalize();
  wanted.setFromRotationMatrix(to.makeBasis(c.crossVectors(u, w), u, w));
  turn.copy(shoulder.quaternion).multiply(elbow.quaternion).invert();
  hand.quaternion.slerp(wanted.premultiply(turn), amount);
}
