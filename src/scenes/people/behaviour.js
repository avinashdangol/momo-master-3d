import * as THREE from 'three';

/** What people do while they wait, eat and pay. Pure arithmetic: time goes in, a pose comes out. */
const { smoothstep, clamp } = THREE.MathUtils;
/** Rises to 1, stays there, and falls back to 0 between two moments. */
export const between = (time, from, to, soft = 0.3) => smoothstep(time, from, from + soft) * (1 - smoothstep(time, to - soft, to));

const STEP = 6.5;
/** Waiting people do something else every few seconds. `id` keeps neighbours from doing the same thing. */
function pastime(id, time) {
  const moment = time + id * 2.3, step = Math.floor(moment / STEP);
  return { kind: (step * 5 + id * 3) % 4, part: moment - step * STEP, seed: step };
}

/** In line. `neighbour` is the direction of somebody to talk to, in radians, or null. */
export function queueing(id, time, neighbour) {
  const { kind, part, seed } = pastime(id, time);
  const strength = between(part, 0.2, STEP - 0.3, 0.5);
  if (kind === 1 && neighbour !== null) return { mood: 'happy', talk: strength * between(part % 2.6, 0, 2.2, 0.3), look: [neighbour * strength, 0] };
  if (kind === 2 || kind === 1) return { mood: 'okay', phone: strength };
  if (kind === 3) return { mood: 'impatient', look: [Math.sin(time * 1.3) * 0.7, 0] };
  return { mood: 'hungry', look: [Math.sin(seed * 3) * 0.25, 0.12 * strength] };
}

/** At the counter, while the momo are being made. `left` is the patience left, from 1 to 0. */
export function waiting(id, time, left, speaking) {
  const pose = { mood: left > 0.45 ? 'happy' : left > 0.15 ? 'impatient' : 'unhappy', restless: left < 0.3 };
  if (speaking) return { ...pose, talk: 1, look: [0, 0.03] };
  if (pose.restless) return pose;
  const { kind, part, seed } = pastime(id, time);
  const strength = between(part, 0.2, STEP - 0.4, 0.5);
  if (kind === 0) return { ...pose, phone: strength, mood: left > 0.45 ? 'okay' : pose.mood };
  if (kind === 1) return { ...pose, mood: left > 0.45 ? 'hungry' : pose.mood, look: [Math.sin(seed) * 0.5 * strength, 0.24 * strength] };
  if (kind === 2) return { ...pose, look: [Math.sin(time * 0.9) * 0.75 * strength, -0.04] };
  return pose;
}

/** When each thing happens during a meal, as a share of it. */
const BITES = [0.1, 0.34, 0.47, 0.72, 0.84, 0.95], HOT = [0.14, 0.28], DRINK = [0.54, 0.67], CHAT = [0.24, 0.9];
/** At the table. The first momo is always too hot. */
export function eating(progress, seconds, partner) {
  const second = 1 / seconds;
  let bite = 0;
  for (const at of BITES) bite = Math.max(bite, Math.exp(-(((progress - at) / (0.32 * second)) ** 2)));
  const hot = between(progress, ...HOT, 0.25 * second), drink = between(progress, ...DRINK, 0.3 * second);
  const chat = partner === null ? 0 : Math.max(between(progress, CHAT[0] + 0.04, 0.315, 0.2 * second), between(progress, 0.74, 0.815, 0.15 * second));
  const turn = partner === null ? 0 : between(progress, CHAT[0], 0.42, 0.3 * second);
  return {
    sit: 1, bite, hot, drink, talk: chat * 0.9, chewing: !hot && !drink && !chat,
    mood: hot ? 'hungry' : 'happy', look: [turn * (partner ?? 0), 0],
  };
}

/** Hands over the money, and says what the food was like. */
export function paying(progress, mood) {
  return { pay: between(progress, 0.02, 0.45, 0.12), talk: between(progress, 0.45, 0.92, 0.1), mood, look: [0.12, clamp(0.3 - progress, 0, 0.2)] };
}
