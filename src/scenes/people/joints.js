import * as THREE from 'three';

/** Joint positions in metres. The arms are sculpted slightly spread, so they do not stick to the body. */
export const HIP = 0.9, HIP_X = 0.086, HIP_Y = 0.87, KNEE_Y = 0.46, ANKLE_Y = 0.075;
const SHOULDER_X = 0.168, SHOULDER_Y = 1.4, UPPER_ARM = 0.27, FOREARM = 0.25, HEAD_Y = 1.665;
export const SPINE_Y = 0.95;
export const SPREAD = 0.62;
export const SIDES = [-1, 1];

const v = (x, y, z = 0) => new THREE.Vector3(x, y, z);

/** A right hand pointing down with the palm towards -x. Every finger has two joints, and the last one is the thumb. */
export const FINGERS = [[0.036, 0.066], [0.012, 0.075], [-0.0125, 0.07], [-0.035, 0.056]].map(([z, length]) => [
  v(0, -0.094, z), v(-0.007, -0.094 - length * 0.5, z * 1.03), v(-0.021, -0.094 - length, z),
]).concat([[v(-0.004, -0.03, 0.034), v(-0.014, -0.07, 0.061), v(-0.019, -0.1, 0.066)]]);
/** The same point on the left or right hand. */
const sided = (point, side) => v(point.x * side, point.y, point.z);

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
      ...FINGERS.flatMap(([base, middle], f) => [[`finger${f}a${i}`, `hand${i}`, base], [`finger${f}b${i}`, `finger${f}a${i}`, middle]]
        .map(([name, parent, point]) => [name, parent, sided(point, side).applyAxisAngle(v(0, 0, 1), side * SPREAD).add(along(UPPER_ARM + FOREARM))])),
      [`hip${i}`, 'body', v(side * HIP_X, HIP_Y)],
      [`knee${i}`, `hip${i}`, v(side * HIP_X, KNEE_Y)],
      [`ankle${i}`, `knee${i}`, v(side * HIP_X, ANKLE_Y)],
    ];
  }),
];
