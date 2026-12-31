import * as THREE from 'three';

/** Joint positions in metres. The arms are sculpted slightly spread, so they do not stick to the body. */
export const HIP = 0.9, HIP_X = 0.086, HIP_Y = 0.87, KNEE_Y = 0.46, ANKLE_Y = 0.075;
const SHOULDER_X = 0.168, SHOULDER_Y = 1.4, UPPER_ARM = 0.27, FOREARM = 0.25, HEAD_Y = 1.665, SPINE_Y = 0.95;
export const SPREAD = 0.62;
export const SIDES = [-1, 1];

const v = (x, y, z = 0) => new THREE.Vector3(x, y, z);

/** Every joint: name, parent and position while sculpting. */
export const JOINTS = [
  ['body', null, v(0, HIP)],
  ['spine', 'body', v(0, SPINE_Y)],
  ['head', 'spine', v(0, HEAD_Y, 0.012)],
  ...SIDES.flatMap((side, i) => {
    const shoulder = v(side * SHOULDER_X, SHOULDER_Y);
    const along = (length) => v(shoulder.x + side * Math.sin(SPREAD) * length, shoulder.y - Math.cos(SPREAD) * length);
    return [
      [`shoulder${i}`, 'spine', shoulder],
      [`elbow${i}`, `shoulder${i}`, along(UPPER_ARM)],
      [`hand${i}`, `elbow${i}`, along(UPPER_ARM + FOREARM)],
      [`hip${i}`, 'body', v(side * HIP_X, HIP_Y)],
      [`knee${i}`, `hip${i}`, v(side * HIP_X, KNEE_Y)],
      [`ankle${i}`, `knee${i}`, v(side * HIP_X, ANKLE_Y)],
    ];
  }),
];
